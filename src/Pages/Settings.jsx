import React from "react";

function Settings() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Settings</h1>

      <p className="text-gray-600 dark:text-gray-300">
        Manage your application settings here.
      </p>

      <div className="mt-6 space-y-4">
        <div className="p-4 bg-white dark:bg-gray-800 rounded shadow">
          Profile Settings
        </div>

        <div className="p-4 bg-white dark:bg-gray-800 rounded shadow">
          Notification Preferences
        </div>

        <div className="p-4 bg-white dark:bg-gray-800 rounded shadow">
          Security Settings
        </div>
      </div>
    </div>
  );
}

export default Settings;