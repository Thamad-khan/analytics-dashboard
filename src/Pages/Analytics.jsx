import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { month: "Jan", users: 400 },
  { month: "Feb", users: 600 },
  { month: "Mar", users: 800 },
  { month: "Apr", users: 700 },
  { month: "May", users: 900 },
  { month: "Jun", users: 1200 }
];

function Analytics() {
  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">Analytics Overview</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">

        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <h2 className="text-gray-500">Total Users</h2>
          <p className="text-xl font-bold">5,430</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <h2 className="text-gray-500">Page Views</h2>
          <p className="text-xl font-bold">12,340</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <h2 className="text-gray-500">Conversions</h2>
          <p className="text-xl font-bold">320</p>
        </div>

      </div>

      {/* Chart Section */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">

        <h2 className="text-lg font-semibold mb-4">
          Monthly User Growth
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default Analytics;