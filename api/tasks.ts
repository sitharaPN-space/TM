import { Task } from "@/types";
import { todoClient } from "./client";

export async function fetchTasks(limit = 20): Promise<Task[]> {
  const res = await todoClient.get(`/todos?_limit=${limit}`);
  // JSONPlaceholder returns: { userId, id, title, completed }
  return res.data.map((t: any, i: number) => ({
    id: t.id,
    title: t.title,
    completed: !!t.completed,
    dueDate: new Date(Date.now() + i * 86400000).toISOString(), // fake future dates
    category: ["Work", "Personal", "Study"][i % 3], // fake categories
    timeToComplete: (i + 1) * 30, // fake times in minutes
  })) as Task[];
}

export async function createTask(task: Task) {
  const res = await todoClient.post("/todos", task);
  return {
    ...task,
    id: res.data.id || Math.floor(Math.random() * 10000), // fallback for mock
  };
}

export async function updateTask(task: Task) {
  const res = await todoClient.put(`/todos/${task.id}`, task);
  return res.data;
}

export async function deleteTask(id: number) {
  const res = await todoClient.delete(`/todos/${id}`);
  return res.data;
}
