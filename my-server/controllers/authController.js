const authService = require('../services/authService');

const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await authService.signup(name, email, password);
    res.status(201).json({ message: 'User created successfully', user });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const token = await authService.login(email, password);
    res.json({ message: 'Login successful', token });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

module.exports = { signup, login };