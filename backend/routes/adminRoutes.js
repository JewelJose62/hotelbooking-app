import express from 'express';
import {
  getUsers,
  deleteUser,
  getHotels,
  deleteHotel,
  updateHotel,
  getSubscribers,
  deleteSubscriber,
} from '../controllers/adminController.js';
import { createHotel } from '../controllers/hotelController.js';
import { verifyAdmin } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/users', verifyAdmin, getUsers);
router.delete('/users/:id', verifyAdmin, deleteUser);

router.post('/', verifyAdmin, createHotel)

router.get('/hotels', verifyAdmin, getHotels);
router.delete('/hotels/:id', verifyAdmin, deleteHotel);

router.put("/hotels/:id", verifyAdmin, updateHotel);

// router.get('/bookings', verifyAdmin, getBookings);

router.get('/subscribers', verifyAdmin, getSubscribers);
router.delete('/subscribers/:id', verifyAdmin, deleteSubscriber);

export default router;
