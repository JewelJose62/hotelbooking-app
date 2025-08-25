import User from '../models/User.js';
import Hotel from '../models/Hotel.js';
// import Booking from '../models/Booking.js';
import NewsLetter from '../models/NewsLetter.js'

// Users
export const getUsers = async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
};

export const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'User deleted' });
};

// Hotels
export const getHotels = async (req, res) => {
  const hotels = await Hotel.find();
  res.json(hotels);
};

export const deleteHotel = async (req, res) => {
  await Hotel.findByIdAndDelete(req.params.id);
  res.json({ message: 'Hotel deleted' });
};

// Bookings
// export const getBookings = async (req, res) => {
//   const bookings = await Booking.find().populate('user').populate('hotel');
//   res.json(bookings);
// };


// Edit hotel
export const updateHotel = async (req, res) => {
  const { id } = req.params;
  const { name, address, price, rating } = req.body;

  try {
    const hotel = await Hotel.findById(id);
    if (!hotel) return res.status(404).json({ message: 'Hotel not found' });

    // Check authorization: admin or the user who created the hotel
    if (req.user.role !== 'admin' && hotel.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to edit this hotel' });
    }

    hotel.name = name || hotel.name;
    hotel.address = address || hotel.address;
    hotel.price = price || hotel.price;
    hotel.rating = rating || hotel.rating;

    const updatedHotel = await hotel.save();
    res.json(updatedHotel);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update hotel' });
  }
};

// Subscribers
export const getSubscribers = async (req, res) => {
  const subscribers = await NewsLetter.find();
  res.json(subscribers);
};

export const deleteSubscriber = async (req, res) => {
  await NewsLetter.findByIdAndDelete(req.params.id);
  res.json({ message: 'Subscriber deleted' });
};
