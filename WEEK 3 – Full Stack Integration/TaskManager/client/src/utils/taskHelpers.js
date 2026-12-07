export const priorityColors = {
  Low: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Medium: 'bg-amber-50 text-amber-700 border-amber-200',
  High: 'bg-rose-50 text-rose-700 border-rose-200',
};

export const statusColors = {
  Pending: 'bg-gray-100 text-gray-700 border-gray-200',
  'In Progress': 'bg-blue-50 text-blue-700 border-blue-200',
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

export const isTaskOverdue = (task) => {
  if (!task?.dueDate || task.status === 'Completed') return false;
  const now = new Date();
  const startOfTodayUTC = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  return new Date(task.dueDate) < startOfTodayUTC;
};

export const formatDate = (dateValue) => {
  if (!dateValue) return '';
  return new Date(dateValue).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
};
