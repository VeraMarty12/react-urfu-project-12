import { StrictMode } from 'react';

const App = ({ socket }) => (
  <div>
    <h1>Hexlet Chat</h1>
    <p>
      Приложение запущено. Сокет открыт точкой входа и передан сюда параметром:
      {' '}
      {socket !== undefined ? 'ok' : 'нет сокета'}.
    </p>
  </div>
);

// init — единственная точка сборки приложения: сокет приходит снаружи,
// поэтому тот, кто запускает приложение, может подменить его своим.
// Этим пользуются автоматические проверки.
export default async (socket) => (
  <StrictMode>
    <App socket={socket} />
  </StrictMode>
);
