# Задача 3. Открытие отдельных `.md` файлов

Статус: проверено (девелоперский режим и установленное приложение, `v1.3.0`).

## Что нужно

Из вьювера открыть для просмотра и/или редактирования отдельный `.md` файл,
не входящий в книгу: системный диалог выбора файла, файл открывается как
документ (читается и правится), и он виден в боковой панели — раздел
**«Открытые файлы»** над оглавлением книги. Список переживает перезапуск
приложения, активный файл подсвечен, клик открывает файл снова, кнопка
убирает его из списка.

## Принятые решения

- Область: **любой `.md`** через системный диалог. Rust читает и пишет файл по
  абсолютному пути (`read_any`, `write_any`), вне корня книги; диалог даёт
  `dialog:default`, новая capability не нужна.
- Список хранит сторона оболочки: `settings.json` (приложение) и
  `dev-settings.json` (сервер), ключ `openFiles` — абсолютные пути, свежий
  первый, максимум 20. Сторона приложения не хранит список в localStorage,
  чтобы поведение было одинаковым в Tauri и в браузере.
- Раздел панели: заголовок «Открытые файлы», кнопка «Открыть файл…», строки
  `имя.md` (путь в `title`), активный файл подсвечен, кнопка убрать —
  канонический `app-button size="xs" variant="ghost"` (24×24, без рамки) в конце
  строки.
- Открытый файл — документ (`OpenDoc` с флагом `external`), он не попадает в
  оглавление книги и не меняет корень книги; индикатор «Сохранено»/«Не
  сохранено» и диалог несохранённых изменений работают как с главой.
- В браузере (dev-режим) системного диалога нет: кнопка открывает диалог с
  полем пути (`app-input`), сторона приложения добавляет путь в список
  (`add_open_file`). Кнопка-иконка и меню есть только в Tauri, в браузере
  — поле пути.
- Меню: «Файл → Открыть файл…» с `Ctrl+Shift+O`, обработчик `open-file`.
- Файл можно открыть и из операционной системы: `bundle.fileAssociations`
  объявляет `md`/`markdown` (mimeType `text/markdown`), Windows — ассоциация в
  реестре, macOS — `CFBundleDocumentTypes` + open-file event, Linux — `MimeTypes`
  в `.desktop`. Путь приходит как аргумент запуска (`md_arg` → команда
  `startup_file`, renderer забирает его один раз) или событием `open-md-file`;
  `tauri-plugin-single-instance` передаёт аргументы повторного запуска
  работающему окну.

## Шаги

1. Rust: `read_any(path)`, `write_any(path, content)`, `choose_md_file(app)`
   (фильтр `md`/`markdown`, запоминает файл), `list_open_files`, `add_open_file`,
   `remove_open_file`; пункт меню и ускоритель.
2. `server.js`: `/api/anyfile` (GET читает, PUT пишет), `/api/openfiles`
   (GET список, POST add/remove), dev-режим хранит список в `dev-settings.json`.
3. `api.ts`: `readAny`, `writeAny`, `chooseMdFile`, `fetchOpenFiles`,
   `addOpenFile`, `removeOpenFile`.
4. `app-viewer.ts`: `OpenDoc.external`, чтение/запись по флагу, раздел панели,
   открытие файла, удаление из списка, `handleShortcut('open-file')`, диалог
   пути для браузера.
5. Ассоциация: `fileAssociations` в `tauri.conf.json`, `md_path`/`md_arg` +
   команда `startup_file` (Rust), `RunEvent::Opened` на macOS,
   `tauri-plugin-single-instance`, `startupFile`/`onOpenMdFile` (`api.ts`),
   вызов в `init()` и `connectedCallback`; `/api/startupfile` в dev-режиме.
6. i18n ru/en: `viewer.openFile`, `viewer.openFiles`, `viewer.removeFile`,
   `viewer.noOpenFiles`, `viewer.filePath`.
7. README (корень и `viewer/`): открытие файла, раздел панели, список,
   ассоциация `.md`.

## Как проверять

- Дев-режим: поле пути (файл вне книги, например `E:\Matan\README.md`), файл
  открывается, правка помечает документ несохранённым, сохранение пишет файл;
  после перезапуска страницы список остаётся (dev-settings.json).
- Дев-режим, файл от ОС: `POST /api/startupfile` с путём, перезагрузка страницы —
  файл открыт как документ, строка активна, brand книги показан
  (`E:\TEMP\opencode\cdp-start.mjs`, шаг 10).
- Пакетное приложение: диалог выбирает `.md` вне папки книги, файл открывается;
  раздел панели показывает имена, активный подсвечен; `Ctrl+Shift+O` открывает
  системный диалог (окно «Открыть Markdown-файл»); переход на главу книги и
  обратно проходит через диалог несохранённых изменений; список живёт после
  перезапуска приложения (`settings.json`).
- Ассоциация: после установки `HKCU\Software\Classes\.md` = `Markdown document`,
  `shell\open\command` = `matan-viewer.exe "%1"`; запуск
  `matan-viewer.exe E:\TEMP\opencode\test-open.md` открывает файл как документ
  (`E:\TEMP\opencode\cdp-pack-open.mjs`).
- Кнопка убрать строку: `app-button size="xs" variant="ghost"`, 24×24, бордер
  прозрачный (`E:\TEMP\opencode\cdp-files.mjs`, снимки `f-light.png`,
  `f-cyber.png`); кнопка «Открыть файл…» в заголовке раздела остаётся
  `size="sm" variant="icon"` (30×30). То же в пакетном приложении
  (`cdp-pack-files2.mjs`: открыть `E:\Matan\README.md` из приложения, ряд
  `README.md` с кнопкой 24×24 ghost, клик убирает строку; снимки
  `pf2-light.png`, `pf2-cyber.png`).
- Регрессия: стартовый экран, переключатель книг, загрузка из GitHub.

## Заметки

- Абсолютные пути читаются вне корня книги — это осознанный выбор: файл
  выбрал пользователь через системный диалог. Запись ограничена расширениями
  `.md`/`.markdown`/`.txt`.
- Открытый файл не участвует в scroll-spy оглавления книги: он документ, и
  рейл «Структура документа» работает по его заголовкам.
- `lastKey` запоминает главу книги; внешний файл запоминается списком
  `openFiles`, его открытие не перекрывает главу книги.
- Проверено: дев-режим (`cdp-start.mjs`, `cdp-labels.mjs`) — поле пути открывает
  `E:\Matan\README.md`, `Ctrl+Shift+O` открывает диалог пути, строки
  `README.md`/`test-open.md` активны, `POST /api/startupfile` + перезагрузка
  открывает файл как внешний документ (`external: true`, `file-row is-active`),
  brand книги показан; пакетное приложение (`cdp-installed.mjs`,
  `cdp-installed5.mjs`) — запуск `matan-viewer.exe test-open.md` открывает файл
  (`doc.external`, `rows: 1`, `chip: Сохранено`), `Ctrl+Shift+O` поднимает окно
  «Открыть Markdown-файл», `Ctrl+Shift+W`/`Ctrl+W` закрывают книгу, список
  `openFiles` возвращается после перезапуска (`settings.json`), реестр:
  `HKCU\Software\Classes\.md` = `Markdown document`,
  `shell\open\command` = `matan-viewer.exe "%1"`.
