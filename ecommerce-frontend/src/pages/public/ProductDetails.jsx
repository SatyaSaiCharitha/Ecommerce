import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { getProductDetails } from '../../services/productApi';
import { addToCart } from '../../store/slices/cartSlice';
import RatingStars from '../../components/product/RatingStars';
import Loader from '../../components/common/Loader';
import { formatPrice } from '../../utils/formatPrice';
import toast from 'react-hot-toast';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductDetails(id);
        setProduct(data);
      } catch (error) {
        toast.error('Product not found');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, navigate]);

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, qty }));
    toast.success('Added to cart!');
  };

  if (loading) return <Loader />;
  if (!product) return null;

  return (
    <div className="flex flex-col md:flex-row gap-10 bg-white p-6 rounded-lg shadow-sm">
      <div className="w-full md:w-1/2">
        <img 
          src={product.images?.[0]?.url || 'https://via.placeholder.com/500'} 
          alt={product.title} 
          className="w-full rounded-lg object-cover"
        />
      </div>
      <div className="w-full md:w-1/2 space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>
        <RatingStars value={product.ratings} text={`${product.numOfReviews} reviews`} />
        <p className="text-2xl font-bold text-primary">{formatPrice(product.price)}</p>
        <p className="text-gray-600">{product.description}</p>
        
        <div className="border-t border-b py-4 my-4 flex items-center justify-between">
          <span className="font-medium">Status:</span>
          <span className={product.stock > 0 ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>
            {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        {product.stock > 0 && (
          <div className="flex items-center gap-4">
            <select 
              value={qty} 
              onChange={(e) => setQty(Number(e.target.value))}
              className="border p-3 rounded-md focus:ring-2 focus:ring-primary outline-none"
            >
              {[...Array(product.stock).keys()].map((x) => (
                <option key={x + 1} value={x + 1}>{x + 1}</option>
              ))}
            </select>
            <button 
              onClick={handleAddToCart}
              className="bg-primary text-white px-8 py-3 rounded-md hover:bg-blue-700 font-semibold flex-1 transition"
            >
              Add to Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;