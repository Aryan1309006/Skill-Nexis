import { NavLink, useNavigate } from "react-router-dom";
import { CheckCircle2, LogOut } from "lucide-react";
import { useAuth } from "../context/Authcontext";

const Navbar = () => {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const profileInitial = user?.username?.trim()?.charAt(0)?.toUpperCase() || "?";

  const handleLogout = () => {
    logout();
    navigate("/auth", { replace: true });
  };

  return (
    <nav className="bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <NavLink
          to="/"
          end
          className="flex items-center gap-2 text-xl font-bold text-slate-800"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white">
            <CheckCircle2 size={20} />
          </span>
          Task<span className="text-violet-600">Flow.</span>
        </NavLink>
        <div className="flex items-center gap-3 sm:gap-6">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `font-medium transition-colors hover:text-indigo-600 ${
                isActive ? "text-indigo-600" : "text-slate-600"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/todo"
            end
            className={({ isActive }) =>
              `font-medium transition-colors hover:text-indigo-600 ${
                isActive ? "text-indigo-600" : "text-slate-600"
              }`
            }
          >
            Todos
          </NavLink>
          {loading ? (
            <span
              aria-label="Loading profile"
              className="h-9 w-9 animate-pulse rounded-full bg-slate-100"
            />
          ) : user ? (
            <div className="flex items-center gap-3">
              <NavLink
                to="/todo"
                aria-label={`${user.username} profile`}
                title={user.username}
                className="flex items-center gap-2 rounded-full font-medium text-slate-700 transition-colors hover:text-violet-700"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700">
                  {profileInitial}
                </span>
                <span className="hidden max-w-32 truncate sm:inline">{user.username}</span>
              </NavLink>
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Log out"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              >
                <LogOut size={15} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <NavLink
              to="/auth"
              className={({ isActive }) =>
                `font-medium transition-colors hover:text-indigo-600 ${
                  isActive ? "text-indigo-600" : "text-slate-600"
                }`
              }
            >
              Register/Login
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
