# Чат (Slack)

[![hexlet-check](https://github.com/VeraMarty12/react-urfu-project-12/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/VeraMarty12/react-urfu-project-12/actions)

Напишите real-time приложение на React, используя AJAX, REST, websockets, React (с хуками) + Zustand + TanStack Query + @mantine/form

Учебный проект Хекслета: https://ru.hexlet.io/
Как это должно работать: https://files.hexlet.app/a/ose685

## Демо

Приложение задеплоено на Render: https://react-urfu-project-12-tzg1.onrender.com

Бесплатный инстанс Render засыпает при простое, поэтому первый запрос после паузы может идти до минуты — достаточно обновить страницу.


## Стек

- JavaScript
- React (хуки)
- Vite — сборка и dev-сервер
- oxlint — линтер (конфигурация `.oxlintrc.json`, `npm run lint`)
- Zustand — состояние интерфейса (кто вошёл, какой канал открыт)
- TanStack Query — кеш серверных данных (каналы, сообщения)
- Mantine и @mantine/form — компоненты и формы
- @mantine/notifications — всплывающие уведомления
- leo-profanity — фильтрация нецензурных слов в сообщениях и именах каналов
- Socket.IO — real-time обмен сообщениями через websockets
- React Router — клиентский роутинг
- i18next и react-i18next — тексты интерфейса вынесены в словарь, локаль по умолчанию — ru
- @sentry/react + Bugsink — сбор ошибок продакшена (Sentry-совместимый коллектор)

## Установка

Нужен Node.js 22.12 или новее — это требование сервера `@hexlet/chat-server`.

```bash
git clone https://github.com/VeraMarty12/react-urfu-project-12.git
cd react-urfu-project-12
make install
```

`make install` — это `npm ci`; можно вызвать и напрямую.

## Запуск в режиме разработки

Сервер чата (отдаёт собранную статику и API на порту 5001):

```bash
npx start-server -s ./dist
```

Dev-сервер Vite с горячей перезагрузкой (порт 5173):

```bash
npm run dev
```

Запросы к `/api` и websocket-соединение Vite проксирует на `http://localhost:5001` (см. `vite.config.js`), поэтому фронтенд работает с того же origin, что и в продакшене.

## Сборка и запуск собранного приложения

```bash
make build   # npm run build → dist
make start   # npx start-server -s ./dist
```

## Структура

```text
index.html              точка входа Vite
vite.config.js          прокси /api и /socket.io на сервер чата
.oxlintrc.json          конфигурация линтера oxlint
Makefile                install / build / start
src/index.jsx           открывает сокет, зовёт init и монтирует результат
src/sentry.js           подключение Bugsink через Sentry SDK (DSN проекта, переопределяется VITE_SENTRY_DSN)
src/init.jsx            собирает приложение (MantineProvider + QueryClientProvider + BrowserRouter, хранилища Zustand) и ловит ошибки отрисовки через Sentry.ErrorBoundary
src/App.jsx             маршруты: / — чат (только с токеном), /login — вход, /signup — регистрация, * — 404
src/api/request.js             обёртка над fetch: JSON, Authorization: Bearer <токен>
src/api/queries.js             запросы TanStack Query: каналы и сообщения
src/api/mutations.js           сообщения (useMutation + оптимистичное обновление) и каналы: создание, переименование, удаление
src/hooks/useChatSocket.js     подписка на события сокета (сообщения и каналы), статус соединения, дозагрузка после реконнекта
src/components/Header.jsx          общий хедер: ссылка Hexlet Chat на главную и кнопка «Выйти» для вошедших
src/components/ErrorFallback.jsx   запасной экран при ошибке отрисовки
src/components/Layout.jsx          каркас страниц без боковой панели (вход, регистрация, 404)
src/components/ProtectedRoute.jsx  пускает на защищённую страницу только при наличии токена
src/components/ChannelsList.jsx    список каналов в левой панели: переключение, меню управления, кнопка добавления
src/components/AddChannelModal.jsx     модальное окно создания канала (@mantine/form + валидация)
src/components/RenameChannelModal.jsx  модальное окно переименования канала
src/components/RemoveChannelModal.jsx  модальное окно подтверждения удаления канала
src/utils/validateChannelName.js  правила имени канала: от 3 до 20 символов, без повторов
src/utils/notifications.js        всплывающие уведомления: успешные операции с каналами, ошибки загрузки и соединения
src/utils/profanity.js            фильтрация нецензурных слов (leo-profanity, словари en + ru)
src/i18n/index.js              настройка i18next: ресурсы, локаль по умолчанию ru
src/i18n/locales/ru.js         словарь русских текстов интерфейса
src/store/authStore.js         хранилище авторизации (Zustand + persist в localStorage): фабрика createAuthStore и контекст
src/store/uiStore.js           состояние интерфейса: текущий канал (Zustand): фабрика createUiStore и контекст
src/pages/HomePage.jsx      чат: панель каналов, сообщения текущего канала, форма ввода
src/pages/LoginPage.jsx     форма входа: логин через /api/v1/login (useForm из @mantine/form)
src/pages/SignupPage.jsx    форма регистрации через /api/v1/signup: валидация полей и обработка 409
src/pages/NotFoundPage.jsx  страница 404
```

`init` принимает сокет параметром, поэтому тот, кто запускает приложение, может подменить его своим — этим пользуются автоматические проверки. Все объекты состояния (кеш запросов TanStack Query и хранилища Zustand) создаются внутри `init` и передаются компонентам через контекст, а не на уровне модуля — так один запуск приложения не тащит состояние в следующий.

## Сбор ошибок

Ошибки приложения собирает [Bugsink](https://www.bugsink.com/) — сервис сбора ошибок, совместимый с Sentry SDK. `src/index.jsx` вызывает `initSentry()` из `src/sentry.js` до рендера: подключается `@sentry/react` с DSN проекта, так что необработанные ошибки и отклонённые промисы уходят в Bugsink автоматически. Ошибки отрисовки React перехватывает `Sentry.ErrorBoundary` в `src/init.jsx` и показывает запасной экран «Что-то пошло не так» вместо пустой страницы.

DSN задан в `src/sentry.js` значением по умолчанию; другой DSN (например, своего проекта Sentry) можно передать переменной окружения `VITE_SENTRY_DSN` при сборке. DSN — публичный идентификатор проекта, не секрет.

## Использование

<!-- Добавьте примеры запуска и запись asciinema — именно это смотрит работодатель -->

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
