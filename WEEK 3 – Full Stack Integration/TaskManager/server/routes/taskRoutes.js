const express = require('express');
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  updateTaskStatus,
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');
const {
  taskValidation,
  statusValidation,
  idValidation,
  handleValidationErrors,
} = require('../middleware/validate');

const router = express.Router();

router
  .route('/')
  .get(protect, getTasks)
  .post(protect, taskValidation, handleValidationErrors, createTask);

router
  .route('/:id')
  .get(protect, idValidation, handleValidationErrors, getTask)
  .put(protect, idValidation, taskValidation, handleValidationErrors, updateTask)
  .delete(protect, idValidation, handleValidationErrors, deleteTask);

router.patch(
  '/:id/status',
  protect,
  idValidation,
  statusValidation,
  handleValidationErrors,
  updateTaskStatus
);

module.exports = router;
