
export type BackendTag = "MEETING" | "REVIEW" | "MARKETING" | "DESIGN_PROJECT";
export type BackendPriority = "HIGH" | "MEDIUM" | "LOW" | "NONE";

export interface BackendTask {
  id: string;
  title: string;
  description?: string;
  tag: BackendTag;
  priority: BackendPriority;
  time: string; 
  date: string; 
  createdAt: string;
}

export interface CreateTaskRequest {
  title: string;
  description?: string;
  tag: BackendTag;
  priority: BackendPriority;
  time: string; 
  date: string; 
}

export interface GetTasksParams {
  search?: string;
  tag?: BackendTag;
  priority?: BackendPriority;
  date?: string; 
  page?: number;
  limit?: number;
}

export interface GetTasksResponse {
  tasks: BackendTask[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

