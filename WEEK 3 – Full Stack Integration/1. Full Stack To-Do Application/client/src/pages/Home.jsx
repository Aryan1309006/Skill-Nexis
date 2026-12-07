import { useEffect } from "react";
import {
  CheckCircle2,
  ArrowRight,
  CalendarDays,
  LayoutDashboard,
  ListTodo,
  ShieldCheck,
  Zap,
  Target,
  Check,
  Star,
  ChevronRight,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/Authcontext";

export default function Home() {
  const { user } = useAuth();
  const location = useLocation();
  const primaryDestination = user ? "/todo" : "/auth";

  useEffect(() => {
    if (location.hash === "#features") {
      const featuresEl = document.getElementById("features");
      featuresEl?.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.hash]);
  const features = [
    {
      icon: ListTodo,
      title: "Smart Task Management",
      description:
        "Create, organize and manage all your daily tasks in one simple place.",
    },
    {
      icon: CalendarDays,
      title: "Stay On Schedule",
      description:
        "Set deadlines and never miss an important task or commitment.",
    },
    {
      icon: Target,
      title: "Track Your Progress",
      description:
        "See your completed tasks and understand how productive your day is.",
    },
    {
      icon: ShieldCheck,
      title: "Private & Secure",
      description:
        "Your personal tasks stay organized and accessible to your account.",
    },
  ];

  const sampleTasks = [
    { title: "Complete React project", category: "Development", priority: "High", done: true },
    { title: "Study Data Structures", category: "Education", priority: "Medium", done: false },
    { title: "Read JavaScript docs", category: "Learning", priority: "Low", done: false },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 overflow-hidden">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-24 lg:pt-28 lg:pb-32 grid lg:grid-cols-2 gap-16 items-center">

        <div>
          <div className="inline-flex items-center gap-2 bg-violet-50 text-violet-700 rounded-full px-4 py-2 text-xs font-semibold mb-7">
            <Zap size={14} />
            YOUR PRODUCTIVITY PARTNER
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.12] tracking-tight">
            Make every day
            <span className="block text-violet-600">count.</span>
          </h1>

          <p className="text-lg text-slate-500 leading-relaxed mt-7 max-w-lg">
            Stop worrying about what to do next. Organize your tasks,
            manage your time and achieve your goals with TaskFlow.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-9">
            <Link to={primaryDestination} className="bg-violet-600 hover:bg-violet-700 text-white px-7 py-4 rounded-xl font-semibold shadow-xl shadow-violet-200 transition">
              {user ? "Open My Workspace" : "Get Started Free"} <ArrowRight className="inline ml-2" size={18} />
            </Link>

            {!user && (
              <Link to="/auth" className="border border-slate-200 hover:border-violet-300 px-7 py-4 rounded-xl font-semibold transition">
                Login / Register
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3 mt-9 text-sm text-slate-400">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-violet-200 border-2 border-white flex items-center justify-center text-violet-700 font-bold">T</div>
              <div className="w-8 h-8 rounded-full bg-pink-200 border-2 border-white flex items-center justify-center text-pink-700 font-bold">F</div>
              <div className="w-8 h-8 rounded-full bg-blue-200 border-2 border-white flex items-center justify-center text-blue-700 font-bold">+</div>
            </div>
            Simple, focused and easy to use.
          </div>
        </div>

        {/* PRODUCT PREVIEW */}
        <div className="relative">
          <div className="absolute -inset-8 bg-violet-100/70 blur-3xl rounded-full -z-10" />

          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl shadow-violet-100 p-5 sm:p-7">

            <div className="flex justify-between items-center mb-8">
              <div>
                <p className="text-xs text-slate-400">MONDAY, DECEMBER 7</p>
                <h3 className="text-xl font-bold mt-2">My Workspace</h3>
              </div>
              <div className="bg-violet-100 text-violet-600 p-3 rounded-xl">
                <LayoutDashboard size={21} />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-7">
              {[
                ["12", "Total"],
                ["08", "Done"],
                ["04", "Pending"],
              ].map(([number, label]) => (
                <div key={label} className="bg-slate-50 rounded-xl p-3">
                  <p className="text-2xl font-bold">{number}</p>
                  <p className="text-xs text-slate-400 mt-1">{label}</p>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center mb-4">
              <h4 className="font-bold">Today's Tasks</h4>
              <span className="text-xs text-violet-600 font-semibold">View all</span>
            </div>

            <div className="space-y-3">
              {sampleTasks.map((task) => (
                <div key={task.title} className="flex items-center gap-3 p-4 border border-slate-100 rounded-xl">
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                    task.done
                      ? "bg-green-500 border-green-500 text-white"
                      : "border-slate-300"
                  }`}>
                    {task.done && <Check size={13} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold ${task.done ? "line-through text-slate-400" : ""}`}>
                      {task.title}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">{task.category}</p>
                  </div>
                  <span className={`text-xs rounded-lg px-2 py-1 ${
                    task.priority === "High"
                      ? "bg-red-50 text-red-500"
                      : task.priority === "Medium"
                      ? "bg-yellow-50 text-yellow-600"
                      : "bg-green-50 text-green-600"
                  }`}>
                    {task.priority}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-violet-50 rounded-xl flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-violet-800">Keep going!</p>
                <p className="text-xs text-violet-500 mt-1">You're making progress.</p>
              </div>
              <div className="text-violet-600 font-bold text-xl">67%</div>
            </div>
          </div>

          <div className="absolute -bottom-7 -left-7 hidden sm:flex items-center gap-3 bg-white p-4 rounded-2xl shadow-xl border border-slate-100">
            <div className="bg-green-100 text-green-600 p-3 rounded-xl">
              <CheckCircle2 />
            </div>
            <div>
              <p className="text-sm font-bold">Task completed!</p>
              <p className="text-xs text-slate-400">Great job today.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST / BENEFITS */}
      <section className="border-y border-slate-100 bg-slate-50 py-7">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-x-12 gap-y-4 text-sm font-medium text-slate-500">
          <span><CheckCircle2 className="inline text-violet-600 mr-2" size={17}/> Easy to use</span>
          <span><ShieldCheck className="inline text-violet-600 mr-2" size={17}/> Your tasks, your space</span>
          <span><Zap className="inline text-violet-600 mr-2" size={17}/> Built for productivity</span>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-violet-600 text-sm font-bold uppercase tracking-widest">Features</p>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 tracking-tight">
            Everything you need to
            <span className="text-violet-600"> stay organized.</span>
          </h2>
          <p className="text-slate-500 mt-5 leading-relaxed">
            Simple tools that help you focus on what matters most.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="p-7 rounded-2xl border border-slate-100 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-50 transition">
                <div className="bg-violet-50 text-violet-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <Icon size={23} />
                </div>
                <h3 className="font-bold text-lg mt-6">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mt-3">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-violet-600 text-sm font-bold uppercase tracking-widest">How it works</p>
            <h2 className="text-4xl font-bold mt-4">Three simple steps.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              ["01", "Create your account", "Sign up and create your personal productivity workspace."],
              ["02", "Add your tasks", "Write down your tasks, choose priorities and set deadlines."],
              ["03", "Get things done", "Complete tasks, track your progress and achieve your goals."],
            ].map(([number, title, description]) => (
              <div key={number} className="bg-white rounded-2xl p-8 text-center border border-slate-100">
                <div className="text-4xl font-bold text-violet-200">{number}</div>
                <h3 className="font-bold text-xl mt-5">{title}</h3>
                <p className="text-sm text-slate-500 mt-3 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-24">
        <div className="bg-violet-600 rounded-3xl p-9 md:p-16 text-center text-white">
          <Star className="mx-auto mb-5" size={32} />
          <h2 className="text-3xl md:text-5xl font-bold">
            Your goals deserve your focus.
          </h2>
          <p className="text-violet-100 max-w-xl mx-auto mt-5 leading-relaxed">
            Start organizing your day today. Create your free account
            and take control of your tasks.
          </p>
          <Link to={primaryDestination} className="inline-flex items-center gap-2 mt-8 bg-white text-violet-700 px-7 py-4 rounded-xl font-bold hover:bg-violet-50 transition">
            {user ? "Go to My Tasks" : "Start for Free"} <ChevronRight size={19} />
          </Link>
        </div>
      </section>   
      
    </div>
  );
}
