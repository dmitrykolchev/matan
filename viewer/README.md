# Matan Viewer

Десктопное приложение для просмотра и редактирования учебника (книга лежит в
`E:\Matan` — `book/contents.md`, `book/chapter_XX.md`, `book/appendix_*.md`).
Рендерер собран на Lit 3 + Vite 8, компоненты и тема-система перенесены из
проекта BusinessUI (все 6 тем, accents, пресеты фона, density, ru/en), масштаб
текста — канон блог-ридера. Оболочка — Tauri 2: системный WebView (WebView2 на
Windows, WebKit на macOS/Linux) и Rust-ядро с файловым API, меню и диалогом
выбора папки книги. Пакет весит единицы мегабайт, старт — доли секунды.

## Требования

- Node.js 20+ и npm
- Rust (stable) — устанавливается через rustup:
  `winget install --id Rustlang.Rustup` (Windows), `brew install rustup` (macOS),
  `curl https://sh.rustup.rs -sSf | sh` (Linux). После установки перезапустите
  терминал (`PATH` обновляется через `%USERPROFILE%\.cargo\bin`). На Windows нужен
  также Microsoft Visual Studio Build Tools (MSVC) — Rust-цель `msvc`.
- Linux: `libwebkit2gtk-4.1`, `libgtk-3-0`, `libxdo` (`sudo apt install
  libwebkit2gtk-4.1-dev libgtk-3-dev libxdo-dev`)
- Доступ к github.com/crates.io при первой установке (качаются crates)

## Установка зависимостей

```powershell
cd E:\Matan\viewer
npm install
```

## Сборка и запуск приложения (Tauri)

```powershell
npm run lint      # tsc --noEmit — проверка типов рендерера
npm start         # = tauri dev: vite dev-server + окно приложения
npm run dist      # = tauri build: пакеты для текущей ОС (viewer/src-tauri/target/release/bundle)
```

Корень книги определяется по порядку: `MATAN_ROOT` → сохранённый выбор папки →
папки вокруг установленного приложения; берётся первая папка, где есть
`book/toc.yaml` (источник оглавления) или `book/contents.md`. В диалоге можно
выбрать и саму папку `book` с файлами глав — она приводится к корню
(родительской папке). Если книга не найдена, боковая панель показывает путь и
кнопку **Выбрать папку книги…**; кнопка-иконка папки в шапке и меню
**Файл → Папка книги…** открывают тот же диалог. Выбранная папка запоминается
(settings.json в конфигурационном каталоге приложения).

Меню приложения: **Файл** — Сохранить (`Ctrl+S`), Оглавление книги (`Ctrl+O`),
Папка книги…, Выход; **Правка** — Отменить/Повторить (`Ctrl+Z` / `Ctrl+Shift+Z`,
передаются в Monaco), Вырезать/Копировать/Вставить/Выделить всё; **Вид** —
Увеличить/уменьшить текст (`Ctrl+±` / `Ctrl+-`), Сбросить масштаб (`Ctrl+0`),
Обновить (`Ctrl+R`); **Настройки** — Тема и палитра… (`Ctrl+,`).

Кнопки в шапке — только с иконками: Просмотр (глаз), Редактор (карандаш),
Сохранить (диск), масштаб текста, папка книги, настройки; переключатель режимов
подсвечивает активный.

Оглавление слева — список ровно до уровня ссылок: метки частей и **ссылки на
главы** (`<a href="book/chapter_XX.md">`). Иерархия строится из `book/toc.yaml`
(DocFX/Diplodoc-форма: `name` / `href` / `items`; генерация
`node viewer/scripts/gen-toc.mjs` из `contents.md`), без `toc.yaml` — из
`book/contents.md`. Заголовки ниже уровня глав (разделы `## N.M.`) не
перечисляются — структура открытого документа показана в рейле «Структура
документа» справа (scroll-spy по заголовкам превью).

Прокрутка колесом в системном WebView стоит движку HitTest под курсором на
каждый тик, а KaTeX-формула — дерево из сотен `<span>`: на мерной прокрутке
главы 2 тики колеса обходили дерево за 158 мс (тот же текст без формул — 2 мс).
Рендерер выносит блочные элементы (`p`, `li`, цитаты, формульные блоки,
таблицы, блоки кода, чек-листы) из hit-теста, layout и отрисовки через
`content-visibility: auto` + `contain-intrinsic-size` (HitTest 158 → 22 мс в
деве, 496 → 127 мс в пакетном приложении), а `.katex` получает
`pointer-events: none` — для прокрутки формула становится одним прямоугольником.
Заголовки намеренно не пропускаются: по ним живёт scroll-spy. Плата — формулы
не выделяются мышкой в режиме чтения. Так как непрокрашенные блоки имеют
предсказанную высоту, переход по рейлу пересчитывает позицию заголовка в
нескольких следующих кадрах (`alignToTop`).

В режиме «Редактор» над Monaco стоит каноническая панель инструментов редактора
блога BusinessUI (`app-toolbar` + `app-toolbar-button` +
`app-toolbar-separator`, `size="sm"`): `H2` `H3` `H4`, `B` `I`, «Код»,
«Блок кода», строчная формула `$…$` и формула блоком `$$…$$` (группа KaTeX
добавлена под книгу), «Цитата», «Список», «Чек-лист», «Ссылка», «Таблица»,
«Разделитель», поиск по тексту (`actions.find` Monaco) и меню настроек
редактора (номера строк, перенос строк — выбор в localStorage). Вставка работает
по логике BusinessUI (`applyToolbarSnippet`): выделение обворачивается
префиксом/суффиксом, при пустом выделении вводится плейсхолдер, после вставки
выделяется вставленный текст. Документ считается несохранённым, когда буфер
отличается от содержимого диска, поэтому программная загрузка файла (в том
числе отсутствующего) не помечает его изменённым.

Собирайте пакет через `npm run dist`: `tauri build` включает `custom-protocol`, и
приложение грузит встроенный `dist`. Обычный `cargo build --release` считает
сборку dev-режимом, и приложение открывает `devUrl` (`127.0.0.1:3101`).

## Запуск в браузере (dev-режим, без Tauri)

Нужны два процесса:

```powershell
npm run server  # файловый API на 127.0.0.1:3110 (+ отдаёт dist, если собран)
npm run dev     # vite dev-server на http://127.0.0.1:3101, проксирует /api -> 3110
```

Откройте `http://127.0.0.1:3101`. Тот же рендерер: в браузере файловый API идёт
через HTTP, в Tauri — через Rust-команды (`api.ts` выбирает режим сам).

## Скрипты

| Команда        | Что делает                                              |
|----------------|---------------------------------------------------------|
| `npm run dev`    | vite dev-server (порт 3101, proxy `/api` -> 3110)       |
| `npm run server` | локальный сервер: файловый API + отдача `dist` (3110)   |
| `npm run build`  | production-сборка рендерера в `dist/`                   |
| `npm start`      | `tauri dev` — приложение с hot-reload рендерера         |
| `npm run dist`   | `tauri build` — пакеты для текущей ОС                   |
| `npm run lint`   | проверка типов TypeScript                               |

## Структура

```
viewer/
  src-tauri/        Rust-оболочка: Cargo.toml, tauri.conf.json, src/main.rs, src/lib.rs
                    (команды get_config/read_file/write_file/choose_root, меню, события)
                    capabilities/default.json, icons/, target/ (сборка, в .gitignore)
  server.js         http-сервер для dev-режима в браузере: /api/config, /api/file
  scripts/          gen-toc.mjs (book/toc.yaml из contents.md), check-toc.mts
  src/
    main.ts            точка входа рендерера
    components/        common/ (компоненты BusinessUI) + viewer/ (app-viewer, панель настроек)
    state/store.ts     тема-конвейер BusinessUI (applyThemeAndCustomization, пресеты, overrides)
    domain/            toc.ts (парсинг contents.md), toc-yaml.ts (DocFX-форма toc.yaml),
                       api.ts (Tauri-команды или HTTP)
    i18n/              ru/en
    styles/base.css, index.css   токены тем, шрифты (Manrope, JetBrains Mono, KaTeX, codicon)
  public/fonts/  шрифты, копируются в dist
  index.html     страница с <app-viewer>
```

## Релизы (Windows / macOS / Linux)

Готовые релизы собирает GitHub Actions (`.github/workflows/release.yml`) — он
запускается на push тега `v*` (например `v1.0.1`) и публикует релиз на GitHub с
пакетами для всех трёх ОС через `tauri-apps/tauri-action`:

```powershell
git tag v1.0.1
git push origin v1.0.1
```

Локальная сборка пакета (на своей ОС): `npm run dist`, готовые файлы — в
`viewer/src-tauri/target/release/bundle/` (Windows: `nsis`-установщик и `.msi`;
macOS: `.dmg` и `.app.tar.gz` для x64 и arm64; Linux: AppImage, deb, rpm).

Запуск без установки: `tauri build` собирает exe со встроенным фронтендом
(`custom-protocol`), поэтому `viewer/src-tauri/target/release/matan-viewer.exe`
работает как единственный файл. Релиз содержит его в
`Matan.Viewer_<версия>_windows_x64_portable.zip`.

Установка (не обязательна):

- **Windows**: `Matan Viewer_1.1.0_x64-setup.exe` или `.msi`; без установки —
  portable-exe из архива (нужен WebView2 Runtime, есть в Windows 10/11).
- **macOS**: `.dmg` для Intel и Apple Silicon; без установки — распаковать
  `Matan Viewer.app` из `.app.tar.gz`. Билды не подписаны и не нотифицированы,
  при первом запуске открывается правым кликом → «Открыть».
- **Linux**: AppImage (`chmod +x`, запустить) — без установки; или `.deb` /
  `.rpm` (`sudo apt install ./matan-viewer_*.deb`).

Распространение книги: приложение ищет книгу в папке, соседней с программой
(т.е. положите portable-exe внутрь папки книги). Если приложение установлено
отдельно (Program Files и т.п.), боковая панель предложит **Выбрать папку
книги…** — укажите папку, содержащую `book\toc.yaml` (источник оглавления) или
`book\contents.md` (или саму папку `book`, она приводится к корню); выбор
запоминается. Корень можно задать и переменной окружения `MATAN_ROOT` — она
имеет приоритет:

```powershell
$env:MATAN_ROOT = "D:\книги\matan"   # папка, содержащая book\toc.yaml
```

## Примечания

- Настройки (тема/фон/density/язык) хранятся в localStorage WebView
  (`matanviewer_customization_v1`), масштаб чтения — в `matanviewer_zoom`,
  выбранная папка книги — в `settings.json` конфигурационного каталога
  приложения (`%APPDATA%/com.matan.viewer` и т.п.).
- Файловые команды Rust ограничены корнем книги: абсолютные пути и выходы
  через `..` отклоняются.
- Компоненты, чьи стили импортируются как `*.css`, обрабатываются плагином
  `vite-plugin-lit-css` (css -> `CSSResult`), как в BusinessUI.
