import api from './api';

export const bodyPartService = {
  // Get all body parts
  getBodyParts: async () => {
    const response = await api.get('/body-parts');
    return response.data;
  },

  // Add body part
  addBodyPart: async (name) => {
    const response = await api.post('/body-parts', { name });
    return response.data;
  },
};
