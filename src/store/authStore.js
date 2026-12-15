import { createContext, useContext } from 'react';
import { create, useStore } from 'zustand';
import { persist } from 'zustand/middleware';

// Хранилище создаётся при каждом запуске приложения (внутри init) и передаётся
// компонентам через контекст: так состояние одного запуска не переживает
// следующий — ни в памяти модуля, ни в тестах.
export const AuthStoreContext = createContext(null);

export const createAuthStore = () => create(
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

export const useAuthStore = (selector) => {
  const store = useContext(AuthStoreContext);
  return useStore(store, selector);
};
