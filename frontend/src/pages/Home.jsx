import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import HotelCard from '../components/HotelCard';
import Cards from '../components/cards';
import Newsletter from '../components/NewsLetter';
import Footer from '../components/Footer';
import CreateHotel from '../components/CreateHotel';

const Home = () => {
  const [hotels, setHotels] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const navigate = useNavigate();

  const fetchHotels = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/hotels');
      setHotels(res.data);
    } catch (err) {
      console.error('Error fetching hotels:', err);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const handleHotelCreated = (newHotel) => {
    // Instead of updating Home state, redirect to /hotels
    navigate('/hotels');
  };

  return (
    <div>
      <Hero />

      {/* Create Hotel Button */}
      {/* <div className="px-6 md:px-16 lg:px-24 xl:px-32 py-4 flex justify-end">
        <button
          onClick={() => setShowCreate(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
        >
          Create Hotel
        </button>
      </div> */}

      {/* Create Hotel Modal */}
      {showCreate && (
        <CreateHotel
          isOpen={showCreate}
          onClose={() => setShowCreate(false)}
          onHotelCreated={handleHotelCreated}
        />
      )}

      {/* Hotels Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6 md:px-16 lg:px-24 xl:px-32 py-8'>
        {hotels.map((hotel, index) => (
          <HotelCard key={hotel._id} room={{ hotel }} index={index} />
        ))}
      </div>

      {/* Other sections */}
      <div className='px-6 md:px-16 lg:px-24 xl:px-32 py-8'>
        <Cards />
      </div>

      <div className='px-6 md:px-16 lg:px-24 xl:px-32 py-8'>
        <Newsletter />
      </div>

      <Footer />
    </div>
  );
};

export default Home;
