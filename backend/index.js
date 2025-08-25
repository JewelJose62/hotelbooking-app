import cors from 'cors';
import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js'
import hotelRoutes from './routes/hotelRoutes.js'
import newsletterRoutes from './routes/newsletterRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
// import googleAuthRoute from './routes/googleAuthRoutes.js';
import bookingRoutes from "./routes/bookingRoutes.js";
import Razorpay from "razorpay";


import path from 'path'


const app = express();
dotenv.config();
app.use(cors({
  origin: 'http://localhost:5173', 
  credentials: true
}));
app.use(express.json());
const PORT = 4000;
connectDB();


// 🔹 Razorpay instance
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_SECRET,
});

app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));


app.use('/api/auth', authRoutes)
app.use('/api/hotels', hotelRoutes)
app.use('/api/newsletter',newsletterRoutes)
app.use('/api/admin', adminRoutes);
// app.use('/api/auth', googleAuthRoute);
app.use("/api/bookings", bookingRoutes);

app.listen(PORT,() => {
    console.log(`server is running on port ${PORT}`);
    
})