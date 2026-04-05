import apiClient from './apiClient';

export const createOrder = async (orderData) => {
  const response = await apiClient.post('/api/orders', orderData);
  return response.data;
};

export const getOrderDetails = async (id) => {
  const response = await apiClient.get(`/api/orders/${id}`);
  return response.data;
};

export const payOrder = async (orderId, paymentResult) => {
  const response = await apiClient.put(`/api/orders/${orderId}/pay`, paymentResult);
  return response.data;
};

export const getMyOrders = async () => {
  const response = await apiClient.get('/api/orders/myorders');
  return response.data;
};