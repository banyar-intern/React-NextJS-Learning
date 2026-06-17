async function handleResponse(response) {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "An unexpected network error occurred");
  }
  return data;
}

export async function registerUser(credentials) {
  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  return handleResponse(res);
}

export async function loginUser(credentials) {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  return handleResponse(res);
}

export async function logoutUser() {
  const res = await fetch("/api/auth/logout", {
    method: "POST",
  });
  return handleResponse(res);
}

export async function getTasks() {
  const res = await fetch("/api/tasks", {
    method: "GET",
    headers: { "Cache-Control": "no-cache" },
  });
  return handleResponse(res);
}

export async function createTask(taskData) {
  const res = await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(taskData),
  });
  return handleResponse(res);
}

export async function updateTask(taskId, taskData) {
  const res = await fetch(`/api/tasks/${taskId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(taskData),
  });
  return handleResponse(res);
}

export async function deleteTask(taskId) {
  const res = await fetch(`/api/tasks?id=${taskId}`, {
    method: "DELETE",
  });
  return handleResponse(res);
}
