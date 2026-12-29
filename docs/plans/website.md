# Статический сайт репозитория: dmitrykolchev.github.io/matan

План статического веб-сайта репозитория с краткой документацией на английском
языке со скриншотами. Деплой — GitHub Pages. Реализация не начата; этот файл —
только план.

## Решения и ключевые допущения

> [!IMPORTANT]
> **Подтверждённые решения:**
> - **Объём:** краткая EN-документация (condensed), не полный гайд
>   (`examples/user-guide-en`, 13 глав с математическим курсом — не публикуем).
> - **Технология:** свой лёгкий билд (markdown → HTML через markdown-it +
>   KaTeX), без фреймворков (ни VitePress, ни MkDocs).
> - **Расположение исходников:** папка `site/` (не `docs/`, чтобы `docs/plans/`
>   не попадал на публичный сайт).
> - **Деплой:** GitHub Pages, source: GitHub Actions (workflow `pages.yml`).
> - **Живое демо:** нет (v1) — только документация со скриншотами.
> - **Акцент:** десктопное приложение Matan Viewer (инсталляторы, Tauri-фичи);
>   веб-режим — короткий раздел без обещаний.
> - **Тема сайта:** строго Cyberpunk (Chrome Violet), без переключателя на
>   Light. Палитра из `viewer/src/state/store.ts` (chromeViolet): canvas
>   `#070614`, surface `#100d26`, subtle `#171336`, текст `#f3f1ff` /
>   `#c0b8ff` / `#7e75c9`, акцент `#a855f7`, бордер `#2b2263`; неоновые
>   акценты по образцу `[data-theme='cyberpunk']` в `viewer/src/index.css`.
> - **Скриншоты:** только новые, снятые в теме Cyberpunk (Chrome Violet).
>   Светлые `gs-*.png` гайда на сайт не идут; гайд и `library/user-guide-en.zip`
>   не трогаем. Съёмка — dev-сервер с `MATAN_WEB_LIBRARY=0` (иначе показывается
>   web-library welcome, не десктопный стартовый экран), книга для ридера —
>   английские главы 8–9 гайда.
> - **Топологическая графика:** `site/src/topo.js` — порт
>   `viewer/src/domain/topo-surfaces.ts` на canvas без зависимостей (Klein
>   bottle, Möbius strip, wave torus, Enneper); hero-канвас на Home, сетка
>   статичных кадров на Features; палитра из CSS-переменных темы.

## Текущее состояние (факты)

- Сайта нет: GitHub Pages не включён (`has_pages: false`),
  `https://dmitrykolchev.github.io/matan/` отдаёт 404; упоминаний `github.io`
  в репозитории нет.
- Источники контента (английский): `README.md`, `examples/user-guide-en/`
  (13 глав, `toc.yaml`, 27 скриншотов `images/gs-*.png` — светлая тема),
  релизы с инсталляторами (`.github/workflows/release.yml`).
- Инфраструктура пересъёмки: CDP-харнесс `scripts/gates/lib/cdp.mjs`
  (headless Chrome, `send`/`ev`); dev-сервер `npm run dev` (корень) поднимает
  веб-версию приложения. Тема по умолчанию приложения — Cyberpunk +
  Chrome Violet (`DEFAULT_THEME = 'cyberpunk'` в `viewer/src/state/store.ts`).

## Структура сайта

- `site/src/index.md` — Home: что такое Matan Viewer, скриншоты стартового
  экрана и ридера, платформы, кнопка Download (ведёт на последний релиз).
- `site/src/install.md` — Download: инсталляторы Windows/macOS/Linux +
  portable, примечание macOS Gatekeeper (ad-hoc подпись), веб-версия кратко.
- `site/src/quick-start.md` — демо-книги из GitHub, стартовый экран, открытие
  книги (папка, GitHub URL, архив `.mbk`/`.matan`).
- `site/src/features.md` — обзор фич десктопа: ридер (KaTeX, plot/graph,
  mermaid), оглавление и навигация, поиск и каталог утверждений, заметки /
  закладки / скретчпэд / доска, ИИ-ассистент, редактор и формат книги,
  Book Studio.
- `site/src/book-format.md` — формат книги для авторов (condensed из глав
  12.6/13 гайда).
- `site/src/links.md` — ссылки: полное руководство (`user-guide-en` в
  репозитории), русское руководство, релизы, GitHub.
- `site/src/toc.yaml` — оглавление сайта в формате DocFX (парсер
  `viewer/src/domain/toc-yaml.ts`).
- `site/src/theme.css` — тема Cyberpunk (Chrome Violet): палитра выше,
  адаптивная сетка, сайдбар-оглавление, свечения по образцу `index.css`.
- `site/src/images/` — новые скриншоты в Киберпанке (см. ниже).

## Скрипт скриншотов

- `scripts/screenshots/site-shots.mjs` — на базе `scripts/gates/lib/cdp.mjs`
  (`openPage` + `Page.captureScreenshot`); свежий профиль headless Chrome,
  приложение стартует в дефолтном Cyberpunk/Chrome Violet (при необходимости
  тема фиксируется через localStorage-настройки).
- Экраны (~10): start screen, reader (глава с формулами), split, editor,
  settings (тема), statements catalog, quick-view cross-references,
  whiteboard, demo-books dialog.
- Выход: `site/src/images/*.png`. Гайд (`examples/user-guide-en/images/`) не
  изменяется.

## Билд

- `scripts/build-site.mjs` (корень): рендер `site/src/*.md` → HTML
  (markdown-it + KaTeX для `$…$`/`$$…$$`), навигация из `toc.yaml`, копирование
  `theme.css` и images; результат — `site/dist/` (статика: HTML + CSS +
  images).
- Зависимости `markdown-it`, `katex` добавляются в корневой `package.json`
  (katex уже есть в `viewer/`).

## Деплой (GitHub Pages)

- Включение Pages один раз: Settings → Pages → Source: GitHub Actions
  (или API `POST /repos/{owner}/{repo}/pages` с `build_type: workflow`).
- `.github/workflows/pages.yml`: триггеры — push в `master` (пути `site/**`,
  `scripts/build-site.mjs`, `package.json`) + `workflow_dispatch`; шаги —
  checkout → setup-node 22 → `npm ci` (корень) → `node scripts/build-site.mjs`
  → `actions/upload-pages-artifact` (`site/dist`) → `actions/deploy-pages`;
  permissions `pages: write`, `id-token: write`.
- URL: `https://dmitrykolchev.github.io/matan/`.

## Проверки

- Локально: `node scripts/build-site.mjs` → открыть `site/dist/index.html`.
- `scripts/gates/site.cdp.mjs` (по образцу существующих гейтов): все `<img>`
  существуют и разрешимы, якоря оглавления работают, KaTeX рендерится.
- После деплоя: `https://dmitrykolchev.github.io/matan/` отвечает 200.

## Вне зоны изменений

- `viewer/`, `library/`, `examples/` (кроме чтения скриншотов/контента),
  `docs/plans/` (планы фич не публикуются).
- Коммит — conventional commits (`feat(site): …`, `ci(site): …`), пуш в
  `origin/master`.