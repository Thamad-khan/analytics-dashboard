import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./Pages/Dashboard";
import Analytics from "./Pages/Analytics";
import Reports from "./Pages/Reports";
import Customers from "./Pages/Customers";
import Settings from "./Pages/Settings";
import Login from "./Pages/Login";

function App() {

  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem("darkMode");
    return savedMode ? JSON.parse(savedMode) : false;
  });

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const user = {
    name: localStorage.getItem("userEmail")?.split("@")[0] || "User",
    email: localStorage.getItem("userEmail") || "user@example.com",
  };

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));

    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    setIsLoggedIn(false);
  };

  // 🔒 Protect dashboard
  if (!isLoggedIn) {
    return <Login setIsLoggedIn={setIsLoggedIn} />;
  }

  return (
    <BrowserRouter>

      <div className={`flex h-screen ${darkMode ? "dark" : ""}`}>

        {/* Sidebar */}
        <Sidebar darkMode={darkMode} />

        {/* Main Content */}
        <div className="flex-1 flex flex-col">

          {/* Navbar */}
          <Navbar
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
            user={user}
            onLogout={handleLogout}
          />

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto p-4 sm:p-6">

            <Routes>
              <Route path="/" element={<Dashboard darkMode={darkMode} />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>

          </main>

        </div>

      </div>

    </BrowserRouter>
  );
}

export default App;