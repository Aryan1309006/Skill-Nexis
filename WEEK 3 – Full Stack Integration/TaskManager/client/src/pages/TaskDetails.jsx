import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { taskService } from '../services/api';
import { toast } from 'react-hot-toast';
import TaskForm from '../components/TaskForm';
import { Edit2, Trash2, ArrowLeft, Calendar, AlertTriangle } from 'lucide-react';
import { priorityColors, statusColors, isTaskOverdue, formatDate } from '../utils/taskHelpers';

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const fetchTask = useCallback(async () => {
    try {
      const response = await taskService.getTask(id);
      setTask(response.data.data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load task');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  }, [id, navigate]);

  const handleStatusUpdate = async (newStatus) => {
    if (newStatus === task?.status) return;
    setUpdatingStatus(true);
    try {
      await taskService.updateTaskStatus(id, newStatus);
      toast.success(`Task marked as ${newStatus}`);
      fetchTask();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update status');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await taskService.deleteTask(id);
      toast.success('Task deleted successfully');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete task');
      setDeleting(false);
    }
  };

  useEffect(() => {
    fetchTask();
  }, [fetchTask]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-gray-500 font-medium">
        Loading task details...
      </div>
    );
  }
  if (!task) return null;

  const overdue = isTaskOverdue(task);
  const statuses = ['Pending', 'In Progress', 'Completed'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-hover mb-3"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </button>
          <h1 className="text-2xl font-bold text-dark">{task.title}</h1>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="btn-secondary !px-4 !py-2 gap-2 text-sm"
          >
            <Edit2 className="w-4 h-4" />
            Edit
          </button>
          <button
            type="button"
            onClick={() => setShowDeleteConfirm(true)}
            className="btn-danger !px-4 !py-2 gap-2 text-sm"
          >
            <Trash2 className="w-4 h-4" />
            Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card space-y-6">
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Description
            </h3>
            <p className="text-gray-700 whitespace-pre-line leading-relaxed">
              {task.description || 'No description provided'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Priority
              </h3>
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${
                  priorityColors[task.priority] || priorityColors.Medium
                }`}
              >
                {task.priority}
              </span>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Due Date
              </h3>
              {task.dueDate ? (
                <div
                  className={`inline-flex items-center gap-2 text-sm font-medium ${
                    overdue ? 'text-red-600' : 'text-gray-700'
                  }`}
                >
                  {overdue ? (
                    <AlertTriangle className="w-4 h-4" />
                  ) : (
                    <Calendar className="w-4 h-4" />
                  )}
                  <span>
                    {formatDate(task.dueDate)}
                    {overdue && ' (Overdue)'}
                  </span>
                </div>
              ) : (
                <span className="text-sm text-gray-400">No due date set</span>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Status
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              {statuses.map((statusOption) => {
                const isCurrent = task.status === statusOption;
                return (
                  <button
                    key={statusOption}
                    type="button"
                    disabled={updatingStatus || isCurrent}
                    onClick={() => handleStatusUpdate(statusOption)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      isCurrent
                        ? `${statusColors[statusOption]} ring-2 ring-primary/30`
                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {statusOption}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="card h-fit">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
            Task Information
          </h3>
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="text-gray-500">Created</span>
              <span className="font-medium text-dark">
                {new Date(task.createdAt).toLocaleDateString()}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-gray-500">Last Updated</span>
              <span className="font-medium text-dark">
                {new Date(task.updatedAt).toLocaleDateString()}
              </span>
            </div>
            <div className="flex flex-col gap-1 pt-2 border-t border-gray-100">
              <span className="text-gray-500">Task ID</span>
              <span className="text-xs text-gray-400 font-mono break-all">{task._id}</span>
            </div>
          </div>
        </div>
      </div>

      {showForm && (
        <TaskForm task={task} onClose={() => setShowForm(false)} onSave={fetchTask} />
      )}

      {showDeleteConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setShowDeleteConfirm(false)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl p-6 max-w-sm w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-dark mb-2">Delete Task</h3>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to delete this task? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                disabled={deleting}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="btn-danger flex-1"
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskDetails;
