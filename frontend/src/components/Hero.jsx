// import React from 'react'

// const Hero = () => {
//   return (
//     <div className='flex flex-col gap-5 items-start justify-center px-6 md:px-16 lg:px-24 xl:px-32 text-white bg-[url("/src/assets/hotl.jpg")] bg-no-repeat bg-cover bg-center h-screen'>
//       <p className='font-semibold text-2xl'>The Ultimate Hotel Experience</p>
//       <h1 className='font-playfair text-6xl font-bold max-w-xl mt-4'>Discover Your Perfect Gateway Destination</h1>
//       <p className='max-w-130 mt-2 text-xm md:text-base'>Unparalleled luxury and comfort await at the worlds most exclusive hotels and resorts. Start your journey today</p>


//         <form className='bg-white text-gray-500 rounded-lg px-6 py-4  flex flex-col md:flex-row max-md:items-start gap-4 max-md:mx-auto'>

//             <div>
//                 <div className='flex items-center gap-2'>
//                     <svg className="w-4 h-4 text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" >
//                         <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 10h16M8 14h8m-4-7V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" />
//                     </svg>
//                     <label htmlFor="destinationInput">Destination</label>
//                 </div>
//                 <input list='destinations' id="destinationInput" type="text" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" placeholder="Type here" required />
                
//                 <datalist id='destinations' className='text-gray-800'>

//                     <option value="London"></option>
//                      <option value="New york"></option>
//                     <option value="Australia"></option>
//                     <option value="Swedan"></option>
//                     <option value="UAE"></option>
//                 </datalist>


//             </div>

//             <div>
//                 <div className='flex items-center gap-2'>
//                     <svg className="w-4 h-4 text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" >
//                         <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 10h16M8 14h8m-4-7V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" />
//                     </svg>
//                     <label htmlFor="checkIn">Check in</label>
//                 </div>
//                 <input id="checkIn" type="date" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
//             </div>

//             <div>
//                 <div className='flex items-center gap-2'>
//                     <svg className="w-4 h-4 text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" >
//                         <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 10h16M8 14h8m-4-7V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" />
//                     </svg>
//                     <label htmlFor="checkOut">Check out</label>
//                 </div>
//                 <input id="checkOut" type="date" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
//             </div>

//             <div className='flex md:flex-col max-md:gap-2 max-md:items-center'>
//                 <label htmlFor="guests">Guests</label>
//                 <input min={1} max={4} id="guests" type="number" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none  max-w-16" placeholder="0" />
//             </div>

//             <button className='flex items-center justify-center gap-1 rounded-md bg-black py-3 px-4 text-white my-auto cursor-pointer max-md:w-full max-md:py-1' >
//                 <svg className="w-4 h-4 text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" >
//                     <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" />
//                 </svg>
//                 <span>Search</span>
//             </button>
//         </form>
 

//     </div>
//   )
// }

// export default Hero



import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);

  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    // Pass search parameters via query string
    navigate(`/hotels?destination=${destination}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`);
  };

  return (
    <div className='flex flex-col gap-5 items-start justify-center px-6 md:px-16 lg:px-24 xl:px-32 text-white bg-[url("/src/assets/hotl.jpg")] bg-no-repeat bg-cover bg-center h-screen'>
      <p className='font-semibold text-2xl'>The Ultimate Hotel Experience</p>
      <h1 className='font-playfair text-6xl font-bold max-w-xl mt-4'>Discover Your Perfect Gateway Destination</h1>
      <p className='max-w-130 mt-2 text-xm md:text-base'>Unparalleled luxury and comfort await at the world's most exclusive hotels and resorts. Start your journey today</p>

      <form
        onSubmit={handleSearch}
        className='bg-white text-gray-500 rounded-lg px-6 py-4 flex flex-col md:flex-row max-md:items-start gap-4 max-md:mx-auto'
      >
        {/* Destination */}
        <div>
          <label htmlFor="destinationInput">Destination</label>
          <input
            list='destinations'
            id="destinationInput"
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
            placeholder="Type here"
            required
          />
          <datalist id='destinations'>
            <option value="London" />
            <option value="New York" />
            <option value="Australia" />
            <option value="Sweden" />
            <option value="UAE" />
          </datalist>
        </div>

        {/* Check-in */}
        <div>
          <label htmlFor="checkIn">Check in</label>
          <input
            id="checkIn"
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
            required
          />
        </div>

        {/* Check-out */}
        <div>
          <label htmlFor="checkOut">Check out</label>
          <input
            id="checkOut"
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
            required
          />
        </div>

        {/* Guests */}
        <div>
          <label htmlFor="guests">Guests</label>
          <input
            id="guests"
            type="number"
            min={1}
            max={10}
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none max-w-16"
            required
          />
        </div>

        <button
          type="submit"
          className='flex items-center justify-center gap-1 rounded-md bg-black py-3 px-4 text-white my-auto max-md:w-full max-md:py-1'
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default Hero;
