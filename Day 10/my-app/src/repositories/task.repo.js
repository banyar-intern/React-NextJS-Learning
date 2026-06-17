import pool from "@/lib/db";

export async function getTasksRepo() {
  const [rows] = await pool.query(
    "SELECT * FROM tasks ORDER BY created_at DESC",
  );
  return rows;
}

export async function getTaskByIdRepo(id) {
  const [rows] = await pool.query(
    "SELECT * FROM tasks WHERE id = ? ORDER BY created_at DESC",
    [id],
  );
  return rows[0] ?? null;
}

export async function createTaskRepo(data) {
  const { title, description, userId } = data;
  const [result] = await pool.query(
    "INSERT INTO tasks (title, description, user_id) VALUES (?, ?, ?)",
    [title, description, userId],
  );
  return result;
}

export async function updateTaskRepo(id, data) {
  const { title, description } = data;
  await pool.query("UPDATE tasks SET title = ?, description = ? WHERE id = ?", [
    title,
    description,
    id,
  ]);
}

export async function deleteTaskRepo(id) {
  await pool.query("DELETE FROM tasks WHERE id = ?", [id]);
}
