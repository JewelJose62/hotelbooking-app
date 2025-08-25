import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function HotelsList() {
  const [hotels, setHotels] = useState([]);
  const navigate = useNavigate();

  // Get logged-in user ID from token
  const token = localStorage.getItem("token");
  let userId = null;
  if (token) {
    try {
      const payload = JSON.parse(atob(token.split(".")[1])); // decode JWT
      userId = payload.id;
    } catch (err) {
      console.error("Invalid token", err);
    }
  }

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/hotels");
        setHotels(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchHotels();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this hotel?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/hotels/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setHotels(hotels.filter((hotel) => hotel._id !== id));
      alert("Hotel deleted successfully!");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-6">Hotels</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {hotels.map((hotel) => (
          <div key={hotel._id} className="border rounded shadow p-4">
            <img src={hotel.image} alt={hotel.name} className="w-full h-48 object-cover mb-4 rounded" />
            <h2 className="text-xl font-semibold">{hotel.name}</h2>
            <p className="text-gray-600">{hotel.address}</p>
            <p>Rating: {hotel.rating} | Price: ${hotel.price}</p>

            {hotel.user === userId && (
              <div className="mt-4 flex gap-2">
                <Link
                  to={`/hotels/edit/${hotel._id}`}
                  className="bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(hotel._id)}
                  className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
