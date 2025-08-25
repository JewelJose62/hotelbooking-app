// // import React, { useEffect, useState } from "react";
// // import axios from "axios";

// // const Hotels = () => {
// //   const [hotels, setHotels] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");
// //   const [showModal, setShowModal] = useState(false);
// //   const [selectedHotel, setSelectedHotel] = useState(null);

// //   // Fetch hotels from backend
// //   const fetchHotels = async () => {
// //     try {
// //       const res = await axios.get("http://localhost:4000/api/hotels");
// //       setHotels(res.data);
// //       setLoading(false);
// //     } catch (err) {
// //       console.error("Error fetching hotels:", err);
// //       setError("Failed to load hotels");
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchHotels();
// //   }, []);

// //   // Open modal
// //   const confirmDelete = (id) => {
// //     setSelectedHotel(id);
// //     setShowModal(true);
// //   };

// //   // Delete hotel after confirmation
// //   const handleDelete = async () => {
// //     try {
// //       const token = localStorage.getItem("token");
// //       await axios.delete(`http://localhost:4000/api/admin/hotels/${selectedHotel}`, {
// //         headers: {
// //           Authorization: `Bearer ${token}`,
// //         },
// //       });
// //       setHotels(hotels.filter((hotel) => hotel._id !== selectedHotel));
// //       setShowModal(false);
// //       setSelectedHotel(null);
// //     } catch (err) {
// //       console.error("Error deleting hotel:", err);
// //       alert("Failed to delete hotel");
// //     }
// //   };

// //   if (loading) return <p className="text-center py-10">Loading hotels...</p>;
// //   if (error) return <p className="text-red-500 text-center py-10">{error}</p>;

// //   return (
// //     <div className="p-6 bg-gray-100 min-h-screen">
// //       <h2 className="text-2xl font-bold mb-6 text-gray-800">Hotels Management</h2>

// //       <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
// //         <table className="min-w-full divide-y divide-gray-200">
// //           <thead className="bg-gray-50">
// //             <tr>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Address</th>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
// //             </tr>
// //           </thead>
// //           <tbody className="bg-white divide-y divide-gray-200">
// //             {hotels.map((hotel) => (
// //               <tr key={hotel._id} className="hover:bg-gray-50 transition-colors duration-200">
// //                 <td className="px-6 py-4 text-sm text-gray-700">{hotel._id}</td>
// //                 <td className="px-6 py-4 text-sm font-medium text-gray-800">{hotel.name}</td>
// //                 <td className="px-6 py-4 text-sm text-gray-700">{hotel.address}</td>
// //                 <td className="px-6 py-4 text-sm text-gray-700">${hotel.price}</td>
// //                 <td className="px-6 py-4 text-sm text-gray-700">{hotel.rating}</td>
// //                 <td className="px-6 py-4">
// //                   {hotel.image ? (
// //                     <img src={hotel.image} alt={hotel.name} className="w-20 h-16 object-cover rounded-lg" />
// //                   ) : (
// //                     <div className="w-20 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400">No Image</div>
// //                   )}
// //                 </td>
// //                 <td className="px-6 py-4 flex gap-2">
// //                   <button className="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">Edit</button>
// //                   <button
// //                     onClick={() => confirmDelete(hotel._id)}
// //                     className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
// //                   >
// //                     Delete
// //                   </button>
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>

// //       {/* Modern Modal */}
// //       {showModal && (
// //         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm">
// //           <div className="bg-white rounded-2xl shadow-xl p-6 w-96 animate-fadeIn">
// //             <h2 className="text-xl font-semibold text-gray-800 mb-3">Delete Hotel?</h2>
// //             <p className="text-gray-600 mb-6">
// //               Are you sure you want to delete this hotel? This action cannot be undone.
// //             </p>
// //             <div className="flex justify-end gap-3">
// //               <button
// //                 onClick={() => setShowModal(false)}
// //                 className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
// //               >
// //                 Cancel
// //               </button>
// //               <button
// //                 onClick={handleDelete}
// //                 className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
// //               >
// //                 Delete
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default Hotels;



// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Hotels = () => {
//   const [hotels, setHotels] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [selectedHotel, setSelectedHotel] = useState(null);
//   const [editForm, setEditForm] = useState({ name: "", address: "", price: "", rating: "" });

//   const currentUser = JSON.parse(localStorage.getItem("user")) || {}; // {id, role}

//   // Fetch hotels from backend
//   const fetchHotels = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const res = await axios.get("http://localhost:4000/api/hotels", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setHotels(res.data);
//       setLoading(false);
//     } catch (err) {
//       console.error("Error fetching hotels:", err);
//       setError("Failed to load hotels");
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchHotels();
//   }, []);

//   // Delete hotel
//   const confirmDelete = (hotel) => {
//     setSelectedHotel(hotel);
//     setShowDeleteModal(true);
//   };

//   const handleDelete = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       await axios.delete(`http://localhost:4000/api/admin/hotels/${selectedHotel._id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setHotels(hotels.filter((hotel) => hotel._id !== selectedHotel._id));
//       setShowDeleteModal(false);
//       setSelectedHotel(null);
//     } catch (err) {
//       console.error("Error deleting hotel:", err);
//       alert("Failed to delete hotel");
//     }
//   };

//   // Edit hotel
//   const openEditModal = (hotel) => {
//     if (currentUser.role !== "admin" && hotel.createdBy !== currentUser.id) {
//       alert("You are not authorized to edit this hotel.");
//       return;
//     }
//     setSelectedHotel(hotel);
//     setEditForm({
//       name: hotel.name,
//       address: hotel.address,
//       price: hotel.price,
//       rating: hotel.rating,
//     });
//     setShowEditModal(true);
//   };

//   const handleEditChange = (e) => {
//     const { name, value } = e.target;
//     setEditForm({ ...editForm, [name]: value });
//   };

//   const handleEditSubmit = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const res = await axios.put(
//         `http://localhost:4000/api/admin/hotels/${selectedHotel._id}`,
//         editForm,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setHotels(hotels.map((hotel) => (hotel._id === selectedHotel._id ? res.data : hotel)));
//       setShowEditModal(false);
//       setSelectedHotel(null);
//     } catch (err) {
//       console.error("Error updating hotel:", err);
//       alert("Failed to update hotel");
//     }
//   };

//   if (loading) return <p className="text-center py-10">Loading hotels...</p>;
//   if (error) return <p className="text-red-500 text-center py-10">{error}</p>;

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <h2 className="text-2xl font-bold mb-6 text-gray-800">Hotels Management</h2>

//       <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Address</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {hotels.map((hotel) => (
//               <tr key={hotel._id} className="hover:bg-gray-50 transition-colors duration-200">
//                 <td className="px-6 py-4 text-sm text-gray-700">{hotel._id}</td>
//                 <td className="px-6 py-4 text-sm font-medium text-gray-800">{hotel.name}</td>
//                 <td className="px-6 py-4 text-sm text-gray-700">{hotel.address}</td>
//                 <td className="px-6 py-4 text-sm text-gray-700">${hotel.price}</td>
//                 <td className="px-6 py-4 text-sm text-gray-700">{hotel.rating}</td>
//                 <td className="px-6 py-4">
//                   {hotel.image ? (
//                     <img src={hotel.image} alt={hotel.name} className="w-20 h-16 object-cover rounded-lg" />
//                   ) : (
//                     <div className="w-20 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400">No Image</div>
//                   )}
//                 </td>
//                 <td className="px-6 py-4 flex gap-2">
//                   {(currentUser.role === "admin" || hotel.createdBy === currentUser.id) && (
//                     <button
//                       onClick={() => openEditModal(hotel)}
//                       className="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
//                     >
//                       Edit
//                     </button>
//                   )}
//                   <button
//                     onClick={() => confirmDelete(hotel)}
//                     className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Delete Modal */}
//       {showDeleteModal && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm">
//           <div className="bg-white rounded-2xl shadow-xl p-6 w-96 animate-fadeIn">
//             <h2 className="text-xl font-semibold text-gray-800 mb-3">Delete Hotel?</h2>
//             <p className="text-gray-600 mb-6">
//               Are you sure you want to delete this hotel? This action cannot be undone.
//             </p>
//             <div className="flex justify-end gap-3">
//               <button
//                 onClick={() => setShowDeleteModal(false)}
//                 className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleDelete}
//                 className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Edit Modal */}
//       {showEditModal && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm">
//           <div className="bg-white rounded-2xl shadow-xl p-6 w-96 animate-fadeIn">
//             <h2 className="text-xl font-semibold text-gray-800 mb-3">Edit Hotel</h2>
//             <div className="flex flex-col gap-3">
//               <input
//                 type="text"
//                 name="name"
//                 value={editForm.name}
//                 onChange={handleEditChange}
//                 placeholder="Hotel Name"
//                 className="px-3 py-2 border rounded-lg"
//               />
//               <input
//                 type="text"
//                 name="address"
//                 value={editForm.address}
//                 onChange={handleEditChange}
//                 placeholder="Address"
//                 className="px-3 py-2 border rounded-lg"
//               />
//               <input
//                 type="number"
//                 name="price"
//                 value={editForm.price}
//                 onChange={handleEditChange}
//                 placeholder="Price"
//                 className="px-3 py-2 border rounded-lg"
//               />
//               <input
//                 type="number"
//                 name="rating"
//                 value={editForm.rating}
//                 onChange={handleEditChange}
//                 placeholder="Rating"
//                 className="px-3 py-2 border rounded-lg"
//               />
//             </div>
//             <div className="flex justify-end gap-3 mt-4">
//               <button
//                 onClick={() => setShowEditModal(false)}
//                 className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleEditSubmit}
//                 className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Hotels;



import React, { useEffect, useState } from "react";
import axios from "axios";

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", address: "", price: "", rating: "" });

  const currentUser = JSON.parse(localStorage.getItem("user")) || {}; // {id, role}

  // Fetch hotels from backend
  const fetchHotels = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:4000/api/hotels", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setHotels(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching hotels:", err);
      setError("Failed to load hotels");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  // Delete hotel
  const confirmDelete = (hotel) => {
    setSelectedHotel(hotel);
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:4000/api/admin/hotels/${selectedHotel._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setHotels(hotels.filter((hotel) => hotel._id !== selectedHotel._id));
      setShowDeleteModal(false);
      setSelectedHotel(null);
    } catch (err) {
      console.error("Error deleting hotel:", err);
      alert("Failed to delete hotel");
    }
  };

  // Edit hotel
  const openEditModal = (hotel) => {
    if (currentUser.role !== "admin" && hotel.createdBy !== currentUser.id) {
      alert("You are not authorized to edit this hotel.");
      return;
    }
    setSelectedHotel(hotel);
    setEditForm({
      name: hotel.name,
      address: hotel.address,
      price: hotel.price,
      rating: hotel.rating,
    });
    setShowEditModal(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm({ ...editForm, [name]: value });
  };

  const handleEditSubmit = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(
        `http://localhost:4000/api/admin/hotels/${selectedHotel._id}`,
        editForm,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setHotels(hotels.map((hotel) => (hotel._id === selectedHotel._id ? res.data : hotel)));
      setShowEditModal(false);
      setSelectedHotel(null);
    } catch (err) {
      console.error("Error updating hotel:", err);
      alert("Failed to update hotel");
    }
  };

  if (loading) return <p className="text-center py-10">Loading hotels...</p>;
  if (error) return <p className="text-red-500 text-center py-10">{error}</p>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Hotels Management</h2>

      <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Address</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {hotels.map((hotel) => (
              <tr key={hotel._id} className="hover:bg-gray-50 transition-colors duration-200">
                <td className="px-6 py-4 text-sm text-gray-700">{hotel._id}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-800">{hotel.name}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{hotel.address}</td>
                <td className="px-6 py-4 text-sm text-gray-700">${hotel.price}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{hotel.rating}</td>
                <td className="px-6 py-4">
                  {hotel.image ? (
                    <img src={hotel.image} alt={hotel.name} className="w-20 h-16 object-cover rounded-lg" />
                  ) : (
                    <div className="w-20 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400">No Image</div>
                  )}
                </td>
                <td className="px-6 py-4 flex gap-2">
                  {(currentUser.role === "admin" || hotel.createdBy === currentUser.id) && (
                    <button
                      onClick={() => openEditModal(hotel)}
                      className="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
                    >
                      Edit
                    </button>
                  )}
                  <button
                    onClick={() => confirmDelete(hotel)}
                    className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-96 animate-fadeIn">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">Delete Hotel?</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this hotel? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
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

      {/* Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-96 animate-fadeIn">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">Edit Hotel</h2>
            <div className="flex flex-col gap-3">
              <input
                type="text"
                name="name"
                value={editForm.name}
                onChange={handleEditChange}
                placeholder="Hotel Name"
                className="px-3 py-2 border rounded-lg"
              />
              <input
                type="text"
                name="address"
                value={editForm.address}
                onChange={handleEditChange}
                placeholder="Address"
                className="px-3 py-2 border rounded-lg"
              />
              <input
                type="number"
                name="price"
                value={editForm.price}
                onChange={handleEditChange}
                placeholder="Price"
                className="px-3 py-2 border rounded-lg"
              />
              <input
                type="number"
                name="rating"
                value={editForm.rating}
                onChange={handleEditChange}
                placeholder="Rating"
                className="px-3 py-2 border rounded-lg"
              />
            </div>
            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => setShowEditModal(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleEditSubmit}
                className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hotels;
