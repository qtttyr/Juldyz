import { create } from "zustand";

export interface UIState {
  sidebarOpen: boolean;
  showDeedModal: boolean;
  showProfileModal: boolean;
  notifications: string[];
  selectedDeedId: string | null;

  // Actions
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleDeedModal: () => void;
  setShowDeedModal: (show: boolean) => void;
  toggleProfileModal: () => void;
  setShowProfileModal: (show: boolean) => void;
  addNotification: (message: string) => void;
  removeNotification: (index: number) => void;
  setSelectedDeedId: (id: string | null) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: false,
  showDeedModal: false,
  showProfileModal: false,
  notifications: [],
  selectedDeedId: null,

  toggleSidebar: () =>
    set((state) => ({
      sidebarOpen: !state.sidebarOpen,
    })),

  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  toggleDeedModal: () =>
    set((state) => ({
      showDeedModal: !state.showDeedModal,
    })),

  setShowDeedModal: (show) => set({ showDeedModal: show }),

  toggleProfileModal: () =>
    set((state) => ({
      showProfileModal: !state.showProfileModal,
    })),

  setShowProfileModal: (show) => set({ showProfileModal: show }),

  addNotification: (message) =>
    set((state) => ({
      notifications: [...state.notifications, message],
    })),

  removeNotification: (index) =>
    set((state) => ({
      notifications: state.notifications.filter((_, i) => i !== index),
    })),

  setSelectedDeedId: (id) => set({ selectedDeedId: id }),
}));
