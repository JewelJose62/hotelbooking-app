import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // who booked
  hotel: { type: mongoose.Schema.Types.ObjectId, ref: "Hotel", required: true }, // which hotel
  checkIn: { type: Date, required: true },
  checkOut: { type: Date, required: true },
  guests: { type: Number, default: 1 },
  totalPrice: { type: Number, required: true },

  paymentId: { type: String }, // Razorpay payment_id
  orderId: { type: String },   // Razorpay order_id
  signature: { type: String }, // Razorpay signature

  status: { 
    type: String, 
    enum: ["pending", "confirmed", "cancelled"], 
    default: "pending" 
  },

  createdAt: { type: Date, default: Date.now }
});

const Booking = mongoose.model("Booking", bookingSchema);
export default Booking;
