const mongoose = require('mongoose');
const { MONGODB_URI } = require('./env');

async function connectDb() {
  if (!MONGODB_URI) {
    throw new Error('MONGODB_URI is not defined');
  }

  mongoose.set('strictQuery', true);
  await mongoose.connect(MONGODB_URI, {
    autoIndex: true,
  });

  console.log('Connected to MongoDB');
}

module.exports = connectDb;
