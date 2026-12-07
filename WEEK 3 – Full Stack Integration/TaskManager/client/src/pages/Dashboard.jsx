import { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate, useOutletContext } from 'react-router-dom';
import { taskService } from '../services/api';
import { toast } from 'react-hot-toast';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import StatsCard from '../components/StatsCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { Plus, Filter, Calendar, AlertCircle, RotateCcw } from 'lucide-react';

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const outletContext = useOutletContext() || {};
  const { searchQuery = '', setSearchQuery, refreshTrigger = 0 } = outletContext;

  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
    overdue: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  const searchParams = new URLSearchParams(location.search);
  const urlStatus = searchParams.get('status') || '';

  const [filters, setFilters] = useState({
    status: urlStatus,
    priority: '',
    search: searchQuery,
    sort: 'newest',
    overdue: false,
  });

  // Sync URL status param (from Sidebar links) into filters
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      status: urlStatus,
    }));
  }, [urlStatus]);

  // Sync Header search bar into filters
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      search: searchQuery,
    }));
  }, [searchQuery]);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      if (filters.search.trim()) params.search = filters.search.trim();
      if (filters.sort) params.sort = filters.sort;
      if (filters.overdue) params.overdue = 'true';

      const response = await taskService.getTasks(params);
      const data = response.data.data || [];
      setTasks(data);

      if (response.data.stats) {
        setStats(response.data.stats);
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to fetch tasks';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks, refreshTrigger]);

  const handleStatusFilterChange = (newStatus) => {
    setFilters((prev) => ({ ...prev, status: newStatus }));
    if (location.pathname === '/tasks') {
      navigate(newStatus ? `/tasks?status=${encodeURIComponent(newStatus)}` : '/tasks', {
        replace: true,
      });
    }
  };

  const handleSearchFilterChange = (value) => {
    setFilters((prev) => ({ ...prev, search: value }));
    if (setSearchQuery) setSearchQuery(value);
  };

  const clearFilters = () => {
    setFilters({
      status: '',
      priority: '',
      search: '',
      sort: 'newest',
      overdue: false,
    });
    if (setSearchQuery) setSearchQuery('');
    if (location.search) {
      navigate(location.pathname, { replace: true });
    }
  };

  const hasActiveFilters =
    Boolean(filters.status) ||
    Boolean(filters.priority) ||
    Boolean(filters.search.trim()) ||
    filters.overdue ||
    filters.sort !== 'newest';

  const pageTitle =
    location.pathname === '/tasks'
      ? filters.status
        ? `${filters.status} Tasks`
        : 'All Tasks'
      : 'Dashboard';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark">{pageTitle}</h1>
          <p className="text-sm text-gray-600">
            Track, filter, and manage your personal tasks
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCreateForm(true)}
          className="btn-primary gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          New Task
        </button>
      </div>

      <StatsCard stats={stats} />

      <div className="card !p-4 sm:!p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-dark">Filter &amp; Sort</span>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary-hover"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Clear Filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Search</label>
            <input
              type="text"
              value={filters.search}
              onChange={(e) => handleSearchFilterChange(e.target.value)}
              placeholder="Search by title..."
              className="input-field !py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Status</label>
            <select
              value={filters.status}
              onChange={(e) => handleStatusFilterChange(e.target.value)}
              className="select-field !py-2 text-sm"
            >
              <option value="">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Priority</label>
            <select
              value={filters.priority}
              onChange={(e) => setFilters((prev) => ({ ...prev, priority: e.target.value }))}
              className="select-field !py-2 text-sm"
            >
              <option value="">All Priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Sort By</label>
            <select
              value={filters.sort}
              onChange={(e) => setFilters((prev) => ({ ...prev, sort: e.target.value }))}
              className="select-field !py-2 text-sm"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="dueDate">Due Date (Soonest)</option>
              <option value="dueDateDesc">Due Date (Latest)</option>
            </select>
          </div>

          <div className="flex items-end pb-1">
            <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-gray-700 select-none">
              <input
                type="checkbox"
                checked={filters.overdue}
                onChange={(e) => setFilters((prev) => ({ ...prev, overdue: e.target.checked }))}
                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              Overdue Only
            </label>
          </div>
        </div>
      </div>

      {loading ? (
        <LoadingSkeleton />
      ) : error ? (
        <div className="card flex flex-col items-center justify-center py-14 text-center">
          <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mb-3">
            <AlertCircle className="w-6 h-6 text-red-500" />
          </div>
          <h3 className="text-base font-semibold text-dark">Could not load tasks</h3>
          <p className="text-sm text-gray-500 mt-1 mb-4">{error}</p>
          <button type="button" onClick={fetchTasks} className="btn-primary text-sm">
            Try Again
          </button>
        </div>
      ) : tasks.length === 0 ? (
        <div className="card flex flex-col items-center justify-center py-16 text-center">
          <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Calendar className="w-7 h-7 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-dark">No tasks found</h3>
          <p className="text-sm text-gray-500 mt-1 max-w-sm">
            {hasActiveFilters
              ? 'No tasks match your current filters. Try clearing or adjusting them.'
              : "You don't have any tasks yet. Create one to get started!"}
          </p>
          {hasActiveFilters ? (
            <button type="button" onClick={clearFilters} className="btn-secondary mt-4 text-sm">
              Clear Filters
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowCreateForm(true)}
              className="btn-primary mt-4 gap-2 text-sm"
            >
              <Plus className="w-4 h-4" /> Create First Task
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onDelete={fetchTasks}
              onStatusChange={fetchTasks}
              onEdit={(selectedTask) => setEditingTask(selectedTask)}
            />
          ))}
        </div>
      )}

      {showCreateForm && (
        <TaskForm onClose={() => setShowCreateForm(false)} onSave={fetchTasks} />
      )}

      {editingTask && (
        <TaskForm
          task={editingTask}
          onClose={() => setEditingTask(null)}
          onSave={fetchTasks}
        />
      )}
    </div>
  );
};

export default Dashboard;
