import { createContext, useContext } from 'react';
import { create, useStore } from 'zustand';

// Состояние интерфейса: серверными данными (каналы, сообщения) управляет
// TanStack Query, а здесь живёт только то, что выбрал пользователь.
export const UiStoreContext = createContext(null);

export const createUiStore = () => create((set) => ({
  currentChannelId: null,
  setCurrentChannelId: (currentChannelId) => set({ currentChannelId }),
}));

export const useUiStore = (selector) => {
  const store = useContext(UiStoreContext);
  return useStore(store, selector);
};
