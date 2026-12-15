import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Данные авторизации живут в отдельном хранилище и переживают перезагрузку
// страницы: persist сохраняет токен в localStorage.
const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      username: null,
      setAuth: (token, username) => set({ token, username }),
      logout: () => set({ token: null, username: null }),
    }),
    {
      name: 'auth',
      partialize: (state) => ({ token: state.token, username: state.username }),
    },
  ),
);

export default useAuthStore;
