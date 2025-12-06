require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const connectDb = require('../config/db');
const { ROLES } = require('../utils/constants');

async function seedAdmin() {
  try {
    await connectDb();

    const email = process.env.ADMIN_EMAIL || 'admin@mtro-shop.local';
    const password = process.env.ADMIN_PASSWORD || 'Admin123!';

    let admin = await User.findOne({ email });
    if (!admin) {
      admin = await User.create({
        name: 'MTR-O Admin',
        email,
        password,
        role: ROLES.ADMIN,
      });
      console.log('Created admin user:', email);
    } else {
      console.log('Admin user already exists:', email);
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Failed to seed admin:', err.message);
    process.exit(1);
  }
}

seedAdmin();
