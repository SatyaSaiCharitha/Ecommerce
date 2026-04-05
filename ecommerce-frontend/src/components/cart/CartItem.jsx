import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart, removeFromCart } from '../../store/slices/cartSlice';
import { formatPrice } from '../../utils/formatPrice';
import toast from 'react-hot-toast';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const handleQtyChange = (e) => {
    dispatch(addToCart({ ...item, qty: Number(e.target.value) }));
  };

  const handleRemove = () => {
    dispatch(removeFromCart(item._id));
    toast.success(`${item.title} removed from cart`);
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-between border-b py-4 gap-4">
      <div className="flex items-center w-full md:w-2/5 gap-4">
        <img 
          src={item.image || 'https://via.placeholder.com/150'} 
          alt={item.title} 
          className="w-20 h-20 object-cover rounded-md"
        />
        <Link to={`/product/${item._id}`} className="font-semibold text-gray-800 hover:text-primary truncate">
          {item.title}
        </Link>
      </div>

      <div className="w-full md:w-1/5 text-lg font-medium text-gray-900 text-center md:text-left">
        {formatPrice(item.price)}
      </div>

      <div className="w-full md:w-1/5 flex justify-center md:justify-start">
        <select 
          value={item.qty} 
          onChange={handleQtyChange}
          className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {[...Array(item.stock).keys()].map((x) => (
            <option key={x + 1} value={x + 1}>
              {x + 1}
            </option>
          ))}
        </select>
      </div>

      <div className="w-full md:w-1/5 flex justify-end">
        <button 
          onClick={handleRemove}
          className="text-red-500 hover:text-red-700 bg-red-50 p-2 rounded-full transition-colors"
          aria-label="Remove item"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default CartItem;