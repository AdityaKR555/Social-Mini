import jwt from 'jsonwebtoken';

// Checks the token and adds the logged in user to req.user
export default function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: 'Please log in again.' });
  }
}
