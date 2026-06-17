"use client";
import { useState, useEffect } from "react";
import { Plus, Trash2, LogOut, Edit2, X } from "lucide-react";
import {
  getTasks,
  createTask,
  deleteTask,
  updateTask,
  logoutUser,
} from "@/lib/api";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const router = useRouter();

  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError("Could not load your tasks.");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (editingId) {
        await updateTask(editingId, { title, description });
        setEditingId(null);
      } else {
        await createTask({ title, description });
      }

      setTitle("");
      setDescription("");
      fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setTitle(task.title);
    setDescription(task.description || "");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setDescription("");
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      if (editingId === id) cancelEdit();
      fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
      router.push("/login");
      router.refresh();
    } catch (err) {
      setError("Failed to logout.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <nav className="border-b border-slate-200 bg-white px-6 py-4 flex justify-between items-center shadow-sm">
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">
          TaskWorkspace
        </h1>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition"
        >
          <LogOut size={16} /> Logout
        </button>
      </nav>

      <main className="max-w-5xl mx-auto p-6 grid md:grid-cols-3 gap-8 mt-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-fit">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-slate-900">
              {editingId ? "Edit Active Task" : "Create New Task"}
            </h2>
            {editingId && (
              <button
                onClick={cancelEdit}
                className="text-slate-400 hover:text-slate-600 flex items-center gap-1 text-xs font-medium"
              >
                <X size={14} /> Cancel
              </button>
            )}
          </div>

          {error && (
            <p className="text-xs text-red-500 mb-2 font-medium">{error}</p>
          )}

          <form onSubmit={handleAddTask} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full mt-1 px-4 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                placeholder="Task name..."
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="3"
                className="w-full mt-1 px-4 py-2 text-sm border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                placeholder="Details..."
              ></textarea>
            </div>
            <button
              type="submit"
              className={`w-full rounded-xl py-2.5 text-sm font-semibold flex items-center justify-center gap-2 transition shadow-lg ${
                editingId
                  ? "bg-amber-500 hover:bg-amber-600 text-white shadow-amber-500/10"
                  : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/10"
              }`}
            >
              {editingId ? <Edit2 size={16} /> : <Plus size={16} />}
              {editingId ? "Save Updates" : "Add Task"}
            </button>
          </form>
        </div>

        <div className="md:col-span-2 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            Your Active Tasks ({tasks.length})
          </h2>
          {tasks.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl bg-white text-slate-400 text-sm">
              No tasks found. Create one to get started!
            </div>
          ) : (
            <div className="grid gap-4">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`bg-white p-5 rounded-2xl border shadow-sm flex justify-between items-start hover:shadow-md transition ${
                    editingId === task.id
                      ? "border-amber-400 ring-2 ring-amber-100"
                      : "border-slate-200"
                  }`}
                >
                  <div className="flex-1 mr-4">
                    <h3 className="font-semibold text-slate-900">
                      {task.title}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1 whitespace-pre-line">
                      {task.description || "No description provided."}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => startEdit(task)}
                      className="text-slate-400 hover:text-amber-500 p-1 rounded-lg hover:bg-slate-50 transition"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="text-slate-400 hover:text-red-500 p-1 rounded-lg hover:bg-slate-50 transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
