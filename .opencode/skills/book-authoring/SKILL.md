---
name: Book authoring cycle
description: Полный цикл создания и сопровождения книг-примеров в examples/: структура, contents.md и toc.yaml, формулы/графики/mermaid/картинки, обложка через ImageMagick, проверки артефактов, коммит и library-архив
---

# цикл создания книг (examples/)

Полный цикл для создания и правки книг-примеров в `examples/`. Читать вместе
с `AGENTS.md`; формат книги — канон в `examples/user-guide/chapter_12.md` (§12.6, §12.7, §12.8, §12.18).

## 1. Структура книги

- Папка `examples/<name>/`: `book.yaml`, `contents.md`, главы `chapter_NN.md`,
  `images/`, опционально `index.md` (предметный указатель), генерируемый
  `toc.yaml` и `cover.png`.
- `book.yaml`: `title`, `subtitle`, `authors`, `edition`, `description`,
  `cover: cover.png`, `categories`, `tags`, `language`, `license`, `version`,
  `updated`.
- `contents.md` — канонические конструкции: `## Часть ...`, `### Глава N. ...`,
  строки секций `- N.M. Название`, опционально `## Предметный указатель`
  (тогда нужен `index.md` со ссылками на якоря).
- В главах: заголовок `# Глава N. ...`, секции `## N.M. Название` — точно как
  строки секций в contents.md (иначе якоря toc не совпадут).
- Возможности Matan: формулы `$...$` / `$$...$$`; графики `plot`/`graph`
  (синтаксис §12.7: `title`, `x`, `y`, `f:`, `point:`, `tangent:`, `area:`);
  `mermaid` (§12.8); химические блоки `smiles`/`molfile`/`sdf` (§12.18);
  картинки `![alt](images/x.svg)`.

## 2. toc.yaml

Генерировать, не редактировать руками:

```pwsh
node viewer/scripts/gen-toc.mjs examples/<name>
```

Якоря секций — slug заголовка (`anchor()` в gen-toc.mjs): строчные, без
пунктуации, пробелы → дефисы. Ссылки в `index.md` сверять с якорями из toc.yaml.

## 3. Обложка

- SVG 600×800 без текста класть в `tmp/cover-<name>.svg` (текст в SVG через
  magick ненадёжен).
- Растризовать с текстом: `magick tmp/cover-<name>.svg -font C:/Windows/Fonts/georgiab.ttf -fill '#e2e8f0' -pointsize 36 -gravity north -annotate +0+70 '...' ... examples/<name>/cover.png`
  (шрифты: georgiab.ttf — заголовки, segoeui.ttf — мелкий текст; редкие глифы
  вроде ∈ могут пропасть — проверять картинкой через read).
- В `book.yaml` прописать `cover: cover.png`.

## 4. Проверки после правок

- CJK-артефакты: `grep` по папке на `[\p{Han}\p{Hiragana}\p{Katakana}\p{Hangul}]` — должно быть пусто.
- Латиница в прозе: `Select-String -Pattern '[A-Za-z]{4,}'` — просмотреть каждый
  токен (LaTeX-макросы, mermaid, имена файлов, термины — легитимны; смешения
  типа «Вweak», «effort идёт» — нет).
- Все ссылки `images/...` существуют; якоря `index.md`/toc совпадают с заголовками.
- После каждой вставки через edit перечитывать фрагмент: артефакты проскакивают.

## 5. Завершение цикла

- Абзац в `examples/README.md` (RU и EN разделы).
- Коммит `feat(examples): ...` (только файлы задачи; `Cargo.lock` не трогать),
  пуш в `origin/master`.
- library-архив: zip с префиксом `<name>/` + копия `book.yaml` в `<name>.yaml`
  (см. `tmp/pack-example-books.ps1`; `library/` в gitignore, не коммитить).

## Ловушки

- Длинные главы писать частями: первая через `write`, остальные через `edit`
  по уникальному «хвосту» — иначе обрезка по лимиту вывода.
- PowerShell: `${p}` вместо `"$p:"`; сложную логику — в `.ps1` в `tmp/`.
- Записи файлов из скриптов: `WriteAllText` + UTF8 без BOM (CRLF сохраняется).