import api from './api';

// Auth services
export const authService = {
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

// Recipe services
export const recipeService = {
  getAllRecipes: async (params = {}) => {
    const response = await api.get('/recipes', { params });
    return response.data;
  },

  getRecipeById: async (id) => {
    const response = await api.get(`/recipes/${id}`);
    return response.data;
  },

  createRecipe: async (recipeData) => {
    const response = await api.post('/recipes', recipeData);
    return response.data;
  },

  updateRecipe: async (id, recipeData) => {
    const response = await api.put(`/recipes/${id}`, recipeData);
    return response.data;
  },

  deleteRecipe: async (id) => {
    const response = await api.delete(`/recipes/${id}`);
    return response.data;
  },

  rateRecipe: async (id, rating) => {
    const response = await api.post(`/recipes/${id}/rate`, { rating });
    return response.data;
  },

  addComment: async (id, text) => {
    const response = await api.post(`/recipes/${id}/comment`, { text });
    return response.data;
  },

  getUserRecipes: async () => {
    const response = await api.get('/recipes/user/my-recipes');
    return response.data;
  },
};

// User services
export const userService = {
  getUserProfile: async (id) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await api.put('/users/profile', profileData);
    return response.data;
  },

  addToFavorites: async (recipeId) => {
    const response = await api.post(`/users/favorites/${recipeId}`);
    return response.data;
  },

  removeFromFavorites: async (recipeId) => {
    const response = await api.delete(`/users/favorites/${recipeId}`);
    return response.data;
  },

  followUser: async (userId) => {
    const response = await api.post(`/users/follow/${userId}`);
    return response.data;
  },

  unfollowUser: async (userId) => {
    const response = await api.post(`/users/unfollow/${userId}`);
    return response.data;
  },
};