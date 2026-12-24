// @vitest-environment happy-dom
import { describe, expect, it, afterEach } from 'vitest';
import '../../src/components/viewer/viewer-whiteboard/viewer-whiteboard';

afterEach(() => {
  document.body.innerHTML = '';
  localStorage.clear();
});

interface ShapeEl {
  kind: string;
  id: string;
  shape: string;
  colorIndex: number;
  width: number;
  start: { x: number; y: number };
  end: { x: number; y: number };
}

interface WbTest {
  selected: { kind: 'shape'; index: number } | null;
  deck: {
    activeSlideId: string;
    slides: Array<{
      id: string;
      title: string;
      updatedAt: number;
      background: 'auto';
      grid: 'none';
      elements: ShapeEl[];
      formulas: unknown[];
      texts: unknown[];
    }>;
  };
  undo(): void;
}

const press = (key: string, shiftKey = false) => {
  window.dispatchEvent(new KeyboardEvent('keydown', { key, shiftKey, bubbles: true, cancelable: true }));
};

const seedShape = (el: HTMLElement): WbTest => {
  const wb = el as unknown as WbTest;
  wb.deck = {
    activeSlideId: 's1',
    slides: [
      {
        id: 's1',
        title: 'S',
        updatedAt: 1,
        background: 'auto',
        grid: 'none',
        elements: [
          {
            kind: 'wb-shape',
            id: 'r1',
            shape: 'rect',
            colorIndex: 0,
            width: 2,
            start: { x: 0.2, y: 0.2 },
            end: { x: 0.4, y: 0.4 },
          },
        ],
        formulas: [],
        texts: [],
      },
    ],
  };
  wb.selected = { kind: 'shape', index: 0 };
  return wb;
};

// the selected object moves pixel by pixel with the arrow keys (Shift — 10 px
// steps); a nudge run collapses into a single undo step
describe('viewer-whiteboard arrow nudging', () => {
  it('moves the selected shape 1px per arrow press and 10px with Shift', async () => {
    const el = document.createElement('viewer-whiteboard') as HTMLElement & {
      open?: boolean;
      updateComplete?: Promise<boolean>;
    };
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;

    const wb = seedShape(el);

    press('ArrowRight');
    press('ArrowDown', true);
    await el.updateComplete;

    const shape = wb.deck.slides[0].elements[0];
    // the logical stage is 1200x750: 1px = 1/1200 horizontally, 1/750 vertically
    expect(shape.start.x).toBeCloseTo(0.2 + 1 / 1200, 6);
    expect(shape.start.y).toBeCloseTo(0.2 + 10 / 750, 6);
    expect(shape.end.x).toBeCloseTo(0.4 + 1 / 1200, 6);
    expect(shape.end.y).toBeCloseTo(0.4 + 10 / 750, 6);
  });

  it('coalesces a nudge run into a single undo step', async () => {
    const el = document.createElement('viewer-whiteboard') as HTMLElement & {
      open?: boolean;
      updateComplete?: Promise<boolean>;
    };
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;

    const wb = seedShape(el);

    press('ArrowRight');
    press('ArrowRight');
    press('ArrowUp');
    wb.undo();
    await el.updateComplete;

    // one undo rewinds the whole run back to the seeded position
    expect(wb.deck.slides[0].elements[0].start.x).toBeCloseTo(0.2, 6);
    expect(wb.deck.slides[0].elements[0].start.y).toBeCloseTo(0.2, 6);
  });
});