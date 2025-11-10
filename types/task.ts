export type Tag = "Meeting" | "Review" | "Marketing" | "Design project";
export type Priority = "High" | "Medium" | "Low" | "None";

export interface Task {
  id: string;
  title: string;
  description?: string;
  tag: Tag;
  priority: Priority;
  time: string;
  date: string;
}
