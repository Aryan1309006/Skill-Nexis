import { List, Clock, Loader2, CheckCircle2, AlertTriangle } from 'lucide-react';

const statItems = [
  {
    key: 'total',
    title: 'Total Tasks',
    icon: List,
    color: 'bg-indigo-100 text-indigo-600',
  },
  {
    key: 'pending',
    title: 'Pending',
    icon: Clock,
    color: 'bg-amber-100 text-amber-600',
  },
  {
    key: 'inProgress',
    title: 'In Progress',
    icon: Loader2,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    key: 'completed',
    title: 'Completed',
    icon: CheckCircle2,
    color: 'bg-emerald-100 text-emerald-600',
  },
  {
    key: 'overdue',
    title: 'Overdue',
    icon: AlertTriangle,
    color: 'bg-rose-100 text-rose-600',
  },
];

const StatsCard = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {statItems.map((stat) => {
        const value = stats?.[stat.key] ?? 0;
        const Icon = stat.icon;
        return (
          <div key={stat.key} className="card !p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {stat.title}
                </p>
                <p className="text-2xl font-bold text-dark mt-1">{value}</p>
              </div>
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${stat.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCard;
