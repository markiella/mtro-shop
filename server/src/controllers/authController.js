const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const { success } = require('../utils/apiResponse');

async function register(req, res, next) {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password) {
      res.status(400);
      return next(new Error('Name, email, and password are required'));
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      res.status(400);
      return next(new Error('Email already in use'));
    }

    const user = await User.create({ name, email, password, phone });
    const token = generateToken(user);

    res.status(201).json(
      success({
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      }, 'Registered successfully')
    );
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      return next(new Error('Email and password are required'));
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      res.status(401);
      return next(new Error('Invalid credentials'));
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      res.status(401);
      return next(new Error('Invalid credentials'));
    }

    const token = generateToken(user);

    res.json(
      success({
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      }, 'Logged in successfully')
    );
  } catch (err) {
    next(err);
  }
}

async function getMe(req, res, next) {
  try {
    if (!req.user) {
      res.status(401);
      return next(new Error('Not authenticated'));
    }

    res.json(
      success({
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
      })
    );
  } catch (err) {
    next(err);
  }
}

module.exports = {
  register,
  login,
  getMe,
};
