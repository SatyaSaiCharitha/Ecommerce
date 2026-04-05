import React from 'react';

const MetricCard = ({ title, value, icon: Icon, colorClass }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex items-center space-x-4 hover:shadow-lg transition-shadow">
      <div className={`p-4 rounded-full text-white ${colorClass}`}>
        <Icon className="w-8 h-8" />
      </div>
      <div>
        <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wider">{title}</h3>
        <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
      </div>
    </div>
  );
};

export default MetricCard;