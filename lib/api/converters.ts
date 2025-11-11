import { Tag, Priority, Task } from "@/types/task";
import { BackendTag, BackendPriority, BackendTask } from "./types";

// Convert frontend Tag to backend Tag
export function tagToBackend(tag: Tag): BackendTag {
  const mapping: Record<Tag, BackendTag> = {
    Meeting: "MEETING",
    Review: "REVIEW",
    Marketing: "MARKETING",
    "Design project": "DESIGN_PROJECT",
  };
  return mapping[tag];
}

// Convert backend Tag to frontend Tag
export function tagFromBackend(tag: BackendTag): Tag {
  const mapping: Record<BackendTag, Tag> = {
    MEETING: "Meeting",
    REVIEW: "Review",
    MARKETING: "Marketing",
    DESIGN_PROJECT: "Design project",
  };
  return mapping[tag];
}

// Convert frontend Priority to backend Priority
export function priorityToBackend(priority: Priority): BackendPriority {
  const mapping: Record<Priority, BackendPriority> = {
    High: "HIGH",
    Medium: "MEDIUM",
    Low: "LOW",
    None: "NONE",
  };
  return mapping[priority];
}

// Convert backend Priority to frontend Priority
export function priorityFromBackend(priority: BackendPriority): Priority {
  const mapping: Record<BackendPriority, Priority> = {
    HIGH: "High",
    MEDIUM: "Medium",
    LOW: "Low",
    NONE: "None",
  };
  return mapping[priority];
}

// Convert time from "9:00 am" format to "09:00" format
export function timeToBackend(time: string): string {
  // Check if it's already in 24-hour format (HH:mm)
  if (/^\d{2}:\d{2}$/.test(time)) {
    return time;
  }

  // Parse 12-hour format (e.g., "9:00 am", "3:00 pm")
  const match = time.match(/(\d+):(\d+)\s*(am|pm)/i);
  if (!match) {
    // If parsing fails, try to return as-is or use current time
    return new Date().toTimeString().slice(0, 5);
  }

  let hours = parseInt(match[1], 10);
  const minutes = match[2];
  const period = match[3].toLowerCase();

  if (period === "pm" && hours !== 12) {
    hours += 12;
  } else if (period === "am" && hours === 12) {
    hours = 0;
  }

  return `${hours.toString().padStart(2, "0")}:${minutes}`;
}

// Convert time from "09:00" format to "9:00 am" format
export function timeFromBackend(time: string): string {
  // Parse 24-hour format (HH:mm)
  const match = time.match(/(\d{2}):(\d{2})/);
  if (!match) {
    return time;
  }

  let hours = parseInt(match[1], 10);
  const minutes = match[2];
  const period = hours >= 12 ? "pm" : "am";

  if (hours === 0) {
    hours = 12;
  } else if (hours > 12) {
    hours -= 12;
  }

  return `${hours}:${minutes} ${period}`;
}

// Convert date from formatted string to YYYY-MM-DD
export function dateToBackend(date: string): string {
  // If it's already in YYYY-MM-DD format, return as-is
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return date;
  }

  // Try to parse formatted date string (e.g., "18 Jun 2019, Tuesday")
  // Remove the weekday part if present (e.g., "18 Jun 2019, Tuesday" -> "18 Jun 2019")
  const dateWithoutWeekday = date.split(",")[0].trim();
  const parsed = new Date(dateWithoutWeekday);
  
  if (!isNaN(parsed.getTime())) {
    const year = parsed.getFullYear();
    const month = String(parsed.getMonth() + 1).padStart(2, "0");
    const day = String(parsed.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  // If parsing fails, use today's date
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Convert date from YYYY-MM-DD to formatted string
export function dateFromBackend(date: string): string {
  const parsed = new Date(date + "T00:00:00");
  if (isNaN(parsed.getTime())) {
    return date;
  }

  return parsed.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    weekday: "long",
  });
}

// Convert backend task to frontend task
export function taskFromBackend(backendTask: BackendTask): Task {
  return {
    id: backendTask.id,
    title: backendTask.title,
    description: backendTask.description,
    tag: tagFromBackend(backendTask.tag),
    priority: priorityFromBackend(backendTask.priority),
    time: timeFromBackend(backendTask.time),
    date: dateFromBackend(backendTask.date),
  };
}

