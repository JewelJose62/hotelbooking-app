


// models/Hotel.js
import mongoose from "mongoose";

const hotelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  image: { type: String }, // S3 URL
  address: { type: String, required: true },
  rating: { type: Number, default: 0 },
  price: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
      user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
});

const Hotel = mongoose.model("Hotel", hotelSchema);
export default Hotel;
