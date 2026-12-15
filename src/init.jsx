import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';

import './i18n/index.js';
import { StrictMode } from 'react';
import { MantineProvider } from '@mantine/core';
import { Notifications, notifications } from '@mantine/notifications';
import { QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { showLoadErrorNotification } from './utils/notifications.js';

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
            <App socket={socket} />
            <Notifications position="top-right" />
          </BrowserRouter>
        </QueryClientProvider>
      </MantineProvider>
    </StrictMode>
  );
};
