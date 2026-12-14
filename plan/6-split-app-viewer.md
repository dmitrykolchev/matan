# Задача 6. Разделение app-viewer.ts

Статус: в работе — фаза 2 завершена; фаза 3 завершена (3.1–3.5); фаза 4 завершена (4.1–4.4): `ScrollMemoryController`, `NavCoordinator`, `ShellBindings`, `DocumentOpener` (`scroll-memory-controller.ts`, `nav-coordinator.ts`, `shell-bindings.ts`, `document-opener.ts`); шаг 1.1 выполнен: `buildCommandPaletteItems` → `domain/command-palette.ts` + vitest (7 тестов); CDP-гейты `topbar.cdp`, `sidebar.cdp`, `mobilesheet.cdp`, `rail.cdp`, `editor.cdp`, `refpop.cdp`, `shelf.cdp`, `metamodal.cdp`, `docmodals.cdp` подключены к `gates:cdp`; проверки зелёные (tsc, 163 vitest, gates, полный CDP-набор); app-viewer.ts — 5184 строк, app-viewer.css — 677; базовая линия — коммит `055f79b`, viewer 1.14.0.

## Что нужно

`viewer/src/components/viewer/app-viewer.ts` — 8694 строки: один класс
`AppViewer extends LitElement` с ~130 `@state`-полями, ~194 методами и
`render()` длиной ~2000 строк (строки 4320–6363). Цель — разбить файл на
фрагменты по функциональности (топбар, сайдбар, рейлы, тулбар и т. п.) и
вынести чистую логику в `domain/`, доведя `app-viewer.ts` до ≤ 2000 строк
(состояние + оркестрация) **без изменения поведения**.

## Принятые решения

- Только перенос, не переписывание: имена функций и логика сохраняются;
  улучшения и переименования — отдельными коммитами после.
- Состояние остаётся в одном месте — в `AppViewer`; новый глобальный store
  не вводится (это смена архитектуры, а не разделение файла).
- Конвенции проекта: чистая логика → `domain/` (под vitest); UI-фрагменты →
  Lit-компоненты по образцу `viewer-settings-panel.ts` (`@property` вход,
  `CustomEvent` выход, свой `.css`, переводы внутри через `getTranslation`).
- Запрет для компонентов: не мутировать состояние shell напрямую, не держать
  ссылок на `AppViewer`; намерения пользователя — только событиями вверх.
- `Cargo.lock` в коммиты рефакторинга не включать; после каждой фазы — строка
  о состоянии в `CONTEXT.md`.

## Контракт независимости (три уровня)

**Уровень A — самодостаточные** (своё UI-состояние внутри, данные props,
намерения событиями):

| Компонент | Статус | Забирает из app-viewer |
|---|---|---|
| `viewer-scratchpad` | уже отдельный компонент | только dock-менеджмент shell |
| `viewer-settings-panel`, диалоги open/create/book-builder, `viewer-book-catalog`, `viewer-web-welcome`, unsaved/remove | уже вынесены | — |
| `viewer-mobile-sheet` | вынесен (шаг 2.3) | `renderMobileSheet` (~420 строк) → 27 props / 30 событий; close-then-act-оркестрация кликов осталась в shell (обработчики биндингов) |
| `viewer-ref-popover` | вынесен (шаг 2.6): 7 props / 5 событий (`popover-enter/leave`, `open-full`, `goto-source`, `ref-click`) | hover-таймеры и позиционирование — в shell (hover приходит из чипов документа) |
| `viewer-notes-rail` | вошёл в `viewer-rail` (шаг 2.4) | фильтры/поиск — состояние shell (props + события `notes-*`), как TOC-фильтр сайдбара |

**Уровень B — данные от shell, локальное своё** («умный рендер», глупые решения):

| Компонент | Props | Events | Локальное состояние |
|---|---|---|---|
| `viewer-topbar` | screen, mode, dirty, navCanBack/Forward + labels, zoom, bookMeta.title | toggle-sidebar/outline/zen/scratchpad, set-mode, save, back/forward, open-* | — |
| `viewer-sidebar` | toc, activeChapterId, collapsed*, progress, filter | open-chapter, open-section, toggle-part/chapter, filter-change, contents | — (без состояния: фильтр живёт в shell, сброс при смене книги — там же) |
| `viewer-rail` (вкладки outline/notes/bookmarks) | вынесен (шаг 2.4): 9 props / 15 событий; `OutlineItem` переехал в компонент | set-tab, jump-heading/annotation/bookmark, notes-* | — (вкладка и фильтры — состояние shell) |
| `viewer-editor-toolbar` + `viewer-editor-statusbar` | вынесены (шаг 2.5): тулбар 3 props / 5 событий (`editor-snippet` с prefix/suffix/placeholder, меню — ключи), статусбар 3 props / 1 событие `editor-diag-click`; Monaco-вставки (`applyToolbarSnippet`, меню «Учебник»/«Дополнительно») остались в shell | — (mdLineNumbers/WordWrap — состояние shell) |

**Уровень C — не делить** (остаётся в shell и контроллерах фазы 4):

- Ядро документа: `app-markdown` ↔ `app-code-editor` (Monaco), `syncLock`,
  dirty-трекинг (`savedContent`), debounce preview, scroll-spy, progress,
  восстановление позиций. Здесь состояние действительно общее; нарезка
  породит prop-drilling или общий мутабельный объект.
- Машина `openPending` и история навигации — оркестрация, не UI.

## Фазы

### Фаза 0. Базовая линия (1 шаг, коммитов нет)

Зафиксировать зелёный статус: `tsc --noEmit`, `vitest` (147 тестов),
`npm run gates`, `npm run gates:cdp` (при наличии Chrome/dev-сервера).
Точка отката — `055f79b`.

### Фаза 1. Чистая логика в `domain/` (5 шагов, −800 строк)

| # | Из app-viewer.ts | В файл | Содержание |
|---|---|---|---|
| 1.1 | ✅ `buildCommandPaletteItems` | `domain/command-palette.ts` | чистая `buildCommandPaletteItems(t, ctx)`; ctx — снимок состояния (~30 полей) и колбэки (~37); `NavTarget`/`PaletteDoc` переехали туда; shell-метод — тонкая сборка ctx; vitest `tests/command-palette.test.ts` (7 тестов); выполнено после фазы 4 по запросу |
| 1.2 | `filteredAndSortedTiles`, `libraryCategories`, `hasMeta`, сборка `BookTile` (2777–2848) | `domain/library-tiles.ts` | фильтрация/сортировка/категории; типы `BookTile`, `LibrarySort` переезжают |
| 1.3 | `insertTextbookSnippet`, `insertMoreToolbarItem`, `applyToolbarSnippet` (3615–3656, 4053–4137) | `domain/editor-snippets.ts` | строковые вставки «Учебника» и «Дополнительно» |
| 1.4 | `outlineItems` (3026–3050) | `domain/outline.ts` | парсинг заголовков в `OutlineItem[]` |
| 1.5 | keys и чтение/запись prefs: `ZOOM_KEY`, `LAYOUT_KEY`, `STUDY_MODE_KEY`, `LIBRARY_SORT_KEY`, `MDOPTS_KEY`, `saveLayout` (982–1003) | `domain/layout-prefs.ts` | типизированные геттеры/сеттеры |

Проверка после каждого шага: `tsc` + `vitest` (новые тесты на 1.1–1.3
обязательны) + `gates`. Критерий фазы: app-viewer ≈ 7900 строк, поведение
не изменилось (`newfeats.cdp` — палитра команд, настройки).

### Фаза 2. Компонентизация по функциональности (6 шагов, −1500 строк)

Порядок от простого протокола к сложному:

1. `viewer-topbar` — простейший протокол, быстрый win (~300 строк).
2. `viewer-sidebar` — TOC-рендер + прогресс + фильтр (~600 строк).
3. `viewer-mobile-sheet` (~450 строк).
4. `viewer-notes-rail` + `viewer-rail` вкладок (~580 строк).
5. `viewer-editor-toolbar` (~400 строк).
6. `viewer-ref-popover` — последний: завязан на hover-таймеры и
   позиционирование относительно текста.

CSS-правила фрагментов переходят в компонентные `.css`; общий фундамент
остаётся в `baseStyles`. Проверка после каждого: `tsc` + `vitest` +
`gates:cdp` (`guide-en` — TOC/якоря; `newfeats` — заметки/закладки/тулбар).
Критерий фазы: app-viewer ≈ 6400 строк.

### Фаза 3. Стартовый экран и модалки (5 шагов, −1000 строк)

Решение: «тело» UI в компонентах, поэтому фаза 3 — не механический разрез
`render()`, а компонентизация оставшихся кусков (модалки — отдельные
компоненты, по согласованию с пользователем):

| # | Из render() | В файл | Содержание |
|---|---|---|---|
| 3.1 | ✅ полка библиотеки (~240 строк) + `hasMeta`/`libraryCategories`/`filteredAndSortedTiles`/типы | `viewer-library-shelf` + `domain/library-tiles` (+vitest) | план-шаг 1.3 выполнен здесь |
| 3.2 | ✅ модалка метаданных (~240 строк: карточка + форма правки) | `viewer-meta-modal` | draft-состояние — props из shell; события правки/сохранения; без baseStyles (host не получает геометрию, `:host` не утекает в портал) |
| 3.3 | ✅ документные модалки: поиск по книге, ref-модалка, модалка аннотации | `viewer-search-modal`, `viewer-ref-modal`, `viewer-annotation-modal` | `renderBookSearchResults`/`renderAnnotationModalBody` переехали внутрь; фокус поискового инпута — в компоненте; composer-textarea и snippet-вставка — публичные методы компонента (shell больше не держит его ref) |
| 3.4 | ✅ тонкие модалки-обёртки: settings(+updates), open, create, builder, path, remove, demo, update, unsaved | `viewer-settings-modal`, `viewer-open-book-modal`, `viewer-create-book-modal`, `viewer-book-builder-modal`, `viewer-path-modal`, `viewer-remove-modal`, `viewer-demo-modal`, `viewer-update-modal`, `viewer-unsaved-modal` | диалоговые ref-вызовы (refreshServerLibrary/loadDroppedZip/openWithZipPath, reset, submit, loadFromBook/saveAll) — публичные методы обёрток; updates-CSS и demo-CSS переехали в компоненты; в shell не осталось ни одного `<app-modal>` |
| 3.5 | ✅ оверлеи (lightbox, notice, drop-overlay) + разрез остатка `render()` на приватные методы | `viewer-lightbox`, `viewer-shell-overlays`; `renderTopbar`/`renderBody`/`renderMobile`/`renderModals`/`renderOverlays` + геттеры производных флагов | `render()` — 26 строк (критерий ≤ 300); print-медик скрывает теги компонентов; sidebar-гейт читает `.app-notice` через shadow-root `viewer-shell-overlays` |

Проверка после каждого: `tsc` + `vitest` + `gates` + новый CDP-гейт; полный
`gates:cdp` в конце фазы (визуальный регресс — главный риск). Критерий:
`render()` ≤ 300 строк.

### Фаза 4. Контроллеры ядра (4 шага, −1000 строк; только после фаз 2–3)

Классы, создаваемые в `AppViewer` с узким context-интерфейсом; состояние
остаётся в shell:

| # | Контроллер | Что забирает |
|---|---|---|
| 4.1 | ✅ `ScrollMemoryController` (`scroll-memory-controller.ts`) | позиции (get/setScrollTop/Max), programmatic-глубина, smooth-tail, suppress-окно; shell читает `isProgrammatic`/`isSuppressed`/`scrolledSinceNav` и зовёт `markScrolled`/`resetScrolledSinceNav`/`clearSmoothScrollTail` | контекст: `isDocScrolling`/`getPreviewPane`/`getMode`/`spyHeadings`; captureDepartureScroll и spy-история остались в shell (4.2) |
| 4.2 | ✅ `NavCoordinator` (`nav-coordinator.ts`) | spy-history bookkeeping (pendingSpyIdx/timer, schedulePendingSpy, buildSpyHistoryEntry, flushPendingSpy) + web-nav mirror (syncWebNavPush, флаги ready/initialNav/mutePush/applying); stack-orchestration (goHistory/restoreHistoryIndex/recordNavEntry/applyWebNavState/captureDepartureScroll/enrichCurrentOpenEntry) осталась в shell — она дергает открыние документов (4.4) | контекст — getter'ы shell (navHistory/rootPath/doc/mode/headingEls/isRestoringHistory/scrollMemory/syncNavHistoryState) |
| 4.3 | ✅ `ShellBindings` (`shell-bindings.ts`, Lit ReactiveController) | window key/mouse/scroll/resize/popstate + host drag-and-drop + store-подписка + OS-события (shortcuts, dropped paths, openMdFile, close) + dedupeShortcut; beforeunload/drag-хендлеры внутри контроллера, close-guard вынесен в `handleCloseRequested`; host задаётся в конструкторе (Lit 3 не присваивает его сам) | контекст — арк-обёртки shell-методов; mobileMediaQuery/layout-config/localStorage остались в shell |
| 4.4 | ✅ `DocumentOpener` (`document-opener.ts`) | цепочки `open*/doOpen*` (book/contents/chapter/bookFile/mdFile/browserMdFiles), `readExternalContent`, машина `openPending` (`pending`/`setPending`), `handleConfirm`; типы `OpenDoc`/`NavMeta`/`OpenPending` переехали сюда; в shell — фасады `openBook`/`openBookFile` (их дерут гейты) и прямые вызовы `documentOpener.*` | контекст ~38 членов: геттеры/сеттеры state shell (doc/rootPath/screen/zen/catalog/search/openFiles/docAnnotations/...) + операции (saveScrollPos/loadBook/refreshBooks/fileContentAndPreview/scrollAfterLoad/recordNavEntry/syncOpenFilesList/save/restoreHistoryIndex/...) |

Проверка после каждого: полный `gates` + ручная проверка навигации (история,
web-nav в браузере). 4.4 — самая рискованная, делать последней.
Критерий (итог): app-viewer ≤ 2000 строк.

## Риски и откат

1. Каждый шаг — независимый коммит `refactor(viewer): …`; сломался шаг →
   `git revert` одного коммита, не откат фазы.
2. Не смешивать перенос и улучшения в одном коммите.
3. Ядро документа (уровень C) не компонентизировать — только контроллеры.

## Критерии приёмки

- `app-viewer.ts` ≤ 2000 строк; `render()` ≤ 300 строк.
- Новые `domain/`-модули покрыты vitest; общее число тестов ≥ 147.
- `tsc`, `vitest`, `gates`, `gates:cdp` — зелёные.
- Поведение приложения идентично (CDP-гейты + ручная проверка навигации,
  заметок, мобильного режима).
