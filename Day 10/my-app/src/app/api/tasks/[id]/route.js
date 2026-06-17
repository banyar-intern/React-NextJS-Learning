import { NextResponse } from "next/server";
import { updateTaskService } from "@/services/task.service";
import { taskSchema } from "@/lib/validations/tasks";

function getUserId(request) {
  const session = request.cookies.get("user_session")?.value;
  return session ? JSON.parse(session).id : null;
}

export async function PUT(request, { params }) {
  const userId = getUserId(request);
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const body = await request.json();

    const validation = taskSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.errors[0].message },
        { status: 400 },
      );
    }

    const updatedTask = await updateTaskService(id, validation.data);
    return NextResponse.json(
      { message: "Task updated", task: updatedTask },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
