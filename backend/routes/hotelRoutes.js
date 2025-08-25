// routes/hotelRoutes.js
import express from "express";
import {isAuth} from "../middlewares/authMiddleware.js";
import upload from "../middlewares/upload.js";
import {
  createHotel,
  getHotels,
  getHotel,
  updateHotel,
  deleteHotel,
} from "../controllers/hotelController.js";

const router = express.Router();

router.post("/", isAuth, upload.single("image"), createHotel);
router.get("/", getHotels);
router.get("/:id", getHotel);
router.put("/:id", isAuth, upload.single("image"), updateHotel);
router.delete("/:id", isAuth, deleteHotel);

export default router;
