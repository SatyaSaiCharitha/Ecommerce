import apiClient from './apiClient';

export const login = async (data) => {
  const response = await apiClient.post('/api/auth/login', data);
  return response.data;
};

export const register = async (data) => {
  const response = await apiClient.post('/api/auth/register', data);
  return response.data;
};

export const logoutApi = async () => {
  const response = await apiClient.post('/api/auth/logout');
  return response.data;
};