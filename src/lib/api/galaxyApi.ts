import apiClient from "./authApi";

export const galaxyApi = {
  // Get user's galaxy data
  getGalaxy: async (userId: string) => {
    return apiClient.get(`/users/${userId}/galaxy`);
  },

  // Get all constellations for user
  getUserConstellations: async (userId: string) => {
    return apiClient.get(`/users/${userId}/constellations`);
  },

  // Get constellation details
  getConstellation: async (constellationId: string) => {
    return apiClient.get(`/constellations/${constellationId}`);
  },

  // Generate new star from deed
  generateStar: async (userId: string, deedData: any) => {
    return apiClient.post(`/users/${userId}/stars/generate`, deedData);
  },

  // Get galaxy visualization data
  getGalaxyVisualization: async (userId: string) => {
    return apiClient.get(`/users/${userId}/galaxy/visualization`);
  },

  // Update galaxy view
  updateGalaxyView: async (userId: string, viewData: any) => {
    return apiClient.patch(`/users/${userId}/galaxy/view`, viewData);
  },
};
