# Privacy Policy / Политика конфиденциальности

**Matan Viewer does not collect, use, store remotely, or transmit any personal
data.**

*English first; the Russian version follows.*

## English

### No personal data

Matan Viewer is a local desktop app for reading and editing Markdown textbooks.
It has no account, no user profile, no telemetry, no analytics, no ads, no
trackers, and no cookies. It does not ask for your name, e-mail, location,
contacts, or any other personal information, and it does not generate unique
device identifiers.

### Everything stays on your computer

All data the app works with lives only on your machine, in your user profile
(the app's configuration folder and the app's local storage):

- settings (theme, density, language, fonts, the chosen book folder);
- the list of books the app remembers;
- your notes, bookmarks, reading progress, checklists;
- the books themselves (Markdown files, pictures) in the folder you chose.

None of this is sent to the developer or to any server. Uninstalling the app
(and deleting its configuration folder) removes everything it created.

### Internet, only when you ask

The app is fully usable offline. It contacts the internet only for the
actions you start yourself:

1. **Downloading a book from GitHub** — you enter a repository URL, the app
   downloads the book's files from GitHub (`api.github.com`,
   `raw.githubusercontent.com`, `codeload.github.com`). The same hosts serve
   the once-a-day check of the starter book updates (the «Book updates»
   dialog and its button in the settings).
2. **Checking for updates** — the app asks the GitHub API for the latest
   release version (automatically at launch, no more than once a day, and
   with the button in the settings).
3. **The AI assistant** — when you ask a question or run an AI action, the
   app sends the text of the open document or selected fragment and your
   question to the AI provider you configured: a local Ollama / LM Studio on
   your own computer, or a remote OpenAI-compatible API chosen in the
   settings. Only that provider sees the text; the developer of Matan Viewer
   receives nothing, and the API key stays on your machine (the local server's
   environment or the app's environment variables).

These are ordinary web requests to the services you chose: GitHub and your
AI provider see the standard request data your browser sends (IP address,
user agent). The developer of Matan Viewer receives nothing. No identifiers,
no book titles, no notes, and no settings are transmitted to the developer.

### Open source

The whole app is published under the MIT license at
[github.com/dmitrykolchev/matan](https://github.com/dmitrykolchev/matan). The
code that runs is the code you can read in the repository; there are no hidden
network calls.

## Русский

### Персональных данных нет

Matan Viewer — локальное приложение для чтения и редактирования учебников в
Markdown. У него нет аккаунта, профиля пользователя, телеметрии, аналитики,
рекламы, трекеров и cookie. Приложение не запрашивает имя, e-mail, местоположение,
контакты и любые другие персональные данные и не создаёт уникальные
идентификаторы устройства.

### Всё остаётся на вашем компьютере

Все данные, с которыми работает приложение, живут только на вашей машине, в
вашем профиле пользователя (в конфигурационной папке приложения и его локальном
хранилище):

- настройки (тема, плотность, язык, шрифты, выбранная папка книг);
- список книг, которые запоминает приложение;
- ваши заметки, закладки, прогресс чтения, чек-листы;
- сами книги (файлы Markdown, картинки) в выбранной вами папке.

Ничто из этого не отправляется разработчику или на какие-либо серверы. Удаление
приложения (и его конфигурационной папки) стирает всё, что оно создало.

### Интернет — только по вашей просьбе

Приложение полностью работает офлайн. Оно выходит в сеть только ради
действий, которые начинаете вы сами:

1. **Загрузка книги с GitHub** — вы вводите URL репозитория, приложение
   скачивает файлы книги с GitHub (`api.github.com`,
   `raw.githubusercontent.com`, `codeload.github.com`). Те же хосты
   обслуживают ежедневную проверку обновлений базовых книг (диалог
   «Обновить книги» и его кнопка в настройках).
2. **Проверка обновлений** — приложение спрашивает у GitHub API версию
   последнего релиза (автоматически при запуске не чаще раза в день и по
   кнопке в настройках).
3. **ИИ-помощник** — когда вы задаёте вопрос или запускаете действие ИИ,
   приложение отправляет текст открытого документа или выделенного фрагмента
   и ваш вопрос тому ИИ-провайдеру, который настроили: локальным Ollama /
   LM Studio на вашем компьютере или удалённым OpenAI-совместимым API из
   настроек. Этот текст видит только настроенный провайдер; разработчик
   Matan Viewer ничего не получает, а API-ключ остаётся на вашей машине (в
   окружении локального сервера или приложения).

Это обычные веб-запросы к выбранным вам сервисам: GitHub и ваш ИИ-провайдер
видят стандартные данные запроса вашего браузера (IP-адрес, user agent).
Разработчик Matan Viewer ничего не получает. Идентификаторы, названия книг,
заметки и настройки разработчику не передаются.

### Открытый код

Приложение целиком опубликовано под лицензией MIT в
[github.com/dmitrykolchev/matan](https://github.com/dmitrykolchev/matan).
Код, который запускается, — это код, который можно прочесть в репозитории;
скрытых сетевых обращений нет.
