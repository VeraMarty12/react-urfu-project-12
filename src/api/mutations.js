import { useMutation, useQueryClient } from '@tanstack/react-query';
import request from './request.js';
import { useAuthStore } from '../store/authStore.js';
import { showSuccessNotification } from '../utils/notifications.js';

export const useSendMessage = () => {
  const token = useAuthStore((state) => state.token);
  const username = useAuthStore((state) => state.username);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ body, channelId }) => request('POST', '/messages', {
      token,
      body: { body, channelId, username },
    }),
    // Оптимистичное обновление: сообщение показывается сразу, не дожидаясь
    // ответа сервера, — так интерфейс не подвисает на медленной сети.
    onMutate: async ({ body, channelId }) => {
      await queryClient.cancelQueries({ queryKey: ['messages'] });
      const previousMessages = queryClient.getQueryData(['messages']);
      const optimisticId = `pending-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const optimisticMessage = {
        id: optimisticId,
        body,
        channelId,
        username,
        pending: true,
      };

      queryClient.setQueryData(['messages'], (old = []) => [...old, optimisticMessage]);

      return { previousMessages, optimisticId };
    },
    onError: (_error, _variables, context) => {
      if (context?.previousMessages !== undefined) {
        queryClient.setQueryData(['messages'], context.previousMessages);
      }
    },
    onSuccess: (message, _variables, context) => {
      queryClient.setQueryData(['messages'], (old = []) => {
        const withoutOptimistic = old.filter((item) => item.id !== context?.optimisticId);
        if (withoutOptimistic.some((item) => item.id === message.id)) {
          return withoutOptimistic;
        }
        return [...withoutOptimistic, message];
      });
    },
  });
};

// Каналы. События сокета newChannel / renameChannel / removeChannel
// приходят всем, включая автора запроса, поэтому везде проверяем
// дубликаты по id — так кеш не разъедется с сервером.
export const useAddChannel = () => {
  const token = useAuthStore((state) => state.token);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ name }) => request('POST', '/channels', { token, body: { name } }),
    onSuccess: (channel) => {
      queryClient.setQueryData(['channels'], (old = []) => (
        old.some((item) => item.id === channel.id) ? old : [...old, channel]
      ));
      showSuccessNotification('notifications.channelCreated');
    },
  });
};

export const useRenameChannel = () => {
  const token = useAuthStore((state) => state.token);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, name }) => request('PATCH', `/channels/${id}`, { token, body: { name } }),
    onSuccess: (channel) => {
      queryClient.setQueryData(['channels'], (old = []) => (
        old.map((item) => (item.id === channel.id ? { ...item, ...channel } : item))
      ));
      showSuccessNotification('notifications.channelRenamed');
    },
  });
};

export const useRemoveChannel = () => {
  const token = useAuthStore((state) => state.token);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id }) => request('DELETE', `/channels/${id}`, { token }),
    onSuccess: (_data, { id }) => {
      queryClient.setQueryData(['channels'], (old = []) => (
        old.filter((item) => item.id !== id)
      ));
      // Вместе с каналом сервер удаляет и его сообщения.
      queryClient.setQueryData(['messages'], (old = []) => (
        old.filter((message) => message.channelId !== id)
      ));
      showSuccessNotification('notifications.channelRemoved');
    },
  });
};
