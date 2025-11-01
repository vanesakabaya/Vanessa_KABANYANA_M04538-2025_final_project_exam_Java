import React from "react";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-white shadow-md px-6 py-3">
      {/* Left side: Title */}
      <div className="text-xl font-semibold text-blue-800">
        Smart Parking Admin
      </div>

      {/* Middle: Search bar (optional) */}
      <div className="hidden md:block flex-grow mx-6">
        <input
          type="text"
          placeholder="Search..."
          className="w-full max-w-sm border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Right side: Profile section */}
      <div className="flex items-center space-x-4">
        <button className="relative text-gray-600 hover:text-blue-700">
          <span className="material-icons">notifications</span>
          <span className="absolute top-0 right-0 block h-2 w-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-2">
          <img
            src="https://i.pravatar.cc/40"
            alt="Admin"
            className="w-8 h-8 rounded-full"
          />
          <div className="hidden md:block">
            <p className="text-sm font-medium text-gray-700">Admin</p>
          </div>
        </div>
      </div>
    </nav>
  );
}
