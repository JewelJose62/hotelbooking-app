import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function EditHotel() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState({});
  const [image, setImage] = useState(null);

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/hotels/${id}`);
        setHotel(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchHotel();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", hotel.name);
      formData.append("address", hotel.address);
      formData.append("rating", hotel.rating);
      formData.append("price", hotel.price);
      if (image) formData.append("image", image);

      const token = localStorage.getItem("token");

      await axios.put(`http://localhost:5000/api/hotels/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Hotel updated successfully!");
      navigate(`/hotel/${id}`);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Edit Hotel</h1>
      <form onSubmit={handleUpdate} className="flex flex-col gap-4">
        <input
          type="text"
          value={hotel.name || ""}
          placeholder="Hotel Name"
          onChange={(e) => setHotel({ ...hotel, name: e.target.value })}
          className="border px-3 py-2 rounded"
        />
        <input
          type="text"
          value={hotel.address || ""}
          placeholder="Address"
          onChange={(e) => setHotel({ ...hotel, address: e.target.value })}
          className="border px-3 py-2 rounded"
        />
        <input
          type="number"
          value={hotel.rating || ""}
          placeholder="Rating"
          onChange={(e) => setHotel({ ...hotel, rating: e.target.value })}
          className="border px-3 py-2 rounded"
        />
        <input
          type="number"
          value={hotel.price || ""}
          placeholder="Price"
          onChange={(e) => setHotel({ ...hotel, price: e.target.value })}
          className="border px-3 py-2 rounded"
        />
        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          className="border px-3 py-2 rounded"
        />
        <button type="submit" className="bg-indigo-600 text-white py-2 rounded">
          Update Hotel
        </button>
      </form>
    </div>
  );
}
