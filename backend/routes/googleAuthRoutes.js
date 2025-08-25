// import express from 'express';
// import { OAuth2Client } from 'google-auth-library';
// import User from '../models/User.js';
// import jwt from 'jsonwebtoken';

// const router = express.Router();
// const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// router.post('/google', async (req, res) => {
//   const { token } = req.body;
//   try {
//     const ticket = await client.verifyIdToken({
//       idToken: token,
//       audience: process.env.GOOGLE_CLIENT_ID,
//     });
//     const payload = ticket.getPayload();

//     // Check if user exists
//     let user = await User.findOne({ email: payload.email });
//     if (!user) {
//       user = await User.create({
//         name: payload.name,
//         email: payload.email,
//         password: '', // optional, user logs in with Google only
//       });
//     }

//     const jwtToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
//     res.json({ token: jwtToken });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Google login failed' });
//   }
// });

// export default router;
