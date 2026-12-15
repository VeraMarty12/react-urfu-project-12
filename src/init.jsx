import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';

import './i18n/index.js';
import { StrictMode } from 'react';
import * as Sentry from '@sentry/react';
import { Center, MantineProvider, Stack, Text, Title } from '@mantine/core';
import { Notifications, notifications } from '@mantine/notifications';
import { QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import App from './App.jsx';
import { showLoadErrorNotification } from './utils/notifications.js';

// Запасной экран на случай ошибки отрисовки: ошибка уходит в Sentry,
// а пользователь видит понятное сообщение вместо пустой страницы.
const ErrorFallback = () => {
  const { t } = useTranslation();

  return (
    <Center mih="100vh" px="md">
      <Stack align="center" ta="center" gap="sm">
        <Title order={1} size="h2">{t('errorBoundary.title')}</Title>
        <Text>{t('errorBoundary.description')}</Text>
      </Stack>
    </Center>
  );
};

// init — единственная точка сборки приложения: сокет приходит снаружи,
// поэтому тот, кто запускает приложение, может подменить его своим.
// Этим пользуются автоматические проверки.
export default async (socket) => {
  const queryClient = new QueryClient({
    queryCache: new QueryCache({
      // Ошибка загрузки каналов или сообщений — повод показать уведомление.
      onError: (error) => showLoadErrorNotification(error),
    }),
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  notifications.clean();

  return (
    <StrictMode>
      <MantineProvider>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <Sentry.ErrorBoundary fallback={<ErrorFallback />}>
              <App socket={socket} />
            </Sentry.ErrorBoundary>
            <Notifications position="top-right" />
          </BrowserRouter>
        </QueryClientProvider>
      </MantineProvider>
    </StrictMode>
  );
};
