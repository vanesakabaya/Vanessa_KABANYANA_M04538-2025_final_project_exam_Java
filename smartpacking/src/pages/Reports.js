import React from "react";

const Reports = () => {
  const data = [
    { name: "Total Parking Lots", value: 15 },
    { name: "Total Vehicles", value: 230 },
    { name: "Active Bookings", value: 82 },
    { name: "Revenue (Today)", value: "$1,240" },
  ];

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Reports Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.map((item, index) => (
          <div key={index} className="bg-white shadow rounded-lg p-6">
            <h3 className="text-gray-600 text-sm">{item.name}</h3>
            <p className="text-2xl font-semibold text-blue-600 mt-2">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white p-6 shadow rounded-lg">
        <h3 className="text-lg font-semibold mb-2">Recent Activities</h3>
        <ul className="text-gray-600 space-y-2">
          <li>✔ Booking confirmed for Vehicle #A123</li>
          <li>✔ Payment of $10 processed successfully</li>
          <li>⚠ Parking Lot 3 reached full capacity</li>
          <li>ℹ Report generated on 2025-10-31</li>
        </ul>
      </div>
    </div>
  );
};

export default Reports;
