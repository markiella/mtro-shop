const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env');

function generateToken(user) {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

module.exports = generateToken;
