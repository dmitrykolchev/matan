# Matan Viewer

Десктопное приложение для просмотра и редактирования учебника (книга лежит в
`E:\Matan` — `book/contents.md`, `book/chapter_XX.md`, `book/appendix_*.md`).
Рендерер собран на Lit 3 + Vite 8, компоненты и тема-система перенесены из
проекта BusinessUI (все 6 тем, accents, пресеты фона, density, ru/en), масштаб
текста — канон блог-ридера. Оболочка — Electron, локальный Node-сервер
обслуживает собранный рендерер и файловый API (`/api/*`).

## Требования

- Node.js 20+ и npm (проверено на Node 22)
- Доступ к github.com при первой установке (Electron скачивает бинарник)

## Установка

```powershell
cd E:\Matan\viewer
npm install
```

Если бинарник Electron не скачался автоматически (в `node_modules\electron\dist`
нет `electron.exe`), выполните:

```powershell
node node_modules/electron/install.js
```

## Сборка

```powershell
npm run lint    # tsc --noEmit — проверка типов
npm run build   # vite build -> dist/
```

## Запуск (desktop, Electron)

```powershell
npm start       # = npm run build && electron .
```

Electron сам поднимает локальный сервер (порт выбирается автоматически),
открывает окно и грузит `http://127.0.0.1:<порт>`. Корень книги по умолчанию —
папка, соседняя с `viewer` (`E:\Matan`). Задайте `MATAN_ROOT`, чтобы указать
другую:

```powershell
$env:MATAN_ROOT = "D:\книги\matan"; npm start
```

Меню приложения: Сохранить (`Ctrl+S`), Открыть оглавление (`Ctrl+O`),
**Папка книги…** (выбор корня), Увеличить/уменьшить текст (`Ctrl+±` /
`Ctrl+-`), Сбросить масштаб (`Ctrl+0`), Тема и палитра…

## Запуск в браузере (dev-режим)

Нужны два процесса:

```powershell
npm run server  # файловый API на 127.0.0.1:3110 (+ отдаёт dist, если собран)
npm run dev     # vite dev-server на http://127.0.0.1:3101, проксирует /api -> 3110
```

Откройте в браузере `http://127.0.0.1:3101`.

## Скрипты

| Команда        | Что делает                                            |
|----------------|-------------------------------------------------------|
| `npm run dev`    | vite dev-server (порт 3101, proxy `/api` -> 3110)     |
| `npm run server` | локальный сервер: файловый API + отдача `dist` (3110) |
| `npm run build`  | production-сборка рендерера в `dist/`                 |
| `npm start`      | сборка + запуск Electron                              |
| `npm run lint`   | проверка типов TypeScript                             |

## Структура

```
viewer/
  electron/      main.js (окно, меню) + preload.js (шорткаты меню -> события)
  server.js      http-сервер: /api/config, /api/file (GET/PUT), отдача dist
  src/
    main.ts            точка входа рендерера
    components/        common/ (компоненты BusinessUI) + viewer/ (app-viewer, панель настроек)
    state/store.ts     тема-конвейер BusinessUI (applyThemeAndCustomization, пресеты, overrides)
    domain/            toc.ts (парсинг contents.md), api.ts (файловый API)
    i18n/              ru/en
    styles/base.css, index.css   токены тем, шрифты (Manrope, JetBrains Mono, KaTeX, codicon)
  public/fonts/  шрифты, копируются в dist
  index.html     страница с <app-viewer>
```

## Релизы (Windows / macOS / Linux)

Пакетирование делает `electron-builder` (конфигурация — в `package.json`, секция
`build`): Windows — установщик NSIS и portable-exe; macOS — DMG и zip для x64 и
arm64; Linux — AppImage и deb. Локальная сборка пакета (на своей ОС):

```powershell
npm run dist        # = npm run build && electron-builder
```

Готовые релизы собирает GitHub Actions (`.github/workflows/release.yml`) — он
запускается на push тега `v*` (например `v1.0.0`) и создаёт релиз на GitHub с
артефактами для всех трёх ОС:

```powershell
git tag v1.0.0
git push origin v1.0.0
```

Установка:

- **Windows**: `Matan Viewer Setup x.x.x.exe` (установка) или portable-exe —
  запуск без установки.
- **macOS**: `.dmg` для Intel и Apple Silicon; при первом запуске macOS
  может потребовать разрешить приложение из ненадёжного источника (билды не
  подписаны и не нотифицированы).
- **Linux**: AppImage (`chmod +x`, запустить) или `.deb` (`sudo apt install
  ./matan-viewer_*.deb`).

Распространение книги: приложение ищет книгу в папке, соседней с программой
(т.е. положите установочную папку внутрь папки книги). Если приложение
установлено отдельно (Program Files и т.п.), оглавление не найдено — боковая
панель покажет «Оглавление не найдено по пути …» и кнопку **Выбрать папку
книги…**. То же меню **Файл → Папка книги…**. Папка выбирается один раз и
запоминается (в настройках Electron). Корень можно задать и переменной
окружения `MATAN_ROOT` — она имеет приоритет:

```powershell
$env:MATAN_ROOT = "D:\книги\matan"   # папка, содержащая book\contents.md
```

## Примечания

- Настройки (тема/фон/density/язык) хранятся в localStorage браузера Electron
  (`matanviewer_customization_v1`), масштаб чтения — в `matanviewer_zoom`.
- Файловый API ограничен корнем книги: пути за его пределы отклоняются.
- Компоненты, чьи стили импортируются как `*.css`, обрабатываются плагином
  `vite-plugin-lit-css` (css -> `CSSResult`), как в BusinessUI.
