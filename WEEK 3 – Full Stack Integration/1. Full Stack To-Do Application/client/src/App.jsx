import { Link, Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Auth from './pages/Auth'
import { Footer } from './components/Footer'
import ProtectedRoute from './lib/Protected.jsx'
import Todos from './pages/Todos.jsx'
import { TodoProvider } from './context/TodoContext.jsx'

const NotFound = () => (
  <section className="mx-auto flex max-w-xl flex-col items-center justify-center px-6 py-24 text-center">
    <p className="text-sm font-bold uppercase tracking-widest text-violet-600">404</p>
    <h1 className="mt-3 text-3xl font-bold text-slate-900">Page not found</h1>
    <p className="mt-3 text-sm text-slate-500">
      The page you are looking for does not exist or may have moved.
    </p>
    <Link
      to="/"
      className="mt-6 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
    >
      Back to Home
    </Link>
  </section>
)

const App = () => {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/todos" element={<Navigate to="/todo" replace />} />
          <Route
            path="/todo"
            element={
              <ProtectedRoute>
                <TodoProvider>
                  <Todos />
                </TodoProvider>
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App