



// import React, { useEffect, useState } from "react";
// import { useLocation } from "react-router-dom";
// import axios from "axios";
// import HotelCard from "../components/HotelCard";
// import Footer from "../components/Footer";

// const Hotels = () => {
//   const [hotels, setHotels] = useState([]);
//   const location = useLocation();

//   const fetchHotels = async (filters = {}) => {
//     try {
//       const { data } = await axios.get("http://localhost:4000/api/hotels");
//       let filtered = data;

//       // Filter by destination
//       if (filters.destination) {
//         filtered = filtered.filter(hotel =>
//           hotel.address.toLowerCase().includes(filters.destination.toLowerCase())
//         );
//       }

//       // Optional: you can implement date availability and guest capacity filtering here
//       setHotels(filtered);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     const params = new URLSearchParams(location.search);
//     const filters = {
//       destination: params.get("destination"),
//       checkIn: params.get("checkIn"),
//       checkOut: params.get("checkOut"),
//       guests: params.get("guests"),
//     };
//     fetchHotels(filters);
//   }, [location.search]);

//   return (
//     <div className="px-6 md:px-16 lg:px-24 xl:px-32 py-8">
//       {/* <h1 className="text-3xl font-bold mb-6 bg-blue-400">Available Hotels</h1> */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {hotels.map((hotel, index) => (
//           <HotelCard key={hotel._id} room={{ hotel }} index={index} />
//         ))}
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default Hotels;

import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import HotelCard from "../components/HotelCard";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);  // ✅ manage login state here
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token); // ✅ check if logged in
  }, []);

  const fetchHotels = async (filters = {}) => {
    try {
      const { data } = await axios.get("http://localhost:4000/api/hotels");
      let filtered = data;

      if (filters.destination) {
        filtered = filtered.filter((hotel) =>
          hotel.address.toLowerCase().includes(filters.destination.toLowerCase())
        );
      }

      setHotels(filtered);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const filters = {
      destination: params.get("destination"),
      checkIn: params.get("checkIn"),
      checkOut: params.get("checkOut"),
      guests: params.get("guests"),
    };
    fetchHotels(filters);
  }, [location.search]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* ✅ Pass login state to Navbar */}
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

      <main className="flex-grow px-6 md:px-16 lg:px-24 xl:px-32 py-8 mt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hotels.map((hotel, index) => (
            <HotelCard key={hotel._id} room={{ hotel }} index={index} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Hotels;
