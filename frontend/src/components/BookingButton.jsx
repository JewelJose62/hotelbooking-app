import React, { useState } from "react";
import axios from "axios";

const BookingButton = ({ hotelId, hotelPrice }) => {
  const [nights, setNights] = useState(1);

  const handleBooking = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please login first!");
        return;
      }

      // Step 1: Create Razorpay Order from backend
      const { data } = await axios.post(
        "http://localhost:4000/api/bookings/create-order",
        { hotelId, numberOfNights: nights },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const { orderId, currency, amount } = data;

      if (!orderId || !amount) {
        alert("Failed to create order. Try again.");
        return;
      }

      // Step 2: Open Razorpay Checkout
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY, // Test key
        amount: amount, // amount in paise
        currency: currency,
        name: "Hotel Booking",
        description: `Booking for ${nights} night(s)`,
        order_id: orderId,
        handler: async (response) => {
          // Step 3: Verify Payment
          await axios.post(
            "http://localhost:4000/api/bookings/verify",
            {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              hotelId,
              nights,
            },
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
          alert("Booking Confirmed 🎉");
        },
        prefill: {
          name: "Jewel Jose",
          email: "jewel.stackup@gmail.com",
          contact: "7012946751",
        },
        theme: { color: "#000000" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Booking failed:", error.response?.data || error.message);
      alert("Booking failed. Check console for details.");
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <input
          type="number"
          min={1}
          value={nights}
          onChange={(e) => setNights(Number(e.target.value))}
          className="border px-2 py-1 rounded w-20"
        />
        <button
          onClick={handleBooking}
          className="rounded-lg shadow-lg bg-black text-white px-4 py-2 hover:bg-gray-800 transition"
        >
          Book Now
        </button>
      </div>
      <p className="text-gray-700">
        Total: ₹{hotelPrice * nights} ({nights} night{nights > 1 ? "s" : ""})
      </p>
    </div>
  );
};

export default BookingButton;
