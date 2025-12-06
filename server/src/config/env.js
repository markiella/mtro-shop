require('dotenv').config();

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mtro_shop';
const JWT_SECRET = process.env.JWT_SECRET || 'change_me_in_production';
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

module.exports = {
  PORT,
  MONGODB_URI,
  JWT_SECRET,
  CLIENT_URL,
};
