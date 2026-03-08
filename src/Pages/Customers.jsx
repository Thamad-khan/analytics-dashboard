import React from "react";

function Customers() {

  const customers = [
    { id: 1, name: "John Doe", email: "john@example.com", status: "Active" },
    { id: 2, name: "Sarah Smith", email: "sarah@example.com", status: "Active" },
    { id: 3, name: "Michael Brown", email: "michael@example.com", status: "Inactive" },
    { id: 4, name: "Emma Wilson", email: "emma@example.com", status: "Active" },
    { id: 5, name: "David Lee", email: "david@example.com", status: "Active" },
    { id: 6, name: "Sophia Taylor", email: "sophia@example.com", status: "Inactive" },
    { id: 7, name: "James Anderson", email: "james@example.com", status: "Active" },
    { id: 8, name: "Olivia Martinez", email: "olivia@example.com", status: "Active" },
    { id: 9, name: "Daniel Thomas", email: "daniel@example.com", status: "Inactive" },
    { id: 10, name: "Ava White", email: "ava@example.com", status: "Active" }
  ];

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">
        Customers ({customers.length})
      </h1>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">

        <table className="w-full text-left">

          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>

          <tbody>

            {customers.map((customer) => (
              <tr
                key={customer.id}
                className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <td className="p-3">{customer.id}</td>
                <td className="p-3">{customer.name}</td>
                <td className="p-3">{customer.email}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      customer.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {customer.status}
                  </span>
                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Customers;