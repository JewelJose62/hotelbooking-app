import React from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";

const AppAdmin = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col p-6">
        <h2 className="text-2xl font-bold mb-8">Admin Dashboard</h2>
        <nav className="flex flex-col gap-4">
          <Link to="/admin/dashboard" className="hover:text-indigo-400">Dashboard</Link>
          <Link to="/admin/hotels" className="hover:text-indigo-400">Hotels</Link>
          <Link to="/admin/bookings" className="hover:text-indigo-400">Bookings</Link>
          <Link to="/admin/users" className="hover:text-indigo-400">Users</Link>
          <Link to="/admin/subscribers" className="hover:text-indigo-400">Subscribers</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-gray-100 p-6">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Welcome, Admin</h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </header>

        {/* Render child pages */}
        <Outlet />
      </main>
    </div>
  );
};

export default AppAdmin;
