import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock3,
  ListTodo,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'Focus on what matters',
    description: 'Keep your priorities clear and your next step easy to find.',
    color: 'bg-violet-100 text-violet-700',
  },
  {
    icon: Clock3,
    title: 'Stay ahead of deadlines',
    description: 'See what is coming up and make time for the important things.',
    color: 'bg-amber-100 text-amber-700',
  },
  {
    icon: ShieldCheck,
    title: 'A calmer way to plan',
    description: 'Bring your to-dos together in one simple, organized space.',
    color: 'bg-emerald-100 text-emerald-700',
  },
];

const Home = () => (
  <main className="min-h-screen overflow-hidden bg-[#fbfaf8] text-slate-900">
    <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
      <Link to="/" className="flex items-center gap-2.5" aria-label="Task Manager home">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white shadow-sm shadow-violet-200">
          <Check className="h-5 w-5" strokeWidth={3} />
        </span>
        <span className="text-lg font-bold tracking-tight">Task Manager</span>
      </Link>

      <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
        <a href="#features" className="text-sm font-medium text-slate-600 transition hover:text-violet-700">
          Why Task Manager
        </a>
        <a href="#how-it-works" className="text-sm font-medium text-slate-600 transition hover:text-violet-700">
          How it works
        </a>
      </nav>

      <div className="flex items-center gap-2 sm:gap-3">
        <Link to="/login" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white sm:px-4">
          Sign in
        </Link>
        <Link
          to="/register"
          className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700 sm:px-4"
        >
          Get started <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </header>

    <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 lg:px-12 lg:pb-28 lg:pt-20">
      <div className="relative z-10 max-w-xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wide text-violet-700 shadow-sm">
          <Sparkles className="h-3.5 w-3.5" />
          A little more focus, every day
        </div>
        <h1 className="text-[2.8rem] font-semibold leading-[1.08] tracking-[-0.055em] text-slate-900 sm:text-6xl lg:text-[4.25rem]">
          Your to-dos,
          <br />
          <span className="text-violet-600">under control.</span>
        </h1>
        <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
          Make a little space for your best work. Organize what needs doing, keep your priorities close, and enjoy the feeling of getting things done.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/register"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-200/70 transition hover:-translate-y-0.5 hover:bg-violet-700"
          >
            Create your free account <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#features"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-violet-200 hover:text-violet-700"
          >
            Take a look <ChevronRight className="h-4 w-4" />
          </a>
        </div>
        <div className="mt-8 flex items-center gap-2 text-sm text-slate-500">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          Simple to start. Easy to make your own.
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[590px] lg:ml-auto">
        <div className="absolute -right-10 -top-8 h-44 w-44 rounded-full bg-amber-100/70 blur-3xl" />
        <div className="absolute -bottom-10 -left-8 h-48 w-48 rounded-full bg-violet-200/70 blur-3xl" />
        <div className="relative rotate-[1deg] rounded-[1.6rem] border border-white bg-white p-3 shadow-[0_30px_90px_-28px_rgba(54,39,110,0.28)] sm:p-4">
          <div className="overflow-hidden rounded-[1.1rem] border border-slate-100 bg-[#f8f8fb]">
            <div className="flex items-center justify-between border-b border-slate-100 bg-white px-4 py-3.5 sm:px-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-white">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                <span className="text-sm font-bold text-slate-800">My workspace</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="hidden rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 sm:inline-flex">
                  Looking good
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-800">J</span>
              </div>
            </div>

            <div className="grid min-h-[350px] grid-cols-[118px_1fr] sm:min-h-[390px] sm:grid-cols-[150px_1fr]">
              <aside className="border-r border-slate-100 bg-white p-3 sm:p-4">
                <div className="mb-5 flex items-center gap-2 rounded-lg bg-violet-50 px-2.5 py-2 text-xs font-semibold text-violet-700">
                  <ListTodo className="h-4 w-4" /> My tasks
                </div>
                <p className="mb-2 px-2 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400 sm:text-[10px]">Workspace</p>
                <div className="space-y-1 text-[11px] font-medium text-slate-500 sm:text-xs">
                  <div className="flex items-center gap-2 rounded-lg px-2 py-2"><Circle className="h-3.5 w-3.5" /> Today</div>
                  <div className="flex items-center gap-2 rounded-lg px-2 py-2"><Clock3 className="h-3.5 w-3.5" /> Upcoming</div>
                </div>
                <div className="mt-8 rounded-xl bg-[#f8f5ff] p-3">
                  <Zap className="mb-2 h-4 w-4 text-violet-600" />
                  <p className="text-[10px] font-semibold leading-4 text-slate-700 sm:text-[11px]">One step at a time.</p>
                  <p className="mt-1 text-[9px] leading-4 text-slate-500 sm:text-[10px]">You’re making progress.</p>
                </div>
              </aside>

              <div className="p-4 sm:p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-medium text-slate-400 sm:text-xs">MONDAY, OCTOBER 14</p>
                    <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-800 sm:text-2xl">Good morning, Jamie</h2>
                    <p className="mt-1 text-[11px] text-slate-500 sm:text-xs">Here’s a little clarity for your day.</p>
                  </div>
                  <span className="hidden rounded-lg border border-slate-200 bg-white px-3 py-2 text-[10px] font-semibold text-slate-600 sm:inline-flex">+ Add task</span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-100 bg-white p-3 sm:p-4">
                    <p className="text-[10px] font-medium text-slate-500 sm:text-[11px]">Tasks for today</p>
                    <p className="mt-1 text-xl font-bold text-slate-800 sm:text-2xl">04 <span className="text-xs font-medium text-slate-400">tasks</span></p>
                  </div>
                  <div className="rounded-xl border border-slate-100 bg-white p-3 sm:p-4">
                    <p className="text-[10px] font-medium text-slate-500 sm:text-[11px]">Completed</p>
                    <p className="mt-1 text-xl font-bold text-emerald-600 sm:text-2xl">02 <span className="text-xs font-medium text-slate-400">done</span></p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-slate-100 bg-white p-3 sm:p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-800 sm:text-sm">Your priorities</h3>
                    <span className="text-[10px] font-semibold text-violet-600">View all</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5 rounded-lg px-1 py-2 sm:gap-3">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                      <span className="flex-1 truncate text-[10px] text-slate-400 line-through sm:text-xs">Review the project brief</span>
                      <span className="rounded-md bg-emerald-50 px-1.5 py-1 text-[9px] font-semibold text-emerald-700">Done</span>
                    </div>
                    <div className="flex items-center gap-2.5 rounded-lg bg-violet-50/60 px-1 py-2 sm:gap-3">
                      <Circle className="h-4 w-4 shrink-0 text-violet-500" />
                      <span className="flex-1 truncate text-[10px] font-medium text-slate-700 sm:text-xs">Plan the week ahead</span>
                      <span className="rounded-md bg-amber-50 px-1.5 py-1 text-[9px] font-semibold text-amber-700">Today</span>
                    </div>
                    <div className="flex items-center gap-2.5 rounded-lg px-1 py-2 sm:gap-3">
                      <Circle className="h-4 w-4 shrink-0 text-slate-300" />
                      <span className="flex-1 truncate text-[10px] font-medium text-slate-700 sm:text-xs">Send design updates</span>
                      <span className="rounded-md bg-violet-50 px-1.5 py-1 text-[9px] font-semibold text-violet-700">High</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute -bottom-5 -left-5 hidden items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-lg shadow-slate-200/60 sm:flex">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700"><CheckCircle2 className="h-4 w-4" /></span>
          <span><span className="block text-xs font-bold text-slate-800">Nice work!</span><span className="block text-[10px] text-slate-500">A little progress adds up.</span></span>
        </div>
      </div>
    </section>

    <section id="features" className="border-y border-slate-100 bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div id="how-it-works" className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-600">A simpler way to get things done</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Less juggling. More doing.</h2>
          <p className="mt-4 text-sm leading-6 text-slate-500 sm:text-base">Everything you need to bring a little order to the busy days.</p>
        </div>
        <div className="mt-11 grid gap-4 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description, color }) => (
            <article key={title} className="rounded-2xl border border-slate-100 bg-[#fcfbfa] p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-100">
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-base font-bold text-slate-800">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-3xl bg-violet-600 px-7 py-10 text-center sm:px-12 sm:py-12 md:flex-row md:text-left">
        <div>
          <p className="text-sm font-semibold text-violet-200">A fresh start is one click away</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Ready to feel on top of it?</h2>
        </div>
        <Link to="/register" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-violet-700 transition hover:bg-violet-50">
          Get started for free <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <footer className="mx-auto max-w-7xl pt-8 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Task Manager. A little more focus, every day.
      </footer>
    </section>
  </main>
);

export default Home;
