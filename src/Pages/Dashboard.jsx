import React from "react";
import KPIcards from "../components/KPICards";
import Charts from "../components/Charts";
import DataTable from "../components/DataTable";
import { kpiData } from "../Data/mockData";

const Dashboard = ({ darkMode }) => {

  const kpiCards = [
    { title: "Total Revenue", value: kpiData.revenue.value, growth: kpiData.revenue.growth, icon: "revenue" },
    { title: "Total Users", value: kpiData.users.value, growth: kpiData.users.growth, icon: "users" },
    { title: "Total Sales", value: kpiData.sales.value, growth: kpiData.sales.growth, icon: "sales" },
    { title: "Conversion Rate", value: kpiData.conversion.value, growth: kpiData.conversion.growth, icon: "conversion" }
  ];

  return (
    <div className={`min-h-screen p-4 sm:p-6 ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
        <h1 className="text-2xl font-bold">Dashboard Overview</h1>
        

        <input
          type="text"
          placeholder="Search..."
          className="w-full sm:w-64 px-3 py-2 border rounded-lg"
        />
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((card, index) => (
          <KPIcards
            key={index}
            title={card.title}
            value={card.value}
            growth={card.growth}
            icon={card.icon}
            darkMode={darkMode}
          />
        ))}
      </div>

      {/* Charts */}
      <div className="mt-6">
        <Charts darkMode={darkMode} />
      </div>

      {/* Table */}
      <div className="mt-6 overflow-x-auto">
        <DataTable darkMode={darkMode} />
      </div>

    </div>
  );
};

export default Dashboard;