// controllers/hotelController.js
import Hotel from "../models/Hotel.js";
import { uploadToS3 } from "../middlewares/upload.js";

// Create a hotel
export const createHotel = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "Image is required" });

    // Upload image to S3
    const imageUrl = await uploadToS3(req.file);

    const { name, address, rating, price } = req.body;

    const newHotel = new Hotel({
      name,
      address,
      rating,
      price,
      image: imageUrl,
        user: req.user.id
    });

    await newHotel.save();

    res.status(201).json(newHotel);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creating hotel" });
  }
};

// Get all hotels
export const getHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find().sort({ createdAt: -1 });
    res.json(hotels);
  } catch (err) {
    res.status(500).json({ message: "Error fetching hotels" });
  }
};

// Get single hotel
export const getHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) return res.status(404).json({ message: "Hotel not found" });
    res.json(hotel);
  } catch (err) {
    res.status(500).json({ message: "Error fetching hotel" });
  }
};

// Update hotel
export const updateHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) return res.status(404).json({ message: "Hotel not found" });


     // Only creator can update
    if (hotel.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "You can only edit your own hotel" });
    }
    if (req.file) {
      const imageUrl = await uploadToS3(req.file);
      hotel.image = imageUrl;
    }

    const { name, address, rating, price } = req.body;
    if (name) hotel.name = name;
    if (address) hotel.address = address;
    if (rating) hotel.rating = rating;
    if (price) hotel.price = price;

    await hotel.save();
    res.json(hotel);
  } catch (err) {
    res.status(500).json({ message: "Error updating hotel" });
  }
};

// Delete hotel
export const deleteHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) return res.status(404).json({ message: "Hotel not found" });

     // Only creator can delete
    if (hotel.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "You can only delete your own hotel" });
    }
    await hotel.deleteOne();
    res.json({ message: "Hotel deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting hotel" });
  }
};
