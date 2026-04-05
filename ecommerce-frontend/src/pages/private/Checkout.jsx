// ecommerce-frontend/src/pages/private/Checkout.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useCart } from '../../hooks/useCart';
import { saveShippingAddress, clearCartItems } from '../../store/slices/cartSlice';
import { createOrder } from '../../services/orderApi';
import CheckoutSummary from '../../components/cart/CheckoutSummary';
import toast from 'react-hot-toast';

const Checkout = () => {
  // Destructure prices from useCart hook to send to the backend
  const { 
    shippingAddress, 
    cartItems, 
    paymentMethod, 
    itemsPrice, 
    shippingPrice, 
    taxPrice, 
    totalPrice 
  } = useCart();
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [address, setAddress] = useState(shippingAddress.address || '');
  const [city, setCity] = useState(shippingAddress.city || '');
  const [postalCode, setPostalCode] = useState(shippingAddress.postalCode || '');
  const [country, setCountry] = useState(shippingAddress.country || '');
  const [loading, setLoading] = useState(false);

  const placeOrderHandler = async () => {
    if (!address || !city || !postalCode || !country) {
      toast.error('Please fill in all shipping fields');
      return;
    }
    
    dispatch(saveShippingAddress({ address, city, postalCode, country }));

    try {
      setLoading(true);

      // Prepare order data with correct field mappings
      const orderData = await createOrder({
        orderItems: cartItems.map(item => ({
          title: item.title,
          qty: item.qty,
          // FIX: Access the first image's URL from the images array
          image: item.images?.[0]?.url || '/images/placeholder.jpg', 
          price: item.price,
          product: item._id,
        })),
        shippingAddress: { address, city, postalCode, country },
        paymentMethod: paymentMethod || 'Stripe',
        // FIX: Ensure prices calculated in useCart are sent to backend
        itemsPrice,
        shippingPrice,
        taxPrice,
        totalPrice,
      });
      
      dispatch(clearCartItems());
      toast.success('Order Placed!');
      navigate(`/order/${orderData._id}`); 
    } catch (err) {
      // Show the specific error message from the backend if available
      const errMsg = err.response?.data?.message || 'Failed to create order';
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="w-full lg:w-2/3 bg-white p-8 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Shipping Details</h2>
        <div className="space-y-4">
          <input type="text" placeholder="Street Address" value={address} onChange={(e) => setAddress(e.target.value)} className="w-full border p-3 rounded-md" />
          <input type="text" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} className="w-full border p-3 rounded-md" />
          <div className="flex gap-4">
            <input type="text" placeholder="Postal Code" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} className="w-1/2 border p-3 rounded-md" />
            <input type="text" placeholder="Country" value={country} onChange={(e) => setCountry(e.target.value)} className="w-1/2 border p-3 rounded-md" />
          </div>
        </div>
      </div>
      <div className="w-full lg:w-1/3">
        <div onClick={placeOrderHandler} className={loading ? 'opacity-50 pointer-events-none' : ''}>
          <CheckoutSummary buttonText="Place Order" nextRoute="#" disabled={loading} />
        </div>
      </div>
    </div>
  );
};

export default Checkout;