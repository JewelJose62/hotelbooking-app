// import React from "react";

// const Cards = () => {
//   const [stopScroll, setStopScroll] = React.useState(false);

//   const cardData = [
//   {
//     title: "Ocean View Retreat",
//     image: "https://images.unsplash.com/photo-1501117716987-c8e0c3cc1dd2?auto=format&fit=crop&w=1200&q=60",
//   },
//   {
//     title: "Mountain Lodge",
//     image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=60",
//   },
//   {
//     title: "Urban Luxury Suite",
//     image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=60",
//   },
//   {
//     title: "Tropical Resort",
//     image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=60",
//   },
// ];


//   return (
//     <>
//       <style>{`
//         .marquee-inner {
//           animation: marqueeScroll linear infinite;
//         }

//         @keyframes marqueeScroll {
//           0% {
//             transform: translateX(0%);
//           }
//           100% {
//             transform: translateX(-50%);
//           }
//         }
//       `}</style>

//       <div
//         className="overflow-hidden w-full relative max-w-7xl mx-auto py-10"
//         onMouseEnter={() => setStopScroll(true)}
//         onMouseLeave={() => setStopScroll(false)}
//       >
//         <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent" />
//         <div
//           className="marquee-inner flex w-fit"
//           style={{
//             animationPlayState: stopScroll ? "paused" : "running",
//             animationDuration: cardData.length * 2500 + "ms",
//           }}
//         >
//           <div className="flex">
//             {[...cardData, ...cardData].map((card, index) => (
//               <div
//                 key={index}
//                 className="w-64 mx-4 h-[20rem] relative group rounded-xl overflow-hidden shadow-lg hover:scale-95 transition-all duration-500"
//               >
//                 <img
//                   src={card.image}
//                   alt={card.title}
//                   className="w-full h-full object-cover"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
//                   <p className="text-white text-lg font-semibold">
//                     {card.title}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//         <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent" />
//       </div>
//     </>
//   );
// };

// export default Cards;



import React, { useEffect, useState } from "react";
import axios from "axios";

const Cards = () => {
  const [stopScroll, setStopScroll] = useState(false);
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    // Fetch hotels from backend
    const fetchHotels = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/hotels");
        setHotels(res.data);
      } catch (err) {
        console.error("Error fetching hotels:", err);
      }
    };
    fetchHotels();
  }, []);

  if (!hotels || hotels.length === 0) return null;

  return (
    <>
      <style>{`
        .marquee-inner {
          animation: marqueeScroll linear infinite;
        }

        @keyframes marqueeScroll {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>

      <div
        className="overflow-hidden w-full relative max-w-7xl mx-auto py-10"
        onMouseEnter={() => setStopScroll(true)}
        onMouseLeave={() => setStopScroll(false)}
      >
        <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent" />
        <div
          className="marquee-inner flex w-fit"
          style={{
            animationPlayState: stopScroll ? "paused" : "running",
            animationDuration: hotels.length * 2500 + "ms",
          }}
        >
          <div className="flex">
            {[...hotels, ...hotels].map((hotel, index) => (
              <div
                key={index}
                className="w-64 mx-4 h-[20rem] relative group rounded-xl overflow-hidden shadow-lg hover:scale-95 transition-all duration-500"
              >
                <img
                  src={hotel.image || "/placeholder.jpg"}
                  alt={hotel.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <p className="text-white text-lg font-semibold">
                    {hotel.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent" />
      </div>
    </>
  );
};

export default Cards;
