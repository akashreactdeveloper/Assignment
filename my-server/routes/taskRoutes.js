const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, taskController.createTask);
router.delete('/:id', authMiddleware, taskController.deleteTask);
router.put('/:id', authMiddleware, taskController.updateTask);
router.get('/', authMiddleware, taskController.getTasks);

module.exports = router;