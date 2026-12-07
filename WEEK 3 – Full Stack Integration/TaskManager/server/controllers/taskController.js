const asyncHandler = require('express-async-handler');
const Task = require('../models/Task');

const getStartOfTodayUTC = () => {
  const now = new Date();
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
};

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// @desc    Get all tasks for logged-in user
// @route   GET /api/tasks
// @access  Private
const getTasks = asyncHandler(async (req, res) => {
  const { status, priority, search, sort, overdue } = req.query;
  const startOfToday = getStartOfTodayUTC();

  const query = { user: req.user.id };

  // Filter by status
  if (status) {
    query.status = status;
  }

  // Filter by priority
  if (priority) {
    query.priority = priority;
  }

  // Filter overdue tasks without clobbering an explicit status filter
  if (overdue === 'true') {
    if (status === 'Completed') {
      // Completed tasks are never overdue
      query._id = null;
    } else {
      query.dueDate = { $lt: startOfToday };
      if (!status) {
        query.status = { $ne: 'Completed' };
      }
    }
  }

  // Search by title
  if (search && search.trim()) {
    query.title = { $regex: escapeRegex(search.trim()), $options: 'i' };
  }

  // Sort
  let sortOption = { createdAt: -1 };
  if (sort === 'oldest') {
    sortOption = { createdAt: 1 };
  } else if (sort === 'dueDate') {
    sortOption = { dueDate: 1, createdAt: -1 };
  } else if (sort === 'dueDateDesc') {
    sortOption = { dueDate: -1, createdAt: -1 };
  }

  const [tasks, allUserTasks] = await Promise.all([
    Task.find(query).sort(sortOption),
    Task.find({ user: req.user.id }).select('status dueDate'),
  ]);

  const stats = {
    total: allUserTasks.length,
    pending: allUserTasks.filter((t) => t.status === 'Pending').length,
    inProgress: allUserTasks.filter((t) => t.status === 'In Progress').length,
    completed: allUserTasks.filter((t) => t.status === 'Completed').length,
    overdue: allUserTasks.filter(
      (t) => t.dueDate && new Date(t.dueDate) < startOfToday && t.status !== 'Completed'
    ).length,
  };

  res.json({
    success: true,
    count: tasks.length,
    stats,
    data: tasks,
  });
});

// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Private
const getTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  // Make sure user owns the task
  if (task.user.toString() !== req.user.id) {
    res.status(403);
    throw new Error('Not authorized to access this task');
  }

  res.json({
    success: true,
    data: task,
  });
});

// @desc    Create task
// @route   POST /api/tasks
// @access  Private
const createTask = asyncHandler(async (req, res) => {
  const { title, description, priority, status, dueDate } = req.body;

  const task = await Task.create({
    title,
    description: description || '',
    priority: priority || 'Medium',
    status: status || 'Pending',
    dueDate: dueDate || null,
    user: req.user.id,
  });

  res.status(201).json({
    success: true,
    data: task,
  });
});

// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = asyncHandler(async (req, res) => {
  let task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  // Make sure user owns the task
  if (task.user.toString() !== req.user.id) {
    res.status(403);
    throw new Error('Not authorized to update this task');
  }

  const { title, description, priority, status, dueDate } = req.body;
  const updateFields = {
    title,
    description: description !== undefined ? description : task.description,
    priority: priority || task.priority,
    status: status || task.status,
    dueDate: dueDate === '' || dueDate === null ? null : dueDate ?? task.dueDate,
  };

  task = await Task.findByIdAndUpdate(req.params.id, updateFields, {
    new: true,
    runValidators: true,
  });

  res.json({
    success: true,
    data: task,
  });
});

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  // Make sure user owns the task
  if (task.user.toString() !== req.user.id) {
    res.status(403);
    throw new Error('Not authorized to delete this task');
  }

  await task.deleteOne();

  res.json({
    success: true,
    message: 'Task removed',
  });
});

// @desc    Update task status
// @route   PATCH /api/tasks/:id/status
// @access  Private
const updateTaskStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  let task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  // Make sure user owns the task
  if (task.user.toString() !== req.user.id) {
    res.status(403);
    throw new Error('Not authorized to update this task');
  }

  task = await Task.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );

  res.json({
    success: true,
    data: task,
  });
});

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  updateTaskStatus,
};
