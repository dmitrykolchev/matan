# Задача 2. Метаданные книги (`book.yaml`)

Статус: реализовано, не проверено.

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
  Список книг в настройках показывает строку metadata:
  `авторы · издание · версия · updated · язык · лицензия` (то, что есть).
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
  `examples/cover-book`, список настроек показывает строку metadata.
- Пакетное приложение: книга, загруженная из GitHub, сохраняет `book.yaml` и
  показывает его плитку.

## Заметки

- `updated`/`version` — строки, YAML-парсер их не превращает в числа-даты.
- Картинка обложки из metadata (`cover: cover.png`) читается тем же путём, что
  картинки глав (base64 → data: URL).
- Задача 1 зависит от этой: плитка показывает поля metadata.
