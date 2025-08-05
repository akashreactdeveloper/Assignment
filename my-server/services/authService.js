const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const User = require('../models/User');

const signup = async (name, email, password) => {
  if (!name || !email || !password) {
    throw new Error('Name, email, and password are required');
  }
  const existingUser = await User.findOne({ $or: [{ email }, { name }] });
  if (existingUser) {
    throw new Error('Email or name already exists');
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({ userId: uuidv4(), name, email, role: 'user', password: hashedPassword });
  await user.save();
  return { userId: user.userId, name, email, role: user.role };
};

const login = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new Error('Invalid email or password');
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error('Invalid email or password');
  }
  const token = jwt.sign({ userId: user.userId, name: user.name, email, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
  return { token, userId: user.userId, name: user.name, role: user.role };
};

module.exports = { signup, login };