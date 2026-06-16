import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { taskSchema } from "@/lib/validations";

function getUserId(request) {
  const session = request.cookies.get("user_session")?.value;
  return session ? JSON.parse(session).id : null;
}

export async function GET(request) {
  const userId = getUserId(request);
  if (!userId)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [rows] = await pool.query(
    "SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC",
    [userId],
  );
  return NextResponse.json(rows);
}

export async function POST(request) {
  const userId = getUserId(request);
  if (!userId)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    const validation = taskSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.errors[0].message },
        { status: 400 },
      );
    }

    const { title, description } = validation.data;
    await pool.query(
      "INSERT INTO tasks (user_id, title, description) VALUES (?, ?, ?)",
      [userId, title, description],
    );

    return NextResponse.json({ message: "Task created" }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  const userId = getUserId(request);
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!userId)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await pool.query("DELETE FROM tasks WHERE id = ? AND user_id = ?", [
    id,
    userId,
  ]);
  return NextResponse.json({ message: "Task deleted" });
}
