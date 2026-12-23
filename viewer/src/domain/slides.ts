// Splits a Markdown chapter into presentation slides by `---` rules or `##` headings,
// ignoring markers inside fenced code blocks and YAML frontmatter.

export type SlideSplitMode = 'auto' | 'hr' | 'h2';

export interface SlideDoc {
  index: number;
  title: string;
  markdown: string;
}

function extractSlideTitle(markdown: string, fallbackIndex: number): string {
  const lines = markdown.split('\n');
  for (const line of lines) {
    const m = /^#{1,3}\s+(.+)$/.exec(line.trim());
    if (m) return m[1].trim();
  }
  return `Слайд ${fallbackIndex + 1}`;
}

export function splitMarkdownIntoSlides(markdown: string, mode: SlideSplitMode = 'auto'): SlideDoc[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  let start = 0;

  // Skip YAML frontmatter
  if (lines[0]?.trim() === '---') {
    let end = 1;
    while (end < lines.length && lines[end].trim() !== '---') end++;
    if (end < lines.length) start = end + 1;
  }

  const bodyLines = lines.slice(start);
  let effectiveMode: 'hr' | 'h2' = mode === 'auto' ? 'h2' : mode;
  if (mode === 'auto') {
    let hrCount = 0;
    let inFence = false;
    let fence = '';
    for (const raw of bodyLines) {
      const t = raw.trim();
      const fm = /^(`{3,}|~{3,})/.exec(t);
      if (fm) {
        if (!inFence) {
          inFence = true;
          fence = fm[1];
        } else if (t.startsWith(fence)) {
          inFence = false;
          fence = '';
        }
        continue;
      }
      if (!inFence && /^(?:---+|\*\*\*+)$/.test(t)) hrCount++;
    }
    effectiveMode = hrCount >= 2 ? 'hr' : 'h2';
  }

  const chunks: string[][] = [[]];
  let inFence = false;
  let fence = '';

  for (const raw of bodyLines) {
    const t = raw.trim();
    const fm = /^(`{3,}|~{3,})/.exec(t);
    if (fm) {
      if (!inFence) {
        inFence = true;
        fence = fm[1];
      } else if (t.startsWith(fence)) {
        inFence = false;
        fence = '';
      }
      chunks[chunks.length - 1].push(raw);
      continue;
    }

    if (!inFence) {
      if (effectiveMode === 'hr' && /^(?:---+|\*\*\*+)$/.test(t)) {
        chunks.push([]);
        continue;
      }
      if (effectiveMode === 'h2' && /^##\s+/.test(t)) {
        if (chunks[chunks.length - 1].some((l) => l.trim().length > 0)) {
          chunks.push([]);
        }
      }
    }
    chunks[chunks.length - 1].push(raw);
  }

  const slides: SlideDoc[] = [];
  for (const chunk of chunks) {
    const md = chunk.join('\n').trim();
    if (!md) continue;
    slides.push({
      index: slides.length,
      title: extractSlideTitle(md, slides.length),
      markdown: md,
    });
  }

  if (slides.length === 0) {
    slides.push({ index: 0, title: 'Слайд 1', markdown: markdown.trim() || '# Пустой слайд' });
  }
  return slides;
}
