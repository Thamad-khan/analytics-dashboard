import React from "react";
import { Search, Bell, Moon, Sun, User } from "lucide-react";

const Navbar = ({ darkMode, toggleDarkMode, user, onLogout }) => {

  const name = user?.name || "Admin User";
  const email = user?.email || "admin@example.com";

  return (
    <div
      className={`${
        darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
      } border-b px-4 sm:px-6 py-4`}
    >
      <div className="flex items-center justify-between flex-wrap gap-4">

        {/* Title */}
        <h2
          className={`text-lg sm:text-2xl font-bold ${
            darkMode ? "text-white" : "text-gray-800"
          }`}
        >
          Dashboard Overview
        </h2>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />

          <input
            type="text"
            placeholder="Search..."
            className={`pl-9 pr-4 py-2 rounded-lg border w-full ${
              darkMode
                ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                : "bg-gray-50 border-gray-300 text-gray-900"
            } focus:outline-none focus:ring-2 focus:ring-blue-500`}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-3">

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className={`p-2 rounded-lg ${
              darkMode
                ? "hover:bg-gray-700 text-gray-400"
                : "hover:bg-gray-100 text-gray-600"
            }`}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Notifications */}
          <button
            className={`relative p-2 rounded-lg ${
              darkMode
                ? "hover:bg-gray-700 text-gray-400"
                : "hover:bg-gray-100 text-gray-600"
            }`}
          >
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Profile Section */}
          <div className="flex items-center space-x-3">

            {/* Avatar */}
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
              <User size={18} className="text-white" />
            </div>

            {/* User Info */}
            <div className="hidden md:block text-left">
              <p
                className={`text-sm font-medium ${
                  darkMode ? "text-white" : "text-gray-800"
                }`}
              >
                {name}
              </p>

              <p
                className={`text-xs ${
                  darkMode ? "text-gray-400" : "text-gray-500"
                }`}
              >
                {email}
              </p>
            </div>

            {/* Logout */}
            <button
              onClick={onLogout}
              className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1 rounded-md transition"
            >
              Logout
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Navbar;