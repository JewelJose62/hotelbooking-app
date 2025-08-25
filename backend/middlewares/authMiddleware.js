// import jwt from 'jsonwebtoken';
// import User from '../models/User.js';

// export const isAuth = async (req, res, next) => {
//   let token;

//   if (
//     req.headers.authorization &&
//     req.headers.authorization.startsWith('Bearer')
//   ) {
//     try {
//       // Get token from header
//       token = req.headers.authorization.split(' ')[1];

//       // Verify token
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);

//       // Attach user to request
//       req.user = await User.findById(decoded.id).select('-password');

//       if (!req.user) {
//         return res.status(401).json({ error: 'Not authorized, user not found' });
//       }

//       next();
//     } catch (err) {
//       console.error(err);
//       res.status(401).json({ error: 'Not authorized, token failed' });
//     }
//   } else {
//     res.status(401).json({ error: 'Not authorized, no token' });
//   }
// };

// export default isAuth;




import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Authentication
export const isAuth = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({ error: 'Not authorized, user not found' });
      }

      next();
    } catch (err) {
      console.error(err);
      return res.status(401).json({ error: 'Not authorized, token failed' });
    }
  } else {
    return res.status(401).json({ error: 'Not authorized, no token' });
  }
};

// Admin verification
export const verifyAdmin = async (req, res, next) => {
  await isAuth(req, res, async () => {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied: admin only' });
    }
    next();
  });
};
