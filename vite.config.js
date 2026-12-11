import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Запросы к API и websocket-соединение в режиме разработки уходят на сервер
// @hexlet/chat-server (порт 5001), поэтому фронтенд живёт на 5173 и не знает
// о том, что бэкенд где-то ещё.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
      '/socket.io': {
        target: 'http://localhost:5001',
        changeOrigin: true,
        ws: true,
      },
    },
  },
});
