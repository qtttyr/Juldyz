import { create } from "zustand";

export interface StarState {
  size: number;
  intensity: number;
  color: string;
  evolution_stage: string;
  total_deeds: number;
}

export interface Deed {
  id: string;
  title: string;
  description?: string;
  category: string;
  impact_score: number;
  createdAt: string;
}

export interface GalaxyState {
  star: StarState | null;
  deeds: Deed[];
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchState: () => Promise<void>;
  addDeed: (title: string, description: string) => Promise<boolean>;
  setError: (error: string | null) => void;
}

// In a real app, this would be in a config/env file
const API_URL = "http://localhost:8000";

export const useGalaxyStore = create<GalaxyState>((set) => ({
  star: null,
  deeds: [],
  isLoading: false,
  error: null,

  fetchState: async () => {
    set({ isLoading: true });
    try {
      const token = localStorage.getItem("token");
      const [starRes, deedsRes] = await Promise.all([
        fetch(`${API_URL}/galaxy/state`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch(`${API_URL}/deeds/`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      if (starRes.ok && deedsRes.ok) {
        const star = await starRes.json();
        const deeds = await deedsRes.json();
        set({ star, deeds, isLoading: false });
      } else {
        throw new Error("Failed to fetch galaxy state");
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to fetch galaxy state";
      set({ error: errorMessage, isLoading: false });
    }
  },

  addDeed: async (title, description) => {
    set({ isLoading: true });
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_URL}/deeds/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, description }),
      });

      if (res.ok) {
        const newDeed = await res.json();
        set((state) => ({
          deeds: [newDeed, ...state.deeds],
          isLoading: false,
        }));
        // Refresh star state after adding deed
        const starRes = await fetch(`${API_URL}/galaxy/state`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (starRes.ok) {
          const star = await starRes.json();
          set({ star });
        }
        return true;
      }
      return false;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An error occurred";
      set({ error: errorMessage, isLoading: false });
      return false;
    }
  },

  setError: (error) => set({ error }),
}));
