import React, { useState, useEffect } from 'react';
import { CATEGORIES } from '../../utils/constants';

const FilterSidebar = ({ onFilterChange }) => {
  const [category, setCategory] = useState('');

  useEffect(() => {
    onFilterChange({ category });
  }, [category, onFilterChange]);

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="font-bold text-lg mb-4 border-b pb-2">Filters</h3>
      
      <div className="mb-6">
        <h4 className="font-medium mb-2 text-gray-700">Categories</h4>
        <ul className="space-y-2">
          <li>
            <button 
              onClick={() => setCategory('')} 
              className={`text-sm ${category === '' ? 'text-primary font-bold' : 'text-gray-600 hover:text-primary'}`}
            >
              All
            </button>
          </li>
          {CATEGORIES.map((c) => (
            <li key={c}>
              <button 
                onClick={() => setCategory(c)}
                className={`text-sm ${category === c ? 'text-primary font-bold' : 'text-gray-600 hover:text-primary'}`}
              >
                {c}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FilterSidebar;