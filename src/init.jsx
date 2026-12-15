import '@mantine/core/styles.css';

import { StrictMode } from 'react';
import { MantineProvider } from '@mantine/core';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';

// init — единственная точка сборки приложения: сокет приходит снаружи,
// поэтому тот, кто запускает приложение, может подменить его своим.
// Этим пользуются автоматические проверки.
export default async (socket) => (
  <StrictMode>
    <MantineProvider>
      <BrowserRouter>
        <App socket={socket} />
      </BrowserRouter>
    </MantineProvider>
  </StrictMode>
);
