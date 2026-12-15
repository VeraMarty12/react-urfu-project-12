import * as Sentry from '@sentry/react';

// Подключение Bugsink — сервиса сбора ошибок, совместимого с Sentry SDK.
// DSN проекта — публичный идентификатор: он не является секретом и попадает
// в клиентскую сборку. Переменная окружения VITE_SENTRY_DSN при сборке
// позволяет подставить DSN другого проекта.
const dsn = import.meta.env.VITE_SENTRY_DSN
  || 'https://d402080885524759be2c60aab637d294@reactproject.bugsink.com/1';

export const initSentry = () => {
  Sentry.init({
    dsn,
  });
};
