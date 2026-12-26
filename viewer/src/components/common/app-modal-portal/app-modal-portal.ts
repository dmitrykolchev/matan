import { CSSResult, LitElement, TemplateResult, html, render } from 'lit';
import { customElement } from 'lit/decorators.js';
import styles from './app-modal-portal.css';

export type PortalLayerKind = 'modal' | 'popup';

export interface PortalTemplateOptions {
  kind: PortalLayerKind;
  styles?: CSSResult;
  template: TemplateResult;
  host?: object;
  closeOnBackdrop?: boolean;
  onClose?: () => void;
}

export interface PortalElementOptions {
  kind: PortalLayerKind;
  element: HTMLElement;
  closeOnBackdrop?: boolean;
  onClose?: () => void;
}

export interface PortalHandle {
  id: string;
  update(template: TemplateResult): void;
  setActive(active: boolean): void;
  focus(): void;
  close(): void;
}

interface PortalEntry {
  id: string;
  kind: PortalLayerKind;
  active: boolean;
  closeOnBackdrop: boolean;
  onClose?: () => void;
  layerEl: HTMLDivElement;
  backdropEl: HTMLDivElement;
  contentEl: HTMLDivElement;
  shadowHost?: HTMLDivElement;
  shadowRootRef?: ShadowRoot;
  host?: object;
  mountedElement?: HTMLElement;
  slotEl?: HTMLSlotElement;
  editorWatcher?: MutationObserver;
  returnFocus?: HTMLElement | null;
}

const BASE_Z_INDEX = 9000;
const Z_STEP = 20;

// walk a subtree including all nested shadow roots, looking for code editors
function containsCodeEditor(root: Node): boolean {
  if (root instanceof HTMLElement && root.tagName === 'APP-CODE-EDITOR') return true;
  if (root instanceof HTMLElement && root.shadowRoot && containsCodeEditor(root.shadowRoot)) return true;
  for (const child of root.childNodes) {
    if (containsCodeEditor(child)) return true;
  }
  return false;
}

// MutationObserver does not cross shadow boundaries: collect every shadow root in a
// subtree so mutations inside components (lazy editor creation) are observed too
function collectShadowRoots(root: Node, out: Node[]): void {
  if (root instanceof HTMLElement && root.shadowRoot) {
    out.push(root.shadowRoot);
    collectShadowRoots(root.shadowRoot, out);
  }
  for (const child of root.childNodes) {
    collectShadowRoots(child, out);
  }
}

const FOCUSABLE_SELECTOR =
  'a[href], button, input, select, textarea, [contenteditable="true"], [tabindex]';

function getDeepActiveElement(): HTMLElement | null {
  let el: Element | null = document.activeElement;
  while (el?.shadowRoot?.activeElement) {
    el = el.shadowRoot.activeElement;
  }
  return el instanceof HTMLElement ? el : null;
}

function isFocusable(el: HTMLElement): boolean {
  if (el.hidden || el.hasAttribute('disabled') || el.getAttribute('aria-disabled') === 'true') {
    return false;
  }
  if (el.getAttribute('aria-hidden') === 'true') return false;
  if (el.tagName === 'INPUT' && (el as HTMLInputElement).type === 'hidden') return false;
  const tabindex = el.getAttribute('tabindex');
  return tabindex === null || Number(tabindex) >= 0;
}

// Focus order has to cross shadow boundaries: inputs and buttons often live in
// nested Lit components rather than in the portal's light DOM.
function collectFocusableElements(root: HTMLElement): HTMLElement[] {
  const result: HTMLElement[] = [];
  const seen = new Set<HTMLElement>();
  const visit = (node: Node) => {
    if (node instanceof HTMLElement) {
      if (node.matches(FOCUSABLE_SELECTOR) && isFocusable(node) && !seen.has(node)) {
        seen.add(node);
        result.push(node);
      }
      if (node.shadowRoot) visit(node.shadowRoot);
    }
    for (const child of node.childNodes) visit(child);
  };
  visit(root);
  return result;
}

@customElement('app-modal-portal')
export class AppModalPortal extends LitElement {
  private entries: PortalEntry[] = [];
  private seq = 0;
  private portalRootEl?: HTMLDivElement;
  private lastTouchY = 0;
  private lastTouchX = 0;

  static styles = styles;

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('keydown', this.handleWindowKeyDown, true);
    window.addEventListener('focusin', this.handleWindowFocusIn, true);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('keydown', this.handleWindowKeyDown, true);
    window.removeEventListener('focusin', this.handleWindowFocusIn, true);
  }

  protected firstUpdated() {
    this.portalRootEl = this.shadowRoot?.querySelector('.portal-root') as HTMLDivElement | undefined;
    for (const entry of this.entries) {
      if (this.portalRootEl && entry.layerEl.parentNode !== this.portalRootEl) {
        this.portalRootEl.appendChild(entry.layerEl);
      }
    }
    this.syncPortalState();
  }

  render() {
    return html`<div class="portal-root"></div>`;
  }

  private handleWindowKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Tab') {
      const entry = this.getTopActiveModalEntry();
      if (entry) this.handleModalTab(e, entry);
      return;
    }
    if (e.key === 'Escape') {
      // components that own keyboard focus and handle Escape themselves — the code
      // editor's suggestion popup closes on Escape, the layer must stay open. The
      // window capture listener fires before any shadow-DOM handler, so the guard
      // checks the composed path for an app-code-editor origin, plus the light-DOM
      // widgets layer anchored at the editor (find widget lives there).
      for (const node of e.composedPath()) {
        if (node instanceof HTMLElement && (node.tagName === 'APP-CODE-EDITOR' || node.hasAttribute('data-code-editor-widgets'))) {
          return;
        }
      }
      if (document.documentElement.classList.contains('has-open-lightbox')) return;
      const topEntry = this.getTopActiveEntry();
      if (!topEntry) return;
      e.preventDefault();
      e.stopPropagation();
      topEntry.onClose?.();
      return;
    }

    const entry = this.getTopActiveModalEntry();
    // A key event can still originate in the page if the browser could not move
    // focus while the modal was becoming visible. Do not let tree rows, editors,
    // or global shortcuts handle it underneath the active modal. Events dispatched
    // directly on window belong to the top layer's own global handlers.
    const path = e.composedPath();
    const fromPage = path.some((node) => node instanceof Node);
    if (entry && fromPage && !this.eventIsWithinEntry(entry, e)) {
      e.preventDefault();
      e.stopPropagation();
      this.focusEntry(entry, false, true);
    }
  };

  private handleWindowFocusIn = (e: FocusEvent) => {
    const entry = this.getTopActiveModalEntry();
    if (!entry) return;
    if (this.eventIsWithinEntry(entry, e)) return;
    this.focusEntry(entry, false, true);
  };

  private getTopActiveEntry(): PortalEntry | undefined {
    for (let i = this.entries.length - 1; i >= 0; i--) {
      if (this.entries[i].active) return this.entries[i];
    }
    return undefined;
  }

  private getTopActiveModalEntry(): PortalEntry | undefined {
    const entry = this.getTopActiveEntry();
    return entry?.kind === 'modal' ? entry : undefined;
  }

  private entryScope(entry: PortalEntry): HTMLElement {
    return entry.shadowHost ?? entry.mountedElement ?? entry.contentEl;
  }

  private isWithinEntry(entry: PortalEntry, node: Node): boolean {
    const scope = this.entryScope(entry);
    let current: Node | null = node;
    while (current) {
      if (current === scope) return true;
      current = current instanceof ShadowRoot ? current.host : current.parentNode;
    }
    return false;
  }

  private eventIsWithinEntry(entry: PortalEntry, e: Event): boolean {
    return e.composedPath().some((node) => node instanceof Node && this.isWithinEntry(entry, node));
  }

  private focusableElements(entry: PortalEntry): HTMLElement[] {
    return collectFocusableElements(this.entryScope(entry));
  }

  private focusEntry(entry: PortalEntry, preferLast = false, force = false): void {
    const active = getDeepActiveElement();
    if (!force && active && this.isWithinEntry(entry, active)) return;

    const focusable = this.focusableElements(entry);
    const target = preferLast
      ? focusable[focusable.length - 1]
      : focusable.find((el) => el.matches('input:not([type="hidden"]), textarea, select')) ?? focusable[0];
    const fallback = this.entryScope(entry);
    const next = target ?? fallback;
    if (!target && !next.hasAttribute('tabindex')) next.setAttribute('tabindex', '-1');
    next.focus({ preventScroll: true });
  }

  private focusEntryIfActive(entry: PortalEntry, force = false): void {
    const current = this.entries.find((item) => item.id === entry.id);
    if (!current?.active || current.kind !== 'modal' || this.getTopActiveEntry() !== current) return;
    this.focusEntry(current, false, force);
  }

  private scheduleEntryFocus(entry: PortalEntry): void {
    // app-modal makes its backdrop visible in the next animation frame. Focus
    // after that frame so a hidden input cannot swallow the initial focus.
    requestAnimationFrame(() => {
      window.setTimeout(() => this.focusEntryIfActive(entry), 0);
    });
  }

  private scheduleTopModalFocus(): void {
    const entry = this.getTopActiveModalEntry();
    if (entry) this.scheduleEntryFocus(entry);
  }

  private handleModalTab(e: KeyboardEvent, entry: PortalEntry): void {
    const focusable = this.focusableElements(entry);
    if (focusable.length === 0) {
      e.preventDefault();
      e.stopPropagation();
      this.focusEntry(entry);
      return;
    }

    const active = getDeepActiveElement();
    const index = active ? focusable.indexOf(active) : -1;
    if (index === -1) {
      e.preventDefault();
      e.stopPropagation();
      this.focusEntry(entry, e.shiftKey);
      return;
    }

    const atStart = index === 0;
    const atEnd = index === focusable.length - 1;
    if ((e.shiftKey && atStart) || (!e.shiftKey && atEnd)) {
      e.preventDefault();
      e.stopPropagation();
      const next = e.shiftKey ? focusable[focusable.length - 1] : focusable[0];
      next.focus({ preventScroll: true });
    }
  }

  private syncPortalState() {
    const hasActive = this.entries.some((entry) => entry.active);
    if (hasActive) {
      this.setAttribute('active', '');
      document.documentElement.classList.add('has-open-portal');
    } else {
      this.removeAttribute('active');
      document.documentElement.classList.remove('has-open-portal');
    }

    // A portal entry that hosts a code editor must not intercept pointer events:
    // the backdrop covers the whole viewport, and its listeners (pointerdown,
    // mousedown, wheel) swallow clicks, wheel scroll and the find widget's ✕ before
    // they reach Monaco. With an editor in the subtree the backdrop goes click-through;
    // backdrop-click-to-close keeps working via the layer listener (the path stops at
    // the backdrop). The editor is created lazily after mount, so a per-entry observer
    // re-evaluates the subtree on every DOM mutation.
    for (const entry of this.entries) {
      const root = entry.shadowRootRef ?? entry.mountedElement ?? entry.contentEl;
      const apply = () => {
        // with a code editor in the subtree the layer, backdrop and host must not
        // swallow pointer events: clicks, wheel scroll and the find widget's ✕ must
        // reach Monaco. The host is the topmost fixed layer (its shadow children are
        // click-through), so it goes click-through as well; the modal card keeps its
        // own pointer-events, clicks on the page beneath pass through the portal.
        const through = containsCodeEditor(root);
        entry.backdropEl.style.pointerEvents = through ? 'none' : 'auto';
        entry.layerEl.style.pointerEvents = through ? 'none' : 'auto';
        const anyThrough = this.entries.some((e) => e.active && containsCodeEditor(e.shadowRootRef ?? e.mountedElement ?? e.contentEl));
        if (anyThrough) {
          // the host carries :host([active]) { pointer-events: auto } — an inline
          // value must be important to override the author rule
          this.style.setProperty('pointer-events', 'none', 'important');
        } else {
          this.style.removeProperty('pointer-events');
        }
      };
      apply();
      if (!entry.editorWatcher) {
        entry.editorWatcher = new MutationObserver(apply);
      }
      const targets: Node[] = [entry.contentEl];
      collectShadowRoots(entry.contentEl, targets);
      if (entry.mountedElement) {
        targets.push(entry.mountedElement);
        collectShadowRoots(entry.mountedElement, targets);
      }
      for (const t of targets) {
        entry.editorWatcher.observe(t, { childList: true, subtree: true });
      }
    }

    this.entries.forEach((entry, index) => {
      entry.layerEl.style.zIndex = String(BASE_Z_INDEX + index * Z_STEP);
      entry.layerEl.classList.toggle('is-inactive', !entry.active);
    });
  }

  private canConsumeScroll(
    e: Event,
    deltaY: number,
    deltaX: number,
    layerEl: HTMLElement
  ): boolean {
    const path = e.composedPath();
    for (const node of path) {
      if (node === layerEl || node === this) break;
      if (!(node instanceof HTMLElement)) continue;
      if (node.classList.contains('portal-backdrop')) break;

      const computed = window.getComputedStyle(node);
      if (
        deltaY !== 0 &&
        (computed.overflowY === 'auto' || computed.overflowY === 'scroll') &&
        node.scrollHeight > node.clientHeight + 1
      ) {
        if (deltaY < 0 && node.scrollTop > 0) return true;
        if (deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 1) return true;
      }

      if (
        deltaX !== 0 &&
        (computed.overflowX === 'auto' || computed.overflowX === 'scroll') &&
        node.scrollWidth > node.clientWidth + 1
      ) {
        if (deltaX < 0 && node.scrollLeft > 0) return true;
        if (deltaX > 0 && node.scrollLeft + node.clientWidth < node.scrollWidth - 1) return true;
      }
    }
    return false;
  }

  private createBaseLayer(
    kind: PortalLayerKind,
    closeOnBackdrop: boolean,
    onClose?: () => void
  ): PortalEntry {
    const id = `portal-${++this.seq}`;
    const layerEl = document.createElement('div');
    layerEl.className = 'portal-layer';
    layerEl.dataset.portalId = id;
    layerEl.dataset.kind = kind;

    const backdropEl = document.createElement('div');
    backdropEl.className = `portal-backdrop kind-${kind}`;

    const contentEl = document.createElement('div');
    contentEl.className = 'portal-content';

    layerEl.appendChild(backdropEl);
    layerEl.appendChild(contentEl);

    const stopOnly = (e: Event) => {
      e.stopPropagation();
    };

    const handleBackdropPointerDown = (e: PointerEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const entry = this.entries.find((item) => item.id === id);
      if (entry?.active && entry.closeOnBackdrop) {
        entry.onClose?.();
      }
    };

    backdropEl.addEventListener('pointerdown', handleBackdropPointerDown);
    backdropEl.addEventListener('mousedown', (e) => {
      e.preventDefault();
      e.stopPropagation();
    });
    backdropEl.addEventListener('pointerup', stopOnly);
    backdropEl.addEventListener('click', stopOnly);
    backdropEl.addEventListener('dblclick', stopOnly);
    backdropEl.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      e.stopPropagation();
    });
    backdropEl.addEventListener('pointermove', stopOnly);
    backdropEl.addEventListener('pointerover', stopOnly);
    backdropEl.addEventListener('pointerenter', stopOnly);

    layerEl.addEventListener(
      'wheel',
      (e: WheelEvent) => {
        const entry = this.entries.find((item) => item.id === id);
        if (!entry?.active) return;
        e.stopPropagation();
        if (!this.canConsumeScroll(e, e.deltaY, e.deltaX, layerEl)) {
          e.preventDefault();
        }
      },
      { passive: false }
    );

    layerEl.addEventListener(
      'touchstart',
      (e: TouchEvent) => {
        if (e.touches.length > 0) {
          this.lastTouchY = e.touches[0].clientY;
          this.lastTouchX = e.touches[0].clientX;
        }
      },
      { passive: true }
    );

    layerEl.addEventListener(
      'touchmove',
      (e: TouchEvent) => {
        const entry = this.entries.find((item) => item.id === id);
        if (!entry?.active) return;
        e.stopPropagation();
        const touch = e.touches[0];
        if (!touch) return;
        const deltaY = this.lastTouchY - touch.clientY;
        const deltaX = this.lastTouchX - touch.clientX;
        this.lastTouchY = touch.clientY;
        this.lastTouchX = touch.clientX;
        if (!this.canConsumeScroll(e, deltaY, deltaX, layerEl)) {
          e.preventDefault();
        }
      },
      { passive: false }
    );

    const entry: PortalEntry = {
      id,
      kind,
      active: true,
      closeOnBackdrop,
      onClose,
      layerEl,
      backdropEl,
      contentEl,
      returnFocus: kind === 'modal' ? getDeepActiveElement() : null,
    };

    this.entries.push(entry);

    if (!this.portalRootEl) {
      this.portalRootEl = this.shadowRoot?.querySelector('.portal-root') as HTMLDivElement | undefined;
    }
    if (this.portalRootEl) {
      this.portalRootEl.appendChild(layerEl);
    }

    this.syncPortalState();
    return entry;
  }

  public mountTemplate(options: PortalTemplateOptions): PortalHandle {
    const entry = this.createBaseLayer(
      options.kind,
      options.closeOnBackdrop ?? true,
      options.onClose
    );

    const shadowHost = document.createElement('div');
    shadowHost.className = 'portal-shadow-host';
    const shadowRootRef = shadowHost.attachShadow({ mode: 'open' });

    if (options.styles?.styleSheet && 'adoptedStyleSheets' in shadowRootRef) {
      shadowRootRef.adoptedStyleSheets = [options.styles.styleSheet];
    } else if (options.styles?.cssText) {
      const styleEl = document.createElement('style');
      styleEl.textContent = options.styles.cssText;
      shadowRootRef.appendChild(styleEl);
    }

    // Copied styles may contain an opaque :host background (e.g. the data-grid
    // view sheet); it would paint over the page behind the popup. Neutralize it.
    if ('adoptedStyleSheets' in shadowRootRef) {
      const override = new CSSStyleSheet();
      override.replaceSync(':host { background: transparent; overflow: visible; }');
      shadowRootRef.adoptedStyleSheets = [...shadowRootRef.adoptedStyleSheets, override];
    }

    entry.contentEl.appendChild(shadowHost);
    entry.shadowHost = shadowHost;
    entry.shadowRootRef = shadowRootRef;
    entry.host = options.host;

    render(options.template, shadowRootRef, { host: options.host });
    this.scheduleEntryFocus(entry);

    return {
      id: entry.id,
      update: (template: TemplateResult) => {
        if (!this.entries.includes(entry) || !entry.shadowRootRef) return;
        render(template, entry.shadowRootRef, { host: entry.host });
      },
      setActive: (active: boolean) => {
        entry.active = active;
        this.syncPortalState();
        if (active && entry.kind === 'modal') this.scheduleEntryFocus(entry);
        else this.scheduleTopModalFocus();
      },
      focus: () => this.focusEntryIfActive(entry, true),
      close: () => {
        this.unmountEntry(entry.id);
      },
    };
  }

  public mountElement(options: PortalElementOptions): PortalHandle {
    const entry = this.createBaseLayer(
      options.kind,
      options.closeOnBackdrop ?? false,
      options.onClose
    );

    const originRoot = options.element.getRootNode();
    if (originRoot instanceof ShadowRoot) {
      const shadowHost = document.createElement('div');
      shadowHost.className = 'portal-shadow-host';
      const shadowRootRef = shadowHost.attachShadow({ mode: 'open' });

      if ('adoptedStyleSheets' in shadowRootRef && originRoot.adoptedStyleSheets?.length) {
        shadowRootRef.adoptedStyleSheets = [...originRoot.adoptedStyleSheets];
      }
      originRoot.querySelectorAll('style').forEach((styleNode) => {
        shadowRootRef.appendChild(styleNode.cloneNode(true));
      });

      // The copied view stylesheet contains a :host rule with an opaque canvas
      // background; it would paint over the page behind the portal. Neutralize it.
      const override = new CSSStyleSheet();
      override.replaceSync(':host { background: transparent; overflow: visible; }');
      shadowRootRef.adoptedStyleSheets = [...shadowRootRef.adoptedStyleSheets, override];

      shadowRootRef.appendChild(options.element);
      entry.contentEl.appendChild(shadowHost);
      entry.shadowHost = shadowHost;
      entry.shadowRootRef = shadowRootRef;
      entry.mountedElement = options.element;
    } else {
      const slotName = `slot-${entry.id}`;
      const slotEl = document.createElement('slot');
      slotEl.name = slotName;
      entry.contentEl.appendChild(slotEl);

      options.element.setAttribute('slot', slotName);
      this.appendChild(options.element);

      entry.mountedElement = options.element;
      entry.slotEl = slotEl;
    }

    // re-evaluate the backdrop click-through now that the element is in the entry
    this.syncPortalState();
    this.scheduleEntryFocus(entry);

    return {
      id: entry.id,
      update: () => {
        // Element updates via its own reactive properties
      },
      setActive: (active: boolean) => {
        entry.active = active;
        this.syncPortalState();
        if (active && entry.kind === 'modal') this.scheduleEntryFocus(entry);
        else this.scheduleTopModalFocus();
      },
      focus: () => this.focusEntryIfActive(entry, true),
      close: () => {
        this.unmountEntry(entry.id);
      },
    };
  }

  private restoreEntryFocus(entry: PortalEntry): void {
    const target = entry.returnFocus;
    entry.returnFocus = null;
    if (!target?.isConnected) {
      this.scheduleTopModalFocus();
      return;
    }

    requestAnimationFrame(() => {
      if (!target.isConnected) return;
      const top = this.getTopActiveEntry();
      if (!top) {
        target.focus({ preventScroll: true });
        return;
      }
      if (this.isWithinEntry(top, target)) {
        target.focus({ preventScroll: true });
      } else if (top.kind === 'modal') {
        this.scheduleEntryFocus(top);
      } else {
        this.focusEntry(top);
      }
    });
  }

  public unmountEntry(id: string) {
    const idx = this.entries.findIndex((item) => item.id === id);
    if (idx === -1) return;
    const [entry] = this.entries.splice(idx, 1);

    if (entry.shadowRootRef && !entry.mountedElement) {
      render(html``, entry.shadowRootRef, { host: entry.host });
    }
    if (entry.mountedElement) {
      entry.mountedElement.removeAttribute('slot');
      if (
        entry.mountedElement.parentNode === this ||
        entry.mountedElement.parentNode === entry.shadowRootRef
      ) {
        entry.mountedElement.remove();
      }
    }
    if (entry.editorWatcher) {
      entry.editorWatcher.disconnect();
    }
    entry.layerEl.remove();
    this.syncPortalState();
    this.restoreEntryFocus(entry);
  }
}

let portalSingleton: AppModalPortal | null = null;

export function getModalPortal(): AppModalPortal {
  if (portalSingleton && portalSingleton.isConnected) {
    return portalSingleton;
  }
  const existing = document.body.querySelector('app-modal-portal') as AppModalPortal | null;
  if (existing) {
    portalSingleton = existing;
    return existing;
  }
  const portal = document.createElement('app-modal-portal') as AppModalPortal;
  document.body.appendChild(portal);
  portalSingleton = portal;
  return portal;
}

export const portalManager = {
  mountTemplate(options: PortalTemplateOptions): PortalHandle {
    return getModalPortal().mountTemplate(options);
  },
  mountElement(options: PortalElementOptions): PortalHandle {
    return getModalPortal().mountElement(options);
  },
};
