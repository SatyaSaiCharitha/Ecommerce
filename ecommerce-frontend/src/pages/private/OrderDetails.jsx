// ecommerce-frontend/src/pages/private/OrderDetails.jsx
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getOrderDetails } from '../../services/orderApi';
import Loader from '../../components/common/Loader';
import { formatPrice } from '../../utils/formatPrice';
import toast from 'react-hot-toast';

const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrderDetails = async () => {
      try {
        const data = await getOrderDetails(id);
        setOrder(data);
      } catch (error) {
        toast.error('Order details could not be loaded');
      } finally {
        setLoading(false);
      }
    };
    fetchOrderDetails();
  }, [id]);

  if (loading) return <Loader />;
  if (!order) return <div className="text-center py-10 text-gray-500">Order not found.</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <h1 className="text-2xl font-bold text-gray-800">Order Details</h1>
      <p className="text-sm text-gray-500">ID: {order._id}</p>
      
      <div className="grid md:grid-cols-2 gap-6">
        {/* Shipping & Payment Status */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-4">Shipping Information</h2>
            <div className="text-gray-600 space-y-1">
              <p><strong>Name:</strong> {order.user?.name}</p>
              <p><strong>Email:</strong> {order.user?.email}</p>
              <p><strong>Address:</strong> {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.postalCode}, {order.shippingAddress.country}</p>
            </div>
            <div className={`mt-4 p-3 rounded-md text-sm font-medium ${order.isDelivered ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'}`}>
              {order.isDelivered ? `Delivered on ${new Date(order.deliveredAt).toLocaleDateString()}` : 'Not yet delivered'}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-4">Payment Status</h2>
            <p className="text-gray-600"><strong>Method:</strong> {order.paymentMethod}</p>
            <div className={`mt-4 p-3 rounded-md text-sm font-medium ${order.isPaid ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
              {order.isPaid ? `Paid on ${new Date(order.paidAt).toLocaleString()}` : 'Awaiting Payment'}
            </div>
          </div>
        </div>

        {/* Order Items & Summary */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-4">Order Items</h2>
            <div className="divide-y divide-gray-100">
              {order.orderItems.map((item, index) => (
                <div key={index} className="py-4 flex items-center gap-4 first:pt-0 last:pb-0">
                  <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded bg-gray-50" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{item.title}</p>
                    <p className="text-sm text-gray-500">{item.qty} x {formatPrice(item.price)}</p>
                  </div>
                  <span className="font-semibold text-gray-900">{formatPrice(item.qty * item.price)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
            <div className="space-y-2 text-gray-600">
              <div className="flex justify-between"><span>Subtotal:</span><span>{formatPrice(order.itemsPrice)}</span></div>
              <div className="flex justify-between"><span>Shipping:</span><span>{formatPrice(order.shippingPrice)}</span></div>
              <div className="flex justify-between"><span>Tax:</span><span>{formatPrice(order.taxPrice)}</span></div>
              <div className="flex justify-between text-xl font-bold text-gray-900 pt-4 border-t border-gray-100">
                <span>Total:</span>
                <span>{formatPrice(order.totalPrice)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;