import React from 'react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

import { salesData, revenueData, userDistribution } from '../Data/mockData';

const Charts = ({ darkMode }) => {

  const chartTextColor = darkMode ? '#9CA3AF' : '#374151';
  const gridColor = darkMode ? '#374151' : '#E5E7EB';

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-3 rounded-lg shadow-lg border ${
          darkMode ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            {label}
          </p>

          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">

      {/* Sales Trend */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} 
      rounded-xl shadow-lg p-4 sm:p-6`}>

        <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          Sales Trend
        </h3>

        <div className="w-full h-[250px] sm:h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" stroke={chartTextColor} />
              <YAxis stroke={chartTextColor} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />

              <Line
                type="monotone"
                dataKey="sales"
                stroke="#3B82F6"
                strokeWidth={2}
              />

              <Line
                type="monotone"
                dataKey="users"
                stroke="#10B981"
                strokeWidth={2}
              />

            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Revenue Chart */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} 
      rounded-xl shadow-lg p-4 sm:p-6`}>

        <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          Revenue Comparison
        </h3>

        <div className="w-full h-[250px] sm:h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" stroke={chartTextColor} />
              <YAxis stroke={chartTextColor} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />

              <Bar dataKey="current" fill="#3B82F6" radius={[8,8,0,0]} />
              <Bar dataKey="previous" fill="#93C5FD" radius={[8,8,0,0]} />

            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* User Distribution */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} 
      rounded-xl shadow-lg p-4 sm:p-6 lg:col-span-2`}>

        <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          User Distribution by Device
        </h3>

        <div className="w-full h-[260px] sm:h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>

              <Pie
                data={userDistribution}
                cx="50%"
                cy="50%"
                outerRadius={90}
                dataKey="value"
                labelLine={false}
                label={(entry) => `${entry.name}: ${entry.value}%`}
              >
                {userDistribution.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>

              <Tooltip content={<CustomTooltip />} />
              <Legend />

            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

    </div>
  );
};

export default Charts;