const Task = require('../models/Task');

const createTask = async (title, description, dueDate, priority, userId) => {
  if (!title) {
    throw new Error('Title is required');
  }
  const task = new Task({ title, description, dueDate, priority, status: 'incomplete', userId });
  await task.save();
  return task;
};

const deleteTask = async (id, userId) => {
  const task = await Task.findOne({ _id: id, userId });
  if (!task) {
    throw new Error('Task not found or not authorized');
  }
  await task.deleteOne();
};

const updateTask = async (id, title, description, dueDate, priority, status, userId) => {
  const task = await Task.findOne({ _id: id, userId });
  if (!task) {
    throw new Error('Task not found or not authorized');
  }
  if (title) task.title = title;
  if (description) task.description = description;
  if (dueDate) task.dueDate = dueDate;
  if (priority) task.priority = priority;
  if (status) task.status = status;
  await task.save();
  return task;
};

const getTasks = async (userId) => {
  const tasks = await Task.find({ userId });
  return tasks;
};

module.exports = { createTask, deleteTask, updateTask, getTasks };