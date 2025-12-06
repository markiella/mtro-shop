const mongoose = require('mongoose');
const { CATEGORIES } = require('../utils/constants');

const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    alt: { type: String },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    model: { type: String },
    slug: { type: String, required: true, unique: true },
    brand: { type: String, required: true },
    category: { type: String, enum: CATEGORIES, required: true },
    price: { type: Number, required: true },
    engineCC: { type: Number, required: true },
    description: { type: String },
    stock: { type: Number, default: 0 },
    images: [imageSchema],
    specs: {
      transmission: String,
      fuelSystem: String,
      cooling: String,
      weight: String,
      seatHeight: String,
      colorOptions: [String],
    },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
