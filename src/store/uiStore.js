import { create } from 'zustand';

// Состояние интерфейса: серверными данными (каналы, сообщения) управляет
// TanStack Query, а здесь живёт только то, что выбрал пользователь.
const useUiStore = create((set) => ({
  currentChannelId: null,
  setCurrentChannelId: (currentChannelId) => set({ currentChannelId }),
}));

export default useUiStore;
