// Work around happy-dom ShadowRoot.adoptedStyleSheets rejecting Lit's CSSStyleSheet instances
// (cross-realm / prototype mismatch when Lit calls adoptStyles()).
if (typeof ShadowRoot !== 'undefined') {
  const sheetStore = new WeakMap<ShadowRoot, unknown[]>();
  Object.defineProperty(ShadowRoot.prototype, 'adoptedStyleSheets', {
    configurable: true,
    enumerable: true,
    get(this: ShadowRoot) {
      return sheetStore.get(this) ?? [];
    },
    set(this: ShadowRoot, value: unknown[]) {
      sheetStore.set(this, Array.isArray(value) ? value : []);
    },
  });
}
