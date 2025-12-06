const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const { success } = require('../utils/apiResponse');

async function getDashboard(_req, res, next) {
  try {
    const [orders, products, users] = await Promise.all([
      Order.find(),
      Product.find(),
      User.find(),
    ]);

    const totalRevenue = orders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
    const ordersByStatus = {};
    const ordersByCategory = {};
    const brandSales = {};

    for (const order of orders) {
      const status = order.status || 'Unknown';
      ordersByStatus[status] = (ordersByStatus[status] || 0) + 1;

      for (const item of order.items) {
        const product = products.find((p) => String(p._id) === String(item.product));
        if (!product) continue;
        const categoryKey = product.category || 'other';
        const brandKey = product.brand || 'Other';
        ordersByCategory[categoryKey] = (ordersByCategory[categoryKey] || 0) + item.qty;
        brandSales[brandKey] = (brandSales[brandKey] || 0) + item.qty * item.price;
      }
    }

    const data = {
      cards: {
        totalRevenue,
        totalOrders: orders.length,
        totalProducts: products.length,
        totalCustomers: users.filter((u) => u.role === 'customer').length,
      },
      charts: {
        ordersByStatus,
        ordersByCategory,
        brandSales,
      },
    };

    res.json(success(data));
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getDashboard,
};
