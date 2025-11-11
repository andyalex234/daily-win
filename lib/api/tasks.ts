import { Tag, Priority } from "@/types/task";
import {
  CreateTaskRequest,
  GetTasksParams,
  GetTasksResponse,
  BackendTask,
} from "./types";
import {
  tagToBackend,
  priorityToBackend,
  timeToBackend,
  dateToBackend,
} from "./converters";

const API_BASE_URL = "http://localhost:4000/api";

// Create a new task
export async function createTask(
  task: {
    title: string;
    description?: string;
    tag: Tag;
    priority: Priority;
    time: string;
    date: string;
  }
): Promise<BackendTask> {
  const requestBody: CreateTaskRequest = {
    title: task.title,
    description: task.description,
    tag: tagToBackend(task.tag),
    priority: priorityToBackend(task.priority),
    time: timeToBackend(task.time),
    date: dateToBackend(task.date),
  };

  const response = await fetch(`${API_BASE_URL}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to create task: ${error}`);
  }

  return response.json();
}

// Get tasks with optional filters
export async function getTasks(
  params: {
    search?: string;
    tag?: Tag | "All";
    priority?: Priority;
    date?: string;
    page?: number;
    limit?: number;
  } = {}
): Promise<GetTasksResponse> {
  const queryParams: GetTasksParams = {
    page: params.page || 1,
    limit: params.limit || 10,
  };

  if (params.search) {
    queryParams.search = params.search;
  }

  if (params.tag && params.tag !== "All") {
    queryParams.tag = tagToBackend(params.tag);
  }

  if (params.priority) {
    queryParams.priority = priorityToBackend(params.priority);
  }

  if (params.date) {
    queryParams.date = dateToBackend(params.date);
  }

  const queryString = new URLSearchParams(
    Object.entries(queryParams).reduce((acc, [key, value]) => {
      if (value !== undefined) {
        acc[key] = String(value);
      }
      return acc;
    }, {} as Record<string, string>)
  ).toString();

  const response = await fetch(`${API_BASE_URL}/tasks?${queryString}`);

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to fetch tasks: ${error}`);
  }

  return response.json();
}

