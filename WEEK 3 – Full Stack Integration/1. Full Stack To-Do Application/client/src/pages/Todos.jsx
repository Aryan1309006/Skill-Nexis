import { useState } from "react";
import Todo from "../components/Todo";
import { useTodos } from "../context/TodoContext";

const getErrorMessage = (requestError) =>
  requestError?.response?.data?.message ||
  requestError?.message ||
  "Unable to complete the request. Please try again.";

const Todos = () => {
  const {
    todos,
    loading,
    error,
    fetchTodos,
    addTodo,
    updateTodo,
    updateTodoStatus,
    deleteTodo,
  } = useTodos();
  const [isAdding, setIsAdding] = useState(false);
  const [actionError, setActionError] = useState(null);

  const handleAddTodo = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const title = String(formData.get("title") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();

    if (!title) {
      setActionError("Task title is required.");
      return;
    }

    setIsAdding(true);
    setActionError(null);
    try {
      await addTodo({
        title,
        description,
      });
      form.reset();
    } catch (requestError) {
      setActionError(getErrorMessage(requestError));
    } finally {
      setIsAdding(false);
    }
  };

  const runTodoAction = async (action) => {
    setActionError(null);
    try {
      await action();
      return true;
    } catch (requestError) {
      setActionError(getErrorMessage(requestError));
      return false;
    }
  };

  const visibleError = actionError || (error && getErrorMessage(error));

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-8 px-5 py-12">
      <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-800">Create a New Task</h1>
          <p className="mt-1 text-sm text-slate-500">
            Add your task and stay organized.
          </p>
        </div>

        <form onSubmit={handleAddTodo} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="title" className="text-sm font-semibold text-slate-700">
              Task Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              placeholder="e.g. Complete React project"
              required
              className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="description" className="text-sm font-semibold text-slate-700">
              Description
              <span className="ml-2 font-normal text-slate-400">(Optional)</span>
            </label>
            <textarea
              id="description"
              rows="3"
              name="description"
              placeholder="Write a few details about your task..."
              className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
            />
          </div>

          <button
            type="submit"
            disabled={isAdding}
            className="h-12 rounded-xl bg-violet-600 px-6 font-semibold text-white shadow-lg shadow-violet-600/20 transition-all hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isAdding ? "Adding task..." : "+ Add Task"}
          </button>
        </form>
      </div>

      <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-slate-800">Your Tasks</h2>
          {!loading && (
            <span className="rounded-full bg-violet-50 px-3 py-1 text-sm font-semibold text-violet-700">
              {todos.length}
            </span>
          )}
        </div>

        {visibleError && (
          <p role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {visibleError}
          </p>
        )}

        {loading ? (
          <p role="status" className="py-8 text-center text-sm text-slate-500">
            Loading your tasks...
          </p>
        ) : error && todos.length === 0 ? (
          <div className="py-8 text-center">
            <button
              type="button"
              onClick={() => fetchTodos().catch(() => {})}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Retry loading tasks
            </button>
          </div>
        ) : todos.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No tasks yet. Add one above to get started.
          </p>
        ) : (
          <ul className="space-y-3">
            {todos.map((todo) => (
              <li key={todo._id}>
                <Todo
                  todo={todo}
                  onUpdate={(id, data) =>
                    runTodoAction(() => updateTodo(id, data))
                  }
                  onToggle={(id, completed) =>
                    runTodoAction(() => updateTodoStatus(id, completed))
                  }
                  onDelete={(id) => runTodoAction(() => deleteTodo(id))}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default Todos;
