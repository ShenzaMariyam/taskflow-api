const express = require('express');
const fs = require('fs').promises;
const path = require('path');

const router = express.Router();
const tasksFile = path.join(__dirname, '../data/tasks.json');

// Helper: read tasks
async function readTasks() {
  try {
    const data = await fs.readFile(tasksFile, 'utf8');
    return JSON.parse(data || '[]');
  } catch (err) {
    return [];
  }
}

// Helper: write tasks
async function writeTasks(tasks) {
  await fs.writeFile(tasksFile, JSON.stringify(tasks, null, 2), 'utf8');
}

// POST /api/tasks → create new task
router.post('/', async (req, res) => {
  const { title, description = '', priority } = req.body;

  if (!title || !priority || String(title).trim() === '') {
    return res.status(400).json({ error: 'Title and priority are required and must not be blank.' });
  }

  const validPriorities = ['low', 'medium', 'high', 'urgent'];
  if (!validPriorities.includes(String(priority).toLowerCase())) {
    return res.status(400).json({ error: `Priority must be one of: ${validPriorities.join(', ')}` });
  }

  const tasks = await readTasks();

  const newTask = {
    taskId: 'TASK-' + Date.now(),
    title: String(title).trim(),
    description: String(description).trim(),
    priority: String(priority).toLowerCase(),
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);
  await writeTasks(tasks);

  res.status(201).json(newTask);
});

// ✅ GET /api/tasks
router.get("/", (req, res) => {
  try {
    const tasks = readTasks();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: "Failed to read tasks." });
  }
});

module.exports = router;
