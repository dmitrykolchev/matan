# Задача 2. Метаданные книги (`book.yaml`)

Статус: проверено (девелоперский режим и установленное приложение, `v1.3.0`).

## Что нужно

В папке книги лежит факультативный файл `book.yaml` — metadata книги.
Приложение читает его и показывает на стартовом экране (плитка) и в списке
книг настроек; поля закрывают название, авторов, издание, описание, обложку,
язык, лицензию, версию, дату обновления. Все поля необязательные: без файла
плитка берёт название из `contents.md` (первый заголовок `#`), метку из имени
папки и обложку `cover.*` в той же папке.

## Принятые решения

- Файл `book.yaml`, YAML-карта `key: value` (тот же минимальный YAML, что
  `toc.yaml`), в корневой папке книги. Поля: `title`, `subtitle`, `authors`
  (строка, список `- имя` или список через запятую), `edition`, `description`,
  `cover`, `language`, `license`, `version`, `updated`.
- Metadata читает сторона приложения (`domain/book-meta.ts`), сторона оболочки
  (Rust/сервер) файл не разбирает: он проходит как обычный текст через
  `read_book_file` / `/api/bookfile`. Загрузка книги из GitHub качает и его
  (фильтр `.yaml` уже есть).
- `title` metadata важнее заголовка `contents.md`; `cover` metadata важнее
  найденного `cover.*`; обложка из metadata — путь внутри папки книги.
- Плитка показывает: обложку, название, авторов, число глав, отметку «Открыта».
  Строка metadata (`авторы · издание · версия · updated · язык · лицензия`)
  была в списке книг настроек; список убран, metadata показывают плитки
  стартового экрана.
- Парсер не меняет канонические `app-markdown` / `toc-yaml`.

## Шаги

1. `domain/book-meta.ts`: `BookMeta`, `parseBookMeta(text)`, `emptyMeta()`.
2. `api.ts`: `BookEntry.meta`, `readBookMeta(root)` (через `readBookFile`).
3. `app-viewer.ts`: `refreshBooks()` читает `book.yaml`, `contents.md`,
   `toc.yaml` на книгу; `bookMeta` состояния открытой книги, шапка показывает
   `bookMeta.title`; плитки строятся из metadata.
4. `viewer-settings-panel.ts`: строка metadata в строке книги
   (`bookMetaLine`), CSS `.book-meta`.
5. Метаданные в книгах репозитория: `examples/analysis/book.yaml`,
   `examples/cover-book/book.yaml`.
6. README (корень и `viewer/`): поля `book.yaml`, приоритет над `contents.md`.

## Как проверять

- Парсер: `node --experimental-strip-types -e "import('./src/domain/book-meta.ts')…"`
  на обоих файлах репозитория (список авторов, `cover`, date).
- Дев-режим (3101/3110): стартовый экран показывает название и авторов
  `examples/cover-book`; список книг в настройках убран, строку metadata читают
  плитки (`E:\TEMP\opencode\cdp-settings.mjs`).
- Пакетное приложение: книга, загруженная из GitHub, сохраняет `book.yaml` и
  показывает его плитку.

## Заметки

- `updated`/`version` — строки, YAML-парсер их не превращает в числа-даты.
- Картинка обложки из metadata (`cover: cover.png`) читается тем же путём, что
  картинки глав (base64 → data: URL).
- Задача 1 зависит от этой: плитка показывает поля metadata.
- Проверено: дев-режим (`cdp-start.mjs`, `cdp-settings.mjs`) — плитки показывают
  `title` и авторов `analysis` и `cover-book` (`Дмитрий Колчев · 1-е издание ·
  1.2 · 2026-12-07 · ru · MIT`), brand книги = `title` из `book.yaml`; раздел
  «Библиотека книг» настроек — только поле «Папка книг» и «Выбрать папку книг…»,
  `.book-row` в панели нет; пакетное приложение (`cdp-installed4.mjs`) — книга,
  скачанная из GitHub (`E:\DownloadedBooks\cover-book-gh-i`), сохраняет
  `book.yaml`, brand «Тестовая книга с обложкой», 2 главы.
