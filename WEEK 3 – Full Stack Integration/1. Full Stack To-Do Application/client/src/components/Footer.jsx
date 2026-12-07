import { CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/Authcontext'

export const Footer = () => {
  const { user } = useAuth()

  return (
    <footer className="border-t border-slate-100 bg-white py-9">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-5">
        <div className="flex items-center gap-2 font-bold text-xl">
          <CheckCircle2 className="text-violet-600" />
          TaskFlow.
        </div>
        <p className="text-sm text-slate-400">
          © 2026 TaskFlow. All rights reserved.
        </p>
        <div className="flex gap-6 text-sm text-slate-500">
          <Link to="/#features" className="hover:text-violet-600">Features</Link>
          {user ? (
            <Link to="/todo" className="hover:text-violet-600">My Tasks</Link>
          ) : (
            <Link to="/auth" className="hover:text-violet-600">Login / Register</Link>
          )}
        </div>
      </div>
    </footer>
  )
}
