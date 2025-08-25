// src/admin/components/CreateHotel.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { AiOutlineClose } from 'react-icons/ai';

const CreateHotel = ({ isOpen, onClose, onHotelCreated }) => {
  const [hotel, setHotel] = useState({
    name: '',
    image: null,
    address: '',
    rating: '',
    price: '',
  });
  const [preview, setPreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setHotel({ ...hotel, image: files[0] });
      setPreview(URL.createObjectURL(files[0])); // Preview image
    } else {
      setHotel({ ...hotel, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token');
    if (!token) {
      alert('You are not logged in!');
      return;
    }

    if (!hotel.name || !hotel.address || !hotel.rating || !hotel.price || !hotel.image) {
      setMessage('Please fill in all fields.');
      return;
    }

    try {
      setIsUploading(true);
      setMessage('');

      const formData = new FormData();
      formData.append('name', hotel.name);
      formData.append('address', hotel.address);
      formData.append('rating', hotel.rating);
      formData.append('price', hotel.price);
      formData.append('image', hotel.image);

      const res = await axios.post('http://localhost:4000/api/hotels', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });

      if (res.status === 201) {
        setMessage('Hotel created successfully!');
        if (onHotelCreated) onHotelCreated(res.data);
        setHotel({ name: '', image: null, address: '', rating: '', price: '' });
        setPreview(null);
        onClose();
      }
    } catch (err) {
      console.error(err);
      setMessage('Error creating hotel.');
    } finally {
      setIsUploading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm">
      <div className="relative bg-white w-full max-w-lg rounded-lg shadow-lg p-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <AiOutlineClose size={24} />
        </button>

        <h2 className="text-2xl font-bold mb-4 text-center">Create New Hotel</h2>
        {message && <p className="mb-4 text-center text-red-500">{message}</p>}

        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="w-full h-48 object-cover rounded mb-4"
          />
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Hotel Name"
            value={hotel.name}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-md focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            className="w-full text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={hotel.address}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-md focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="number"
            name="rating"
            placeholder="Rating (0-5)"
            step="0.1"
            min="0"
            max="5"
            value={hotel.rating}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-md focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="number"
            name="price"
            placeholder="Price per night ($)"
            min="0"
            value={hotel.price}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-md focus:ring-2 focus:ring-indigo-500"
          />

          <button
            type="submit"
            disabled={isUploading}
            className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition"
          >
            {isUploading ? 'Uploading...' : 'Create Hotel'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateHotel;
