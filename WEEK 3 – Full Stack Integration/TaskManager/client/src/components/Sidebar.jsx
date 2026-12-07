import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  List,
  CheckCircle2,
  Clock,
  Loader2,
  LogOut,
  X,
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', matchStatus: null },
  { name: 'All Tasks', icon: List, path: '/tasks', matchStatus: '' },
  { name: 'Pending', icon: Clock, path: '/tasks?status=Pending', matchStatus: 'Pending' },
  { name: 'In Progress', icon: Loader2, path: '/tasks?status=In%20Progress', matchStatus: 'In Progress' },
  { name: 'Completed', icon: CheckCircle2, path: '/tasks?status=Completed', matchStatus: 'Completed' },
];

const Sidebar = ({ open, onClose }) => {
  const location = useLocation();
  const { logout } = useAuth();
  const searchParams = new URLSearchParams(location.search);
  const currentStatus = searchParams.get('status') || '';

  const isItemActive = (item) => {
    if (item.path === '/dashboard') {
      return location.pathname === '/dashboard';
    }
    if (location.pathname !== '/tasks') return false;
    return currentStatus === item.matchStatus;
  };

  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200 z-40 flex flex-col justify-between transform transition-transform duration-300 ease-in-out ${
          open ? 'translate-x-0' : '-translate-x-full'
        } lg:relative lg:translate-x-0 lg:shadow-sm`}
      >
        <div>
          <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
            <Link to="/dashboard" onClick={onClose} className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-sm">
                TM
              </div>
              <span className="font-bold text-lg tracking-tight text-dark">TaskManager</span>
            </Link>
            <button
              type="button"
              aria-label="Close sidebar"
              className="lg:hidden p-1.5 text-gray-500 hover:text-dark rounded-lg hover:bg-gray-100"
              onClick={onClose}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const active = isItemActive(item);
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={onClose}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-indigo-50 text-primary'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-dark'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-gray-200">
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
