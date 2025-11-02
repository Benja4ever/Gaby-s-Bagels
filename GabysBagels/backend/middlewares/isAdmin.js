const jwt = require('jsonwebtoken');
const User = require('../models/UserModel');

const isAdmin = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied: not an admin' });
    }

    req.user = user;
    next();
  } catch (err) {
    console.error('Admin check failed:', err);
    res.status(401).json({ message: 'Unauthorized' });
  }
};

module.exports = isAdmin;