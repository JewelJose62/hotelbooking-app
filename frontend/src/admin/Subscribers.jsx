import React, { useEffect, useState } from "react";
import axios from "axios";

const Subscribers = () => {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedSubscriber, setSelectedSubscriber] = useState(null);

  // Fetch subscribers from backend
  const fetchSubscribers = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:4000/api/admin/subscribers", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSubscribers(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching subscribers:", err);
      setError("Failed to load subscribers");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscribers();
  }, []);

  // Open modal
  const confirmDelete = (id) => {
    setSelectedSubscriber(id);
    setShowModal(true);
  };

  // Delete subscriber after confirmation
  const handleDelete = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:4000/api/admin/subscribers/${selectedSubscriber}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSubscribers(subscribers.filter((sub) => sub._id !== selectedSubscriber));
      setShowModal(false);
      setSelectedSubscriber(null);
    } catch (err) {
      console.error("Error deleting subscriber:", err);
      alert("Failed to delete subscriber");
    }
  };

  if (loading) return <p>Loading subscribers...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Subscribers Management</h2>

      <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">#</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subscribed At</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {subscribers.length > 0 ? (
              subscribers.map((sub, index) => (
                <tr key={sub._id} className="hover:bg-gray-50 transition-colors duration-200">
                  <td className="px-6 py-4 text-sm text-gray-700">{index + 1}</td>
                  <td className="px-6 py-4 text-sm text-gray-800">{sub.email}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {sub.subscribedAt ? new Date(sub.subscribedAt).toLocaleString() : "N/A"}
                  </td>
                  <td className="px-6 py-4 flex gap-2">
                    <button
                      onClick={() => confirmDelete(sub._id)}
                      className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center p-4 text-gray-500">
                  No subscribers found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-96 animate-fadeIn">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">Delete Subscriber?</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to remove this subscriber? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Subscribers;
