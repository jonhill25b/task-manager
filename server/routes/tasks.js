const router = require('express').Router();
const Task = require('../models/task');
const auth = require('../middleware/authMiddleware');
const { z } = require('zod');

const taskSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  status: z.enum(['Todo', 'In Progress', 'Completed']).optional(),
  dueDate: z.string().optional(),
});

// POST /api/tasks
router.post('/', auth, async (req, res) => {
  try {
    const body = taskSchema.safeParse(req.body);
    if (!body.success) {
      return res.status(400).json({ message: body.error.issues[0].message });
    }

    const { title, description, status, dueDate } = body.data;

    const newTask = new Task({
      user: req.user.id,
      title,
      description,
      status,
      dueDate: dueDate ? new Date(dueDate) : undefined
    });

    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (err) {
    res.status(500).json({ message: 'Error creating task.', error: err.message });
  }
});

// GET /api/tasks
router.get('/', auth, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching tasks.', error: err.message });
  }
});

// PUT /api/tasks/:id
router.put('/:id', auth, async (req, res) => {
  try {
    const body = taskSchema.partial().safeParse(req.body);
    if (!body.success) {
      return res.status(400).json({ message: body.error.issues[0].message });
    }

    let task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found.' });
    }

    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access Denied: Not your task.' });
    }

    const { title, description, status, dueDate } = body.data;
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (status !== undefined) task.status = status;
    if (dueDate !== undefined) task.dueDate = new Date(dueDate);

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ message: 'Error updating task.', error: err.message });
  }
});

// DELETE /api/tasks/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found.' });
    }

    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access Denied: Not your task.' });
    }

    await task.deleteOne();
    res.json({ message: 'Task deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting task.', error: err.message });
  }
});

module.exports = router;
