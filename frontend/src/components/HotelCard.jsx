import React from "react";
import { FaStar } from "react-icons/fa";
import BookingButton from './BookingButton';

const HotelCard = ({ room, index }) => {
  if (!room || !room.hotel) return null; // safety check

  const hotel = room.hotel;

  return (
    <div className="flex flex-col gap-3 items-start justify-center px-3 py-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
      {/* Hotel Image */}
      <div className="relative w-full h-48">
        <img
          src={hotel.image || "/placeholder.jpg"}
          alt={hotel.name || "Hotel"}
          className="w-full h-full object-cover rounded-md"
        />

        {/* Best Seller Badge */}
        {index % 2 === 0 && (
          <p className="absolute top-2 left-2 bg-yellow-400 text-xs font-semibold px-2 py-1 rounded-md">
            Best seller
          </p>
        )}
      </div>

      {/* Hotel Info */}
      <div className="p-4 pt-5 w-full">
        {/* Name & Rating */}
        <div className="flex items-center justify-between w-full">
          <p className="text-xl font-medium text-gray-800">
            {hotel.name || "Unknown Hotel"}
          </p>
          <div className="flex items-center gap-1">
            <p className="text-gray-700 font-semibold">{hotel.rating || 0}</p>
            <FaStar className="text-yellow-400" />
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 text-gray-500 mt-1">
          <span className="material-symbols-outlined">location_on</span>
          <span>{hotel.address || "Address not available"}</span>
        </div>

        {/* Price & Button */}
        <div className="flex items-center justify-between mt-2 w-full">
          <p>
            <span className="text-black font-medium">
              ₹{hotel.price || "N/A"}
            </span>{" "}
            /Night
          </p>
<BookingButton hotelId={hotel._id} hotelPrice={hotel.price} />
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
