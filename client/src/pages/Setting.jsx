import { useState } from "react";

export default function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const [profile, setProfile] = useState(null);

  const handleThemeToggle = () => {
    setDarkMode(!darkMode);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfile(URL.createObjectURL(file));
    }
  };

  const handleClearChat = () => {
    alert("Chat history cleared (dummy action)");
  };

  const handleLogout = () => {
    alert("Logged out (dummy action)");
  };

  return (
    <div className={`min-h-screen p-6 ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"}`}>
      
      <div className="max-w-xl mx-auto bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 space-y-6">
        
        <h1 className="text-2xl font-bold">⚙ Settings</h1>

        {/* Profile Section */}
        <div className="border-b pb-4">
          <h2 className="font-semibold mb-3">Profile</h2>

          <div className="flex items-center gap-4">
            <img
              src={profile || "https://via.placeholder.com/80"}
              alt="profile"
              className="w-20 h-20 rounded-full object-cover"
            />

            <label className="cursor-pointer bg-blue-500 text-white px-4 py-2 rounded">
              Upload DP
              <input
                type="file"
                className="hidden"
                onChange={handleImageUpload}
              />
            </label>
          </div>
        </div>

        {/* Theme Section */}
        <div className="border-b pb-4">
          <h2 className="font-semibold mb-3">Theme</h2>

          <button
            onClick={handleThemeToggle}
            className="px-4 py-2 bg-purple-500 text-white rounded"
          >
            {darkMode ? "Switch to Light Mode ☀️" : "Switch to Dark Mode 🌙"}
          </button>
        </div>

        {/* Chat Section */}
        <div className="border-b pb-4">
          <h2 className="font-semibold mb-3">Chat Settings</h2>

          <button
            onClick={handleClearChat}
            className="px-4 py-2 bg-yellow-500 text-white rounded"
          >
            Clear Chat History
          </button>
        </div>

        {/* Account Section */}
        <div>
          <h2 className="font-semibold mb-3">Account</h2>

          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded"
          >
            Logout
          </button>
        </div>

      </div>
    </div>
  );
}