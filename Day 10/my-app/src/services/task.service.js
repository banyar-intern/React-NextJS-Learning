import {
  getTasksRepo,
  getTaskByIdRepo,
  createTaskRepo,
  updateTaskRepo,
  deleteTaskRepo,
} from "@/repositories/task.repo";

export async function getTasksService() {
  return await getTasksRepo();
}

export async function getTaskByIdService(id) {
  const task = await getTaskByIdRepo(id);
  if (!task) {
    throw new Error("Task not found");
  }
  return task;
}

export async function createTaskService(data) {
  if (!data.title || data.title.trim() === "") {
    throw new Error("Task title is required");
  }

  const result = await createTaskRepo({
    title: data.title.trim(),
    description: data.description ? data.description.trim() : "",
    userId: data.userId,
  });

  return { id: result.insertId, ...data };
}

export async function updateTaskService(id, data) {
  const existingTask = await getTaskByIdRepo(id);
  if (!existingTask) {
    throw new Error("Task not found or already deleted");
  }

  const updatedData = {
    title: data.title !== undefined ? data.title.trim() : existingTask.title,
    description:
      data.description !== undefined
        ? data.description.trim()
        : existingTask.description,
  };

  if (!updatedData.title) {
    throw new Error("Task title cannot be empty");
  }

  await updateTaskRepo(id, updatedData);
  return { id, ...updatedData };
}

export async function deleteTaskService(id) {
  const existingTask = await getTaskByIdRepo(id);
  if (!existingTask) {
    throw new Error("Task not found");
  }

  await deleteTaskRepo(id);
  return { success: true, message: "Task deleted successfully" };
}
