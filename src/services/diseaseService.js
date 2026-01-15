import api from './api';

export const diseaseService = {
  // Get all diseases
  getDiseases: async () => {
    const response = await api.get('/diseases');
    return response.data;
  },

  // Add disease
  addDisease: async (name) => {
    const response = await api.post('/diseases', { name });
    return response.data;
  },
};
