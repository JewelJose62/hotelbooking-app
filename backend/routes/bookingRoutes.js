import express from "express";
import { createOrder, verifyPayment } from "../controllers/bookingControllers.js"
import {isAuth} from "../middlewares/authMiddleware.js"

const router = express.Router();

// Create Razorpay Order
router.post("/create-order",isAuth, createOrder);

// Verify Razorpay Payment
router.post("/verify", isAuth, verifyPayment);

export default router;
