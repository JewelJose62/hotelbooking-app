import Razorpay from "razorpay";
import crypto from "crypto";
import Hotel from "../models/Hotel.js"; // adjust path
import Booking from "../models/Booking.js"; // add Booking model

// ✅ Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET,
});

// ✅ Create booking order
export const createOrder = async (req, res) => {
  try {
    console.log("Received hotelId:", req.body.hotelId);
    console.log("Number of nights:", req.body.numberOfNights);

    const { hotelId, numberOfNights } = req.body;

    const hotel = await Hotel.findById(hotelId);
    if (!hotel) {
      console.log("Hotel not found");
      return res.status(404).json({ message: "Hotel not found" });
    }
    console.log("Hotel found:", hotel);

    const nights = numberOfNights && numberOfNights > 0 ? numberOfNights : 1;
    const amount = hotel.price * nights * 100; // Razorpay expects paisa
    console.log("Calculated amount:", amount);

    const options = {
      amount,
      currency: "INR",
      receipt: `receipt_order_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);
    console.log("Razorpay order created:", order);

    res.json({
      success: true,
      orderId: order.id,
      amount,
      currency: order.currency,
      hotelId: hotel._id,
      nights,
    });
  } catch (error) {
    console.error("Error creating Razorpay order:", error);
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

// ✅ Verify payment & save booking
export const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, hotelId, nights } = req.body;

    // Validate Razorpay signature
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET)
      .update(body.toString())
      .digest("hex");

    const isAuthentic = expectedSignature === razorpay_signature;

    if (!isAuthentic) {
      return res.status(400).json({ success: false, message: "Invalid payment signature" });
    }

    // ✅ Fetch hotel details
    const hotel = await Hotel.findById(hotelId);
    if (!hotel) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    // ✅ Calculate check-in/check-out dates
    const checkIn = new Date();
    const checkOut = new Date();
    checkOut.setDate(checkOut.getDate() + (nights || 1));

    // ✅ Create booking in DB
    const booking = new Booking({
      user: req.user._id, // assuming auth middleware sets req.user
      hotel: hotel._id,
      checkIn,
      checkOut,
      guests: 1, // default 1 guest, can be updated later
      totalPrice: hotel.price * (nights || 1),
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
      signature: razorpay_signature,
      status: "confirmed",
    });

    await booking.save();

    res.json({ success: true, message: "Payment verified & booking created", booking });
  } catch (error) {
    console.error("Error verifying payment:", error);
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};
