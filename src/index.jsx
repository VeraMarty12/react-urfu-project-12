import { createRoot } from 'react-dom/client';
import { io } from 'socket.io-client';

import init from './init.jsx';
import { initSentry } from './sentry.js';

const run = async () => {
  initSentry();

  const socket = io();
  const root = createRoot(document.getElementById('root'));
  root.render(await init(socket));
};

run();
