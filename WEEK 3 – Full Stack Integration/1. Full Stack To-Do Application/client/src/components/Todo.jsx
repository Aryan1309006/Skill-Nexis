import { useState } from "react";

const Todo = ({ todo, onUpdate, onToggle, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description || "");

  const startEdit = () => {
    setTitle(todo.title);
    setDescription(todo.description || "");
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setTitle(todo.title);
    setDescription(todo.description || "");
    setIsEditing(false);
  };

  const handleUpdate = async (event) => {
    event.preventDefault();
    const updatedTitle = title.trim();
    if (!updatedTitle) return;

    setIsSaving(true);
    try {
      const updated = await onUpdate(todo._id, {
        title: updatedTitle,
        description: description.trim(),
      });
      if (updated) setIsEditing(false);
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggle = async (event) => {
    setIsSaving(true);
    try {
      await onToggle(todo._id, event.target.checked);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    setIsSaving(true);
    try {
      const deleted = await onDelete(todo._id);
      if (!deleted) setIsSaving(false);
    } catch {
      setIsSaving(false);
    }
  };

  if (isEditing) {
    return (
      <form onSubmit={handleUpdate} className="space-y-3 rounded-xl border border-violet-200 bg-white p-4">
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          aria-label="Task title"
          required
          className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
        />
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          aria-label="Task description"
          rows="3"
          className="w-full resize-y rounded-lg border border-slate-200 p-3 text-sm outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
        />
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={cancelEdit}
            disabled={isSaving}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving || !title.trim()}
            className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSaving ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    );
  }

  return (
    <article className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
      <input
        type="checkbox"
        checked={Boolean(todo.completed)}
        onChange={handleToggle}
        disabled={isSaving}
        aria-label={`Mark ${todo.title} ${todo.completed ? "incomplete" : "complete"}`}
        className="h-4 w-4 shrink-0 accent-violet-600"
      />
      <div className="min-w-0 flex-1">
        <h3 className={`break-words font-semibold ${todo.completed ? "text-slate-400 line-through" : "text-slate-800"}`}>
          {todo.title}
        </h3>
        {todo.description && (
          <p className="mt-1 whitespace-pre-wrap break-words text-sm text-slate-500">
            {todo.description}
          </p>
        )}
      </div>
      <div className="flex shrink-0 gap-2 sm:ml-auto">
        <button
          type="button"
          onClick={startEdit}
          disabled={isSaving}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={handleDelete}
          disabled={isSaving}
          className="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
        >
          {isSaving ? "Please wait..." : "Delete"}
        </button>
      </div>
    </article>
  );
};

export default Todo;
