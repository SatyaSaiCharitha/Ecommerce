import apiClient from './apiClient';

export const getProducts = async (keyword = '', page = 1, category = '') => {
  let url = `/api/products?page=${page}`;
  if (keyword) url += `&keyword=${keyword}`;
  if (category) url += `&category=${category}`;
  
  const response = await apiClient.get(url);
  return response.data;
};

export const getProductDetails = async (id) => {
  const response = await apiClient.get(`/api/products/${id}`);
  return response.data;
};