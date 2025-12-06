const Product = require('../models/Product');
const { buildPagination } = require('../utils/pagination');
const { success } = require('../utils/apiResponse');

async function getProducts(req, res, next) {
  try {
    const { page, limit, skip } = buildPagination(req.query);
    const query = { isActive: true };

    if (req.query.brand) {
      query.brand = req.query.brand;
    }
    if (req.query.category) {
      query.category = req.query.category;
    }
    if (req.query.minPrice || req.query.maxPrice) {
      query.price = {};
      if (req.query.minPrice) query.price.$gte = Number(req.query.minPrice);
      if (req.query.maxPrice) query.price.$lte = Number(req.query.maxPrice);
    }
    if (req.query.minCc || req.query.maxCc) {
      query.engineCC = {};
      if (req.query.minCc) query.engineCC.$gte = Number(req.query.minCc);
      if (req.query.maxCc) query.engineCC.$lte = Number(req.query.maxCc);
    }
    if (req.query.available === 'true') {
      query.stock = { $gt: 0 };
    }
    if (req.query.search) {
      const term = req.query.search.trim();
      query.$or = [
        { name: { $regex: term, $options: 'i' } },
        { model: { $regex: term, $options: 'i' } },
        { brand: { $regex: term, $options: 'i' } },
      ];
    }

    const [items, total] = await Promise.all([
      Product.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Product.countDocuments(query),
    ]);

    res.json(
      success({
        items,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      })
    );
  } catch (err) {
    next(err);
  }
}

async function getFeaturedProducts(_req, res, next) {
  try {
    const items = await Product.find({ isActive: true, isFeatured: true })
      .sort({ createdAt: -1 })
      .limit(6);
    res.json(success({ items }));
  } catch (err) {
    next(err);
  }
}

async function getProductBySlug(req, res, next) {
  try {
    const product = await Product.findOne({ slug: req.params.slug, isActive: true });
    if (!product) {
      res.status(404);
      return next(new Error('Product not found'));
    }
    res.json(success({ product }));
  } catch (err) {
    next(err);
  }
}

async function createProduct(req, res, next) {
  try {
    const data = req.body;
    if (!data.name || !data.slug || !data.brand || !data.category || !data.price || !data.engineCC) {
      res.status(400);
      return next(new Error('Missing required product fields'));
    }

    const existing = await Product.findOne({ slug: data.slug });
    if (existing) {
      res.status(400);
      return next(new Error('Slug already exists'));
    }

    const product = await Product.create(data);
    res.status(201).json(success({ product }, 'Product created'));
  } catch (err) {
    next(err);
  }
}

async function updateProduct(req, res, next) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      return next(new Error('Product not found'));
    }

    Object.assign(product, req.body);
    await product.save();

    res.json(success({ product }, 'Product updated'));
  } catch (err) {
    next(err);
  }
}

async function deleteProduct(req, res, next) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      return next(new Error('Product not found'));
    }

    await product.deleteOne();
    res.json(success({ id: req.params.id }, 'Product deleted'));
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getProducts,
  getFeaturedProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
};
