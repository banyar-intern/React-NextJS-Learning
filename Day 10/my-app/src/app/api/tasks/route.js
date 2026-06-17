import { NextResponse } from "next/server";
import { taskSchema } from "@/lib/validations/tasks";
import {
  getTasksService,
  createTaskService,
  deleteTaskService,
} from "@/services/task.service";

function getUserId(request) {
  const session = request.cookies.get("user_session")?.value;
  return session ? JSON.parse(session).id : null;
}

export async function GET(request) {
  const userId = getUserId(request);
  if (!userId)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const tasks = await getTasksService();
    const userTasks = tasks.filter((task) => task.user_id === userId);
    return NextResponse.json(userTasks, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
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
    const newTask = await createTaskService({
      title,
      description,
      userId,
    });

    return NextResponse.json(
      { message: "Task created", tasks: newTask },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  const userId = getUserId(request);
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  try {
    await deleteTaskService(id);
    return NextResponse.json({ message: "Task deleted" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
