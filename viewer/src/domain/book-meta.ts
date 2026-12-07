// Book metadata: the file book.yaml in the book folder (the same minimal YAML
// shape as toc.yaml — a map of scalar keys, a list of `- item` lines where a value
// is a list). Everything is optional: a book without book.yaml keeps the title from
// contents.md, its folder name as the label and cover.* in the folder as the cover.
//
// title    the name of the book (the tile and the topbar show it)
// subtitle one line under the title
// authors  a name, a comma-separated string, or a list of names
// edition  edition / printing
// description  a short text under the title of the tile
// cover    the picture the tile shows: a path inside the book folder
// language ru / en / …
// license  the license of the book
// version  the version of the book
// updated  the date the book was last updated

export interface BookMeta {
  title: string;
  subtitle: string;
  authors: string[];
  edition: string;
  description: string;
  cover: string;
  language: string;
  license: string;
  version: string;
  updated: string;
}

export function emptyMeta(): BookMeta {
  return {
    title: '',
    subtitle: '',
    authors: [],
    edition: '',
    description: '',
    cover: '',
    language: '',
    license: '',
    version: '',
    updated: '',
  };
}

// a YAML scalar: a double-quoted JSON string, or a bare value
function scalar(value: string): string {
  const v = value.trim();
  if (v.startsWith('"')) {
    try {
      return JSON.parse(v) as string;
    } catch {
      return v.slice(1).replace(/"$/, '');
    }
  }
  return v;
}

// one key: value pair, split at the first colon
function splitPair(pair: string): [string, string] {
  const split = pair.indexOf(':');
  return [pair.slice(0, split).trim(), pair.slice(split + 1).trim()];
}

const FIELDS = ['title', 'subtitle', 'edition', 'description', 'cover', 'language', 'license', 'version', 'updated'] as const;

/** The metadata of a book folder ('' text gives the empty map). */
export function parseBookMeta(text: string): BookMeta {
  const meta = emptyMeta();
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].replace(/\t/g, '  ').trimEnd();
    const content = line.trimStart();
    if (content === '' || content.startsWith('#')) continue;
    // only the top level keys of the map, nested lines are read by the key that owns them
    if (line.length - content.length > 0) continue;
    if (!content.includes(':')) continue;
    const [key, value] = splitPair(content);
    if (value !== '') {
      if (key === 'authors') {
        meta.authors = scalar(value).split(',').map((name) => name.trim()).filter(Boolean);
      } else if ((FIELDS as readonly string[]).includes(key)) {
        meta[key as (typeof FIELDS)[number]] = scalar(value);
      }
      continue;
    }
    // a list of `- item` lines on the deeper lines of the same key
    const items: string[] = [];
    while (i + 1 < lines.length) {
      const next = lines[i + 1].replace(/\t/g, '  ');
      const stripped = next.trimStart();
      if (stripped === '' || stripped.startsWith('#')) {
        i++;
        continue;
      }
      if (next.length - stripped.length === 0 || !stripped.startsWith('- ')) break;
      items.push(scalar(stripped.slice(2)));
      i++;
    }
    if (key === 'authors') meta.authors = items;
    else if (key === 'description') meta.description = items.join(' ');
  }
  return meta;
}
