const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const connectDb = require('../config/db');

async function seed() {
  try {
    await connectDb();
    const filePath = path.join(__dirname, 'sampleProducts.json');
    const raw = fs.readFileSync(filePath, 'utf8');
    const products = JSON.parse(raw);

    await Product.deleteMany({});
    await Product.insertMany(products);

    console.log('Seeded products:', products.length);
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exit(1);
  }
}

seed();
