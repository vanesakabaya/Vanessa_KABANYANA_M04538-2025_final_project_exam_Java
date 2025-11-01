import React from "react";
import { Link, Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-800 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-blue-700">
          Smart Parking Admin
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link to="/admin/home" className="block hover:bg-blue-700 p-2 rounded">
            Dashboard
          </Link>
          <Link to="/admin/parking-lots" className="block hover:bg-blue-700 p-2 rounded">
            Parking Lots
          </Link>
          <Link to="/admin/reports" className="block hover:bg-blue-700 p-2 rounded">
            Reports
          </Link>
          <Link to="/admin/vehiclelist" className="block hover:bg-blue-700 p-2 rounded">
            Vehicles
          </Link>
        </nav>
        <div className="p-4 border-t border-blue-700 text-sm text-center">
          © 2025 SmartParking
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 overflow-y-auto">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">Admin Dashboard</h1>
          <button
            onClick={() => {
              localStorage.clear();
              window.location.href = "/login";
            }}
            className="bg-red-600 text-white px-3 py-1 rounded"
          >
            Logout
          </button>
        </header>

        {/* Nested pages render here */}
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
