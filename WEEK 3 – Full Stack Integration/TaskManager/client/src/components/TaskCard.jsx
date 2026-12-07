import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit2, Trash2, ChevronRight, Calendar, AlertTriangle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { taskService } from '../services/api';
import { priorityColors, statusColors, isTaskOverdue, formatDate } from '../utils/taskHelpers';

const TaskCard = ({ task, onDelete, onEdit, onStatusChange }) => {
  const [deleting, setDeleting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const navigate = useNavigate();

  const overdue = isTaskOverdue(task);

  const handleDelete = async (e) => {
    e.stopPropagation();
    setDeleting(true);
    try {
      await taskService.deleteTask(task._id);
      toast.success('Task deleted successfully');
      setShowConfirm(false);
      onDelete();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete task');
    } finally {
      setDeleting(false);
    }
  };

  const handleQuickStatus = async (e) => {
    e.stopPropagation();
    const newStatus = e.target.value;
    setUpdatingStatus(true);
    try {
      await taskService.updateTaskStatus(task._id, newStatus);
      toast.success(`Status updated to ${newStatus}`);
      onStatusChange();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update status');
    } finally {
      setUpdatingStatus(false);
    }
  };

  return (
    <>
      <div
        onClick={() => navigate(`/tasks/${task._id}`)}
        className={`card cursor-pointer hover:border-primary/50 transition-all duration-200 flex flex-col justify-between ${
          overdue ? 'border-l-4 border-l-red-500' : ''
        }`}
      >
        <div>
          <div className="flex justify-between items-start gap-3 mb-3">
            <h3 className="text-base font-semibold text-dark line-clamp-1 flex-1">
              {task.title}
            </h3>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                aria-label="Edit task"
                title="Edit task"
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(task);
                }}
                className="p-1.5 text-gray-400 hover:text-primary hover:bg-indigo-50 rounded-lg transition-colors"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Delete task"
                title="Delete task"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowConfirm(true);
                }}
                className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p className="text-sm text-gray-600 line-clamp-2 mb-4 min-h-[2.5rem]">
            {task.description || 'No description provided'}
          </p>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                priorityColors[task.priority] || priorityColors.Medium
              }`}
            >
              {task.priority}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                statusColors[task.status] || statusColors.Pending
              }`}
            >
              {task.status}
            </span>
            {task.dueDate && (
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                  overdue
                    ? 'bg-red-50 text-red-600 border-red-200'
                    : 'bg-gray-50 text-gray-600 border-gray-200'
                }`}
              >
                {overdue ? (
                  <AlertTriangle className="w-3 h-3" />
                ) : (
                  <Calendar className="w-3 h-3" />
                )}
                <span>{formatDate(task.dueDate)}</span>
                {overdue && <span>(Overdue)</span>}
              </span>
            )}
          </div>
        </div>

        <div
          className="flex items-center justify-between gap-2 border-t border-gray-100 pt-3 mt-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <select
            aria-label="Quick update task status"
            value={task.status}
            disabled={updatingStatus}
            onChange={handleQuickStatus}
            className="text-xs font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <button
            type="button"
            onClick={() => navigate(`/tasks/${task._id}`)}
            className="text-xs text-primary hover:text-primary-hover font-medium inline-flex items-center gap-1"
          >
            View details <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {showConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={(e) => {
            e.stopPropagation();
            setShowConfirm(false);
          }}
        >
          <div
            className="bg-white rounded-xl shadow-2xl p-6 max-w-sm w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-dark mb-2">Delete Task</h3>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to delete &ldquo;{task.title}&rdquo;? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                className="btn-secondary flex-1"
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="btn-danger flex-1"
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TaskCard;
