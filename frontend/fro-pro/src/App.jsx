import React, { useState } from "react";
import Users from "./components/Users";
import Tenants from "./components/Tenants";
import Payments from "./components/Payments";
import Properties from "./components/Properties";
import Maintenance from "./components/Maintenance";
import Login from "./components/Login";



function App() {
  const [activeTab, setActiveTab] = useState("users");

  const tabs = [
    { id: "users", label: "Users" },
    { id: "tenants", label: "Tenants" },
    { id: "payments", label: "Payments" },
    { id: "properties", label: "Properties" },
    { id: "maintenance", label:"Maintenance"},
      { id: "login", label:"Login"},
        { id: "logout", label:"Logout"},
        
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "users":
        return <Users />;
      case "tenants":
        return <Tenants />;
      case "payments":
        return <Payments />;
        case "maintenace":
        return <Maintenance />;
      case "properties":
        return <Properties />;
        case "login":
        return <Login />;
      default:
        return <div>Select a tab</div>;
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-gray-50 to-blue-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-blue-700 to-blue-500 text-white flex flex-col shadow-xl">
        <div className="flex items-center gap-3 px-6 py-5 border-b border-blue-400">
          <span className="text-2xl">🏠</span>
          <h1 className="">Iterms</h1>
        </div>

        <nav className="flex-1 p-4 space-y-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full text-left px-5 py-3 rounded-xl font-medium transition-all duration-300
                ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-white to-blue-100 text-blue-700 shadow-md"
                    : "bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <footer className="text-center text-sm text-blue-100 pb-4">
          © 2025 Property Co.
        </footer>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-blue-700 mb-2">
            {tabs.find((t) => t.id === activeTab)?.label} Dashboard
          </h2>
          <p className="text-gray-600">
            Manage and view {activeTab} information easily.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;
