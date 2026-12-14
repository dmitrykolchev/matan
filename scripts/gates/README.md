# Gates

Repeatable checks for Matan Viewer. Run them after changing the viewer code,
the guides, the demo books or the release workflow. Every gate exits with a
non-zero code when a check fails.

## Static gates — no prerequisites

    npm run gates

- `i18n-parity` — `viewer/src/i18n/ru.ts` and `en.ts` define the same keys in
  every namespace (no string may exist in one language only).
- `guide-labels` — every UI label quoted with «…» in `examples/user-guide-en`
  exists as a literal in `en.ts`.

## CDP gates — headless Chrome drives the real app

    npm run gates:cdp       # guide-en, newfeats, topbar, sidebar, mobilesheet, rail, editor, refpop, shelf, metamodal, docmodals, demo-prodweb
    npm run gates:packaged  # create-book

- `guide-en.cdp` — the English guide book renders: whole TOC, metadata (the
  version must match the app), KaTeX, reference chips, screenshot images,
  TOC anchors.
- `newfeats.cdp` — bookmarks, annotation categories/filters/search, editor
  image paste, editor diagnostics, library search/sort, metadata editing,
  study-notes export. Needs the `analysis` and `user-guide` books inside
  `BOOKS_DIR`; restores `book.yaml` and deletes the pasted image afterwards.
- `topbar.cdp` — the extracted `viewer-topbar` renders its mobile branch on a
  narrow viewport (icon cluster, brand).
- `sidebar.cdp` — the extracted `viewer-sidebar`: TOC parts/chapters/sections,
  reading progress, TOC filter (empty state, clear), part collapse/expand,
  chapter open + active marking; on 420px the fixed-overlay branch and its
  close button (opened through the topbar toggle).
- `mobilesheet.cdp` — the extracted `viewer-mobile-sheet`: opens from the
  topbar menu button on 420px, fixed overlay with the four groups, zoom step
  keeps it open, mode switch closes it first (close-then-act), header close
  button and backdrop click hide it; absent on desktop.
- `rail.cdp` — the extracted `viewer-rail`: outline tab and jump, annotation
  controls (category filter, search, clear) through real clicks, bookmarks
  empty state with the export footer, close button, mobile fixed overlay.
- `editor.cdp` — the extracted `viewer-editor-toolbar` (H2 snippet button,
  Textbook and More dropdown menus, settings toggle) and
  `viewer-editor-statusbar` (three stats, OK diagnostics chip). The warning-chip
  cycling stays in `newfeats.cdp`.
- `refpop.cdp` — the extracted `viewer-ref-popover`: shows from the focus-hover
  path with the entry title, pointer-enter cancels the pending hide, open-full
  opens the reference modal and clears the popover, Escape closes both.
- `shelf.cdp` — the extracted `viewer-library-shelf`: tile grid mirrors the
  shell list, search filter + clear button, sort buttons, open tile opens the
  book dialog.
- `metamodal.cdp` — the extracted `viewer-meta-modal`: the tile info button
  opens the card in the portal, edit mode renders the draft form, field changes
  reach the shell draft state, cancel returns to the card, close resets flags.
- `docmodals.cdp` — the extracted document modals: the ref modal (entry card,
  missing-key state, close), the search modal (query wiring, prompt state,
  close) and the annotation composer (category, tabs, markdown, close).
- `demo-prodweb.cdp` — spins up its own production server and library folder,
  imports the demo books through the `/api/zip` proxy and verifies every
  downloaded file byte-for-byte against `examples/`. Needs the network.
- `create-book.cdp` — the packaged exe: typing reaches the wizard (input-leak
  regression), parts can be added, the native cover picker fills the preview,
  submitting creates and opens the book. Deletes the probe book afterwards.

### Prerequisites

- Chrome — set `CHROME=<path to chrome.exe>` if it is not in the default
  Program Files location.
- `gates:cdp` needs a running dev server: `npm run dev` from the repository
  root (http://127.0.0.1:3000) or standalone vite (http://127.0.0.1:3101);
  point the gates at it with `GATE_DEV_URL`. `demo-prodweb` additionally
  needs `npm run build`.
- `gates:packaged` needs a built exe (`npm run dist`) and **no running Matan
  Viewer** (the app is a single instance). The gate refuses to run otherwise.

### Environment variables

| Variable | Default | Used by |
| --- | --- | --- |
| `CHROME` | Program Files location | all CDP gates |
| `GATE_DEV_URL` | `http://127.0.0.1:3000` | guide-en, newfeats, topbar, sidebar, mobilesheet, rail, editor, refpop, shelf, metamodal, docmodals |
| `GATE_DEV_PORT` | `9311` / `9312` | CDP port of guide-en / newfeats |
| `GATE_TOPBAR_PORT` / `GATE_SIDEBAR_PORT` / `GATE_MOBILE_PORT` / `GATE_RAIL_PORT` / `GATE_EDITOR_PORT` / `GATE_REFPOP_PORT` / `GATE_SHELF_PORT` / `GATE_METAMODAL_PORT` / `GATE_DOCMODALS_PORT` | `9315` / `9316` / `9317` / `9318` / `9326` / `9327` / `9328` / `9329` / `9330` | CDP port of topbar / sidebar / mobilesheet / rail / editor / refpop / shelf / metamodal / docmodals |
| `GATE_PROD_PORT` / `GATE_PROD_WEB_PORT` | `9313` / `3210` | CDP port / web port of demo-prodweb |
| `GATE_PACKAGED_PORT` | `9314` | CDP port of create-book |
| `GATE_EXE` | `viewer/src-tauri/target/release/matan-viewer.exe` | create-book |
| `GATE_COVER` | `examples/cover-book/cover.png` | create-book |
| `BOOKS_DIR` | `<repo>/books` | newfeats |
