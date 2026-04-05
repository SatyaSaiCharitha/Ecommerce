import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/formatPrice';

const CheckoutSummary = ({ buttonText = "Proceed to Checkout", nextRoute = "/login?redirect=/shipping", disabled = false }) => {
  const { cartItems, itemsPrice, shippingPrice, taxPrice, totalPrice } = useCart();
  const navigate = useNavigate();

  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
      <h2 className="text-xl font-bold text-gray-800 border-b pb-4 mb-4">Order Summary</h2>
      
      <div className="space-y-3 text-gray-600 mb-6">
        <div className="flex justify-between">
          <span>Items ({totalItems}):</span>
          <span className="font-medium">{formatPrice(itemsPrice)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping:</span>
          <span className="font-medium">{formatPrice(shippingPrice)}</span>
        </div>
        <div className="flex justify-between">
          <span>Tax:</span>
          <span className="font-medium">{formatPrice(taxPrice)}</span>
        </div>
        <div className="flex justify-between border-t pt-3 mt-3">
          <span className="text-lg font-bold text-gray-900">Total:</span>
          <span className="text-lg font-bold text-gray-900">{formatPrice(totalPrice)}</span>
        </div>
      </div>

      <button 
        onClick={() => navigate(nextRoute)}
        disabled={cartItems.length === 0 || disabled}
        className={`w-full py-3 rounded-md font-semibold text-white transition-colors ${
          cartItems.length === 0 || disabled 
            ? 'bg-gray-400 cursor-not-allowed' 
            : 'bg-primary hover:bg-blue-700 shadow-lg hover:shadow-xl'
        }`}
      >
        {buttonText}
      </button>
    </div>
  );
};

export default CheckoutSummary;