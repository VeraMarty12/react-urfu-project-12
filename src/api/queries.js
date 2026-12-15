import { useQuery } from '@tanstack/react-query';
import request from './request.js';
import { useAuthStore } from '../store/authStore.js';

export const useChannelsQuery = () => {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ['channels'],
    queryFn: () => request('GET', '/channels', { token }),
    enabled: Boolean(token),
  });
};

export const useMessagesQuery = () => {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ['messages'],
    queryFn: () => request('GET', '/messages', { token }),
    enabled: Boolean(token),
  });
};
