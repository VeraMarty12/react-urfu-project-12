import * as Sentry from '@sentry/react';

// Подключение Sentry — сервиса сбора ошибок.
// DSN проекта — публичный идентификатор: он не является секретом и попадает
// в клиентскую сборку. Переменная окружения VITE_SENTRY_DSN при сборке
// позволяет подставить DSN другого проекта (например, Bugsink).
const dsn = import.meta.env.VITE_SENTRY_DSN;

export const initSentry = () => {
  if (!dsn) {
    return;
  }

  Sentry.init({
    dsn,
  });
};
