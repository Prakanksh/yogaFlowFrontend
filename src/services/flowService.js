import api from './api';

export const flowService = {
  // Generate Practice Flow
  generatePractice: async (data) => {
    const response = await api.post('/flows/generate/practice', data);
    return response.data;
  },

  // Generate Heal Flow
  generateHeal: async (data) => {
    const response = await api.post('/flows/generate/heal', data);
    return response.data;
  },

  // Save Generated Flow
  saveFlow: async (data) => {
    const response = await api.post('/flows/generate/save', data);
    return response.data;
  },

  // Get Flows
  getFlows: async (params = {}) => {
    const response = await api.get('/flows', { params });
    return response.data;
  },

  // Get Flow by ID
  getFlowById: async (id) => {
    const response = await api.get(`/flows/${id}`);
    return response.data;
  },
};
