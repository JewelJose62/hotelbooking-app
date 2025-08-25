// src/admin/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import CreateHotel from "../components/CreateHotel"; // ✅ import CreateHotel modal
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false); // ✅ modal state

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, hotelsRes, subsRes] = await Promise.all([
          axios.get("http://localhost:4000/api/admin/users", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://localhost:4000/api/admin/hotels", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://localhost:4000/api/admin/subscribers", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        setUsers(usersRes.data);
        setHotels(hotelsRes.data);
        setSubscribers(subsRes.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  if (loading) return <p>Loading dashboard...</p>;

  // Example chart data
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
  const userTrend = months.map((month) => ({
    month,
    users: Math.floor(Math.random() * 20) + 5,
  }));
  const bookingTrend = months.map((month) => ({
    month,
    bookings: Math.floor(Math.random() * 30) + 10,
  }));

  // Combine recent activity safely
  const recentActivity = [
    ...users.map((u) => ({
      type: "User",
      name: u.name || u.email || "Unknown User",
      date: u.createdAt ? new Date(u.createdAt) : new Date(),
    })),
    ...hotels.map((h) => ({
      type: "Hotel",
      name: h.name || "Unknown Hotel",
      date: h.createdAt ? new Date(h.createdAt) : new Date(),
    })),
    ...subscribers.map((s) => ({
      type: "Subscriber",
      name: s.email || "Unknown Subscriber",
      date: s.subscribedAt ? new Date(s.subscribedAt) : new Date(),
    })),
  ]
    .sort((a, b) => b.date - a.date)
    .slice(0, 10);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>

        {/* ✅ Create Hotel button */}
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition"
        >
          + Create Hotel
        </button>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-indigo-600 text-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold">Users</h2>
          <p className="text-2xl">{users.length}</p>
        </div>
        <div className="bg-green-600 text-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold">Hotels</h2>
          <p className="text-2xl">{hotels.length}</p>
        </div>
        <div className="bg-red-500 text-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold">Subscribers</h2>
          <p className="text-2xl">{subscribers.length}</p>
        </div>
      </div>

      {/* Graphs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">User Growth</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={userTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="users"
                stroke="#8884d8"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">Booking Trend</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={bookingTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="bookings" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        <table className="w-full border border-gray-300 bg-white">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-4 py-2">Type</th>
              <th className="border px-4 py-2">Name / Email</th>
              <th className="border px-4 py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {recentActivity.map((act, idx) => (
              <tr key={idx} className="hover:bg-gray-100">
                <td className="border px-4 py-2">{act.type}</td>
                <td className="border px-4 py-2">{act.name}</td>
                <td className="border px-4 py-2">
                  {act.date.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ✅ Create Hotel Modal */}
      <CreateHotel
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />
    </div>
  );
};

export default Dashboard;
