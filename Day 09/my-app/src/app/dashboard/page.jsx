"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, LogOut } from "lucide-react";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const fetchTasks = async () => {
    const res = await fetch("/api/tasks");
    if (res.ok) setTasks(await res.json());
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });

    const data = await res.json();
    if (res.ok) {
      setTitle("");
      setDescription("");
      fetchTasks();
    } else {
      setError(data.error);
    }
  };

  const handleDelete = async (id) => {
    await fetch(`/api/tasks?id=${id}`, { method: "DELETE" });
    fetchTasks();
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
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
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            Create New Task
          </h2>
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
              className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-2.5 text-sm font-semibold flex items-center justify-center gap-2 transition shadow-lg shadow-blue-600/10"
            >
              <Plus size={16} /> Add Task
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
                  className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-start hover:shadow-md transition"
                >
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {task.title}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1 whitespace-pre-line">
                      {task.description || "No description provided."}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(task.id)}
                    className="text-slate-400 hover:text-red-500 p-1 rounded-lg hover:bg-slate-50 transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
