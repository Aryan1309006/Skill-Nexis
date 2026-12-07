import { useState } from 'react'
import { CheckCircle2, Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/Authcontext'

const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const { user, loading, login, register, isSubmitting } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const redirectTo = location.state?.from?.pathname
    ? `${location.state.from.pathname}${location.state.from.search || ''}`
    : '/todo'

  if (!loading && user) {
    return <Navigate to={redirectTo} replace />
  }

  const changeMode = (signUp) => {
    setIsSignUp(signUp)
    setFeedback(null)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const email = String(formData.get('email') ?? '').trim()
    const password = String(formData.get('password') ?? '')
    const remember = formData.get('remember') === 'on'

    if (!email || !password.trim()) {
      setFeedback({ type: 'error', message: 'Please provide a valid email and password.' })
      return
    }

    const userData = { email, password }

    try {
      if (isSignUp) {
        const username = String(formData.get('username') ?? '').trim()
        if (!username) {
          setFeedback({ type: 'error', message: 'Username is required.' })
          return
        }
        await register({ ...userData, username })
        form.reset()
        setIsSignUp(false)
        setFeedback({ type: 'success', message: 'Your account was created. Sign in to continue.' })
      } else {
        await login(userData, { remember })
        navigate(redirectTo, { replace: true })
      }
    } catch (requestError) {
      setFeedback({
        type: 'error',
        message: requestError.response?.data?.message || 'Unable to complete your request. Please try again.',
      })
    }
  }

  return (
    <section className="relative flex min-h-[calc(100vh-9rem)] items-center justify-center overflow-hidden bg-slate-50 px-5 py-12">
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-violet-200/50 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-indigo-200/40 blur-3xl" />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60 md:grid-cols-2">
        <div className="hidden flex-col justify-between bg-violet-700 p-10 text-white md:flex lg:p-12">
          <div className="flex items-center gap-3 text-xl font-bold">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
              <CheckCircle2 size={25} />
            </span>
            TaskFlow.
          </div>
          <div className="py-12">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-violet-200">
              Make room for what matters
            </p>
            <h1 className="text-4xl font-bold leading-tight lg:text-5xl">
              A clearer day starts with a plan.
            </h1>
            <p className="mt-5 max-w-sm leading-relaxed text-violet-100">
              Keep your tasks in one place and take the next step at your own pace.
            </p>
          </div>
          <p className="text-sm text-violet-200">Simple, focused, and made for you.</p>
        </div>

        <div className="p-7 sm:p-10 lg:p-12">
          <div className="mb-8 md:hidden">
            <div className="flex items-center gap-2 text-xl font-bold text-slate-800">
              <CheckCircle2 className="text-violet-600" size={25} />
              Task<span className="text-violet-600">Flow.</span>
            </div>
          </div>

          <div className="mb-8">
            <p className="text-sm font-semibold text-violet-600">
              {isSignUp ? 'GET STARTED' : 'WELCOME BACK'}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              {isSignUp ? 'Create your account' : 'Sign in to TaskFlow'}
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              {isSignUp
                ? 'A few details are all you need to get started.'
                : 'Enter your details to continue to your workspace.'}
            </p>
          </div>

          <div className="mb-7 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => changeMode(false)}
              className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                !isSignUp ? 'bg-white text-violet-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => changeMode(true)}
              className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                isSignUp ? 'bg-white text-violet-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Create account
            </button>
          </div>

          {feedback && (
            <p
              role={feedback.type === 'error' ? 'alert' : 'status'}
              className={`mb-5 rounded-xl px-4 py-3 text-sm ${
                feedback.type === 'error'
                  ? 'bg-red-50 text-red-700'
                  : feedback.type === 'info'
                  ? 'bg-violet-50 text-violet-700'
                  : 'bg-green-50 text-green-700'
              }`}
            >
              {feedback.message}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {isSignUp && (
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">Username</span>
                <span className="relative block">
                  <UserRound className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    name="username"
                    autoComplete="username"
                    placeholder="Choose a username"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                    required
                  />
                </span>
              </label>
            )}

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">Email address</span>
              <span className="relative block">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                  required
                />
              </span>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">Password</span>
              <span className="relative block">
                <LockKeyhole className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-12 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </span>
            </label>

            {!isSignUp && (
              <div className="flex items-center justify-between gap-3 text-sm">
                <label className="flex items-center gap-2 text-slate-600">
                  <input
                    type="checkbox"
                    name="remember"
                    defaultChecked
                    className="h-4 w-4 rounded border-slate-300 accent-violet-600"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setFeedback({
                      type: 'info',
                      message: 'Self-service password reset is not configured yet. Please contact your administrator or register a new account.',
                    })
                  }
                  className="font-medium text-violet-600 hover:text-violet-700"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-violet-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700 focus:outline-none focus:ring-4 focus:ring-violet-200 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? 'Please wait...' : isSignUp ? 'Create account' : 'Sign in'}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-slate-500">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              type="button"
              onClick={() => changeMode(!isSignUp)}
              className="font-semibold text-violet-600 hover:text-violet-700"
            >
              {isSignUp ? 'Sign in' : 'Create one'}
            </button>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Auth
