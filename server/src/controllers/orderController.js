const Order = require('../models/Order');
const Product = require('../models/Product');
const { success } = require('../utils/apiResponse');

async function createOrder(req, res, next) {
  try {
    const { items, paymentMethod, shippingAddress, contactPhone, notes } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      res.status(400);
      return next(new Error('Order items are required'));
    }

    if (!shippingAddress || !contactPhone) {
      res.status(400);
      return next(new Error('Shipping address and contact phone are required'));
    }

    const productIds = items.map((i) => i.productId);
    const products = await Product.find({ _id: { $in: productIds } });

    const productMap = new Map(products.map((p) => [String(p._id), p]));
    const orderItems = [];
    let totalPrice = 0;

    for (const item of items) {
      const product = productMap.get(String(item.productId));
      if (!product) {
        res.status(400);
        return next(new Error('One or more products not found'));
      }
      if (product.stock < item.qty) {
        res.status(400);
        return next(new Error(`Insufficient stock for ${product.name}`));
      }

      const lineTotal = product.price * item.qty;
      totalPrice += lineTotal;

      orderItems.push({
        product: product._id,
        name: product.name,
        image: product.images?.[0]?.url,
        price: product.price,
        qty: item.qty,
      });

      product.stock -= item.qty;
      await product.save();
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      paymentMethod: paymentMethod || 'COD',
      shippingAddress,
      contactPhone,
      notes,
      totalPrice,
    });

    res.status(201).json(success({ order }, 'Order created'));
  } catch (err) {
    next(err);
  }
}

async function getMyOrders(req, res, next) {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .populate('items.product', 'slug');
    res.json(success({ orders }));
  } catch (err) {
    next(err);
  }
}

async function getAllOrders(_req, res, next) {
  try {
    const orders = await Order.find()
      .sort({ createdAt: -1 })
      .populate('user', 'name email')
      .populate('items.product', 'slug');
    res.json(success({ orders }));
  } catch (err) {
    next(err);
  }
}

async function updateOrderStatus(req, res, next) {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      res.status(404);
      return next(new Error('Order not found'));
    }

    if (req.body.status) {
      order.status = req.body.status;
    }
    await order.save();

    res.json(success({ order }, 'Order updated'));
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
};
