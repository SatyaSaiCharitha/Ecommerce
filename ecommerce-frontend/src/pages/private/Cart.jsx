import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import CartItem from '../../components/cart/CartItem';
import CheckoutSummary from '../../components/cart/CheckoutSummary';

const Cart = () => {
  const { cartItems } = useCart();

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="w-full lg:w-2/3">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Shopping Cart</h1>
        {cartItems.length === 0 ? (
          <div className="bg-blue-50 text-blue-800 p-6 rounded-lg">
            Your cart is empty. <Link to="/" className="font-bold underline ml-2">Go Shopping</Link>
          </div>
        ) : (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            {cartItems.map((item) => (
              <CartItem key={item._id} item={item} />
            ))}
          </div>
        )}
      </div>
      <div className="w-full lg:w-1/3 mt-14 lg:mt-0">
        <CheckoutSummary buttonText="Proceed to Checkout" nextRoute="/checkout" />
      </div>
    </div>
  );
};

export default Cart;