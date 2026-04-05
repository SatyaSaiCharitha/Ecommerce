import React from 'react';

const RatingStars = ({ value, text }) => {
  return (
    <div className="flex items-center space-x-1">
      <div className="flex text-yellow-400">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star}>
            {value >= star ? '★' : value >= star - 0.5 ? '⯨' : '☆'}
          </span>
        ))}
      </div>
      {text && <span className="text-sm text-gray-500 ml-2">{text}</span>}
    </div>
  );
};

export default RatingStars;