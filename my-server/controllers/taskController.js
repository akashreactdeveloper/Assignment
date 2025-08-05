const taskService = require('../services/taskService');

const createTask = async (req, res) => {
  try {
    const { title, description, dueDate, priority } = req.body;
    const userId = req.user.userId;
    const task = await taskService.createTask(title, description, dueDate, priority, userId);
    res.status(201).json({ message: 'Task created successfully', task });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;
    await taskService.deleteTask(id, userId);
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, dueDate, priority, status } = req.body;
    const userId = req.user.userId;
    const task = await taskService.updateTask(id, title, description, dueDate, priority, status, userId);
    res.json({ message: 'Task updated successfully', task });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getTasks = async (req, res) => {
  try {
    const userId = req.user.userId;
    const tasks = await taskService.getTasks(userId);
    res.json({ message: 'Tasks retrieved successfully', tasks });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = { createTask, deleteTask, updateTask, getTasks };