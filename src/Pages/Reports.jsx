import React, { useState } from "react";

function Reports() {

  const [selectedReport, setSelectedReport] = useState(null);

  const reports = [
    { id: 1, title: "Monthly Sales Report" },
    { id: 2, title: "User Activity Report" },
    { id: 3, title: "Revenue Summary" }
  ];

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">Reports</h1>

      {/* Report List */}
      <div className="space-y-3 mb-6">

        {reports.map((report) => (
          <div
            key={report.id}
            onClick={() => setSelectedReport(report.title)}
            className="p-4 bg-white dark:bg-gray-800 rounded shadow cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            {report.title}
          </div>
        ))}

      </div>

      {/* Report Content */}

      {selectedReport && (
        <div className="p-6 bg-white dark:bg-gray-800 rounded shadow">

          <h2 className="text-xl font-semibold mb-4">{selectedReport}</h2>

          {selectedReport === "Monthly Sales Report" && (
            <div>
              <p>Total Sales: <strong>$12,400</strong></p>
              <p>Products Sold: <strong>320</strong></p>
              <p>Top Product: <strong>Smart Watch</strong></p>
            </div>
          )}

          {selectedReport === "User Activity Report" && (
            <div>
              <p>Active Users Today: <strong>230</strong></p>
              <p>New Signups: <strong>45</strong></p>
              <p>Most Active Time: <strong>7 PM</strong></p>
            </div>
          )}

          {selectedReport === "Revenue Summary" && (
            <div>
              <p>Total Revenue: <strong>$45,000</strong></p>
              <p>Expenses: <strong>$18,000</strong></p>
              <p>Net Profit: <strong>$27,000</strong></p>
            </div>
          )}

        </div>
      )}

    </div>
  );
}

export default Reports;