import { useEffect, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import {
  hideConnectionErrorNotification,
  showConnectionErrorNotification,
  showReconnectedNotification,
} from '../utils/notifications.js';

// Слушает сокет: новые сообщения, каналы и их изменения от других
// пользователей сразу попадают в кеш TanStack Query. После потери связи
// и переподключения списки перезапрашиваются, чтобы не потерять пропущенное.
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

    const handleNewChannel = (channel) => {
      queryClient.setQueryData(['channels'], (old = []) => (
        old.some((item) => item.id === channel.id) ? old : [...old, channel]
      ));
    };

    const handleRenameChannel = (channel) => {
      queryClient.setQueryData(['channels'], (old = []) => (
        old.map((item) => (item.id === channel.id ? { ...item, ...channel } : item))
      ));
    };

    const handleRemoveChannel = ({ id }) => {
      queryClient.setQueryData(['channels'], (old = []) => (
        old.filter((item) => item.id !== id)
      ));
      queryClient.setQueryData(['messages'], (old = []) => (
        old.filter((message) => message.channelId !== id)
      ));
    };

    const handleDisconnect = () => {
      wasDisconnectedRef.current = true;
      setIsConnected(false);
      showConnectionErrorNotification();
    };

    const handleConnectError = () => {
      setIsConnected(false);
      showConnectionErrorNotification();
    };

    const handleConnect = () => {
      setIsConnected(true);
      hideConnectionErrorNotification();
      if (wasDisconnectedRef.current) {
        wasDisconnectedRef.current = false;
        showReconnectedNotification();
        queryClient.invalidateQueries({ queryKey: ['messages'] });
        queryClient.invalidateQueries({ queryKey: ['channels'] });
      }
    };

    // Пропажа интернета на устройстве: сокет тоже отвалится, но браузер
    // сообщает об этом раньше — показываем уведомление сразу.
    const handleOffline = () => {
      wasDisconnectedRef.current = true;
      setIsConnected(false);
      showConnectionErrorNotification();
    };

    const handleOnline = () => {
      queryClient.invalidateQueries({ queryKey: ['messages'] });
      queryClient.invalidateQueries({ queryKey: ['channels'] });
    };

    socket.on('newMessage', handleNewMessage);
    socket.on('newChannel', handleNewChannel);
    socket.on('renameChannel', handleRenameChannel);
    socket.on('removeChannel', handleRemoveChannel);
    socket.on('disconnect', handleDisconnect);
    socket.on('connect_error', handleConnectError);
    socket.on('connect', handleConnect);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    return () => {
      socket.off('newMessage', handleNewMessage);
      socket.off('newChannel', handleNewChannel);
      socket.off('renameChannel', handleRenameChannel);
      socket.off('removeChannel', handleRemoveChannel);
      socket.off('disconnect', handleDisconnect);
      socket.off('connect_error', handleConnectError);
      socket.off('connect', handleConnect);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, [socket, queryClient]);

  return isConnected;
};

export default useChatSocket;
