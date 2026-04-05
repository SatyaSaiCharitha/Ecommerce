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

// --- NEW ADMIN FUNCTIONS ---

export const createProduct = async () => {
  const response = await apiClient.post('/api/products');
  return response.data;
};

export const updateProduct = async (id, productData) => {
  const response = await apiClient.put(`/api/products/${id}`, productData);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await apiClient.delete(`/api/products/${id}`);
  return response.data;
};

export const uploadProductImage = async (formData) => {
  const response = await apiClient.post('/api/products/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};