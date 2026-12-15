import { useEffect, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

// Слушает сокет: новые сообщения от других пользователей сразу попадают
// в кеш TanStack Query. После потери связи и переподключения список
// сообщений перезапрашивается, чтобы не потерять пропущенное.
const useChatSocket = (socket) => {
  const queryClient = useQueryClient();
  // Пока сокет ни разу не сообщил о проблеме, не пугаем пользователя баннером:
  // при открытии страницы соединение ещё только устанавливается.
  const [isConnected, setIsConnected] = useState(true);
  const wasDisconnectedRef = useRef(false);

  useEffect(() => {
    if (!socket) {
      return undefined;
    }

    const handleNewMessage = (message) => {
      queryClient.setQueryData(['messages'], (old = []) => (
        old.some((item) => item.id === message.id) ? old : [...old, message]
      ));
    };

    const handleDisconnect = () => {
      wasDisconnectedRef.current = true;
      setIsConnected(false);
    };

    const handleConnectError = () => {
      setIsConnected(false);
    };

    const handleConnect = () => {
      setIsConnected(true);
      if (wasDisconnectedRef.current) {
        wasDisconnectedRef.current = false;
        queryClient.invalidateQueries({ queryKey: ['messages'] });
      }
    };

    socket.on('newMessage', handleNewMessage);
    socket.on('disconnect', handleDisconnect);
    socket.on('connect_error', handleConnectError);
    socket.on('connect', handleConnect);

    return () => {
      socket.off('newMessage', handleNewMessage);
      socket.off('disconnect', handleDisconnect);
      socket.off('connect_error', handleConnectError);
      socket.off('connect', handleConnect);
    };
  }, [socket, queryClient]);

  return isConnected;
};

export default useChatSocket;
