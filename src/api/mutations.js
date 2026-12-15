import { useMutation, useQueryClient } from '@tanstack/react-query';
import request from './request.js';
import useAuthStore from '../store/authStore.js';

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
