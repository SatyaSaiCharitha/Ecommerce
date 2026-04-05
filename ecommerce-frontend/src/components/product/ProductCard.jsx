import React from 'react';
import { Link } from 'react-router-dom';
import RatingStars from './RatingStars';
import { formatPrice } from '../../utils/formatPrice';

const ProductCard = ({ product }) => {
  const imageUrl = product.images?.[0]?.url || 'https://via.placeholder.com/300';

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <Link to={`/product/${product._id}`}>
        <img 
          src={imageUrl} 
          alt={product.title} 
          className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
        />
      </Link>
      <div className="p-4">
        <Link to={`/product/${product._id}`}>
          <h3 className="text-lg font-semibold text-gray-800 truncate hover:text-primary">
            {product.title}
          </h3>
        </Link>
        <div className="my-2">
          <RatingStars value={product.ratings} text={`${product.numOfReviews} reviews`} />
        </div>
        <div className="flex justify-between items-center mt-4">
          <span className="text-xl font-bold text-gray-900">{formatPrice(product.price)}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;