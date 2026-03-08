import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart, Target } from 'lucide-react';

const KPICard = ({ title, value, growth, icon, darkMode }) => {
  const isPositive = growth >= 0;
  
  const getIcon = () => {
    switch(icon) {
      case 'revenue': return <DollarSign className="text-blue-500" size={24} />;
      case 'users': return <Users className="text-green-500" size={24} />;
      case 'sales': return <ShoppingCart className="text-purple-500" size={24} />;
      case 'conversion': return <Target className="text-orange-500" size={24} />;
      default: return <DollarSign className="text-blue-500" size={24} />;
    }
  };

  const formatValue = () => {
    if (icon === 'revenue') return `$${value.toLocaleString()}`;
    if (icon === 'conversion') return `${value}%`;
    return value.toLocaleString();
  };

  return (
    <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} 
      rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
          {getIcon()}
        </div>
        <div className={`flex items-center space-x-1 text-sm font-medium ${
          isPositive ? 'text-green-500' : 'text-red-500'
        }`}>
          {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span>{Math.abs(growth)}%</span>
        </div>
      </div>
      
      <div>
        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-1`}>
          {title}
        </p>
        <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          {formatValue()}
        </p>
      </div>
    </div>
  );
};

export default KPICard;
