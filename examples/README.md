# Пример книги

`cover-book/` — мини-книга из двух глав, которая показывает факультативные части
книжного формата: **обложку** (`cover.png`) и **картинки** (`images/`), на которые
ссылается разметка глав. Папка `cover-book` и есть папка книги — она содержит
`toc.yaml`, `contents.md`, главы и картинки, как `examples/analysis/`.

Загрузите её в Matan Viewer:

- URL репозитория: `https://github.com/dmitrykolchev/matan`
- Папка книги в репозитории: `examples/cover-book`
- Ветка: `master`

После загрузки книга появляется плиткой на стартовом экране со своей обложкой;
картинки открываются внутри глав, ссылка на отсутствующий файл показывает свой
alt-текст.

## Примеры книг: химия и физика

`caffeine/` — мини-книга о химии кофеина: блоки SMILES и Molfile/SDF,
изображения молекул (SVG), графики растворимости и выведения, mermaid-диаграммы.
Демонстрация химических возможностей viewer (раздел 12.18 руководства) и
построения графиков (раздел 12.7).

`relativity/` — мини-книга «Введение в общую теорию относительности»:
формулы (LaTeX), графики лоренц-фактора и радиуса Шварцшильда, диаграмма
Минковского, гравитационная яма, линзирование, mermaid-хронология и
предметный указатель.

`agentic-dev/` — мини-книга «Введение в агентскую разработку ПО»: цикл
агента, математика верификации (pass@k, брак принятых патчей, ROI),
неантропоморфный конвейер, граница доверия, закон Амдала и Литтла;
формулы, графики, mermaid-диаграммы и SVG-иллюстрации.

## Учебник и лекции

`analysis/` — учебник по математическому анализу. Сейчас в папке есть главы 1–2
и Приложение Б; `toc.yaml` описывает план полного курса, включая ещё не созданные
главы. `shaposhnikov/` — пять лекций (`lecture_01.md`, `lecture_02.md`,
`lecture_03.md`, `lecture_13.md`, `lecture_14.md`); транскрипты, черновики, аудиты
и заметки лежат в `work/`.

## Textbook and lectures

`analysis/` is the mathematical analysis textbook. It currently contains chapters
1–2 and appendix B; `toc.yaml` describes the planned full course, including chapters
not yet created. `shaposhnikov/` contains five lectures (`lecture_01.md`,
`lecture_02.md`, `lecture_03.md`, `lecture_13.md`, `lecture_14.md`); transcripts,
drafts, audits and notes are in `work/`.

## Example books: chemistry and physics

`caffeine/` is a mini-book about caffeine chemistry: SMILES and Molfile/SDF
blocks, molecule images (SVG), solubility and clearance plots, mermaid diagrams —
a showcase of the viewer's chemistry features (guide §12.18) and plotting (§12.7).

`relativity/` is a mini-book "Introduction to general relativity": LaTeX
formulas, Lorentz-factor and Schwarzschild-radius plots, a Minkowski diagram,
gravity well, lensing, a mermaid timeline and a subject index.

`agentic-dev/` is a mini-book "Introduction to agentic software development":
the agent loop, the mathematics of verification (pass@k, accepted-defect rate,
ROI), a non-anthropomorphic pipeline, trust boundary, Amdahl's and Little's law;
formulas, plots, mermaid diagrams and SVG illustrations.

## Руководство пользователя

Рядом лежат две книги-руководства: `user-guide/` (русское) и
`user-guide-en/` (английское). Это одно и то же руководство: английский
вариант — перевод русского, но с отдельными снимками экрана. Для русской книги
используется русский интерфейс, для английской — английский. Обе книги загружаются
средством «Демо-книги» при первом запуске.

## User guide

Next to it are the two guide books: `user-guide/` (Russian) and
`user-guide-en/` (English). They are the same guide — the English one is the
translation of the Russian one, but with separate screenshots: the Russian guide
uses the Russian interface and the English guide uses the English interface.
Both are loaded by the «Demo books» dialog on first launch.
