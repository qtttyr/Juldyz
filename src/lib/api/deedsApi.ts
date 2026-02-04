import apiClient from "./authApi";
import type { Deed } from "@/store/galaxyStore";

export const deedsApi = {
  // Get all deeds for a user
  getUserDeeds: async (userId: string) => {
    return apiClient.get(`/users/${userId}/deeds`);
  },

  // Get single deed
  getDeed: async (deedId: string) => {
    return apiClient.get(`/deeds/${deedId}`);
  },

  // Create new deed
  createDeed: async (deed: Omit<Deed, "id" | "createdAt">) => {
    return apiClient.post("/deeds", deed);
  },

  // Update deed
  updateDeed: async (deedId: string, updates: Partial<Deed>) => {
    return apiClient.patch(`/deeds/${deedId}`, updates);
  },

  // Delete deed
  deleteDeed: async (deedId: string) => {
    return apiClient.delete(`/deeds/${deedId}`);
  },

  // Get deeds by category
  getDeedsByCategory: async (userId: string, category: string) => {
    return apiClient.get(`/users/${userId}/deeds?category=${category}`);
  },

  // Get user statistics
  getUserStats: async (userId: string) => {
    return apiClient.get(`/users/${userId}/stats`);
  },
};
