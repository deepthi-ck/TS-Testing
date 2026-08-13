export type Role = "ADMIN" | "MANAGER" | "MEMBER";
export type TaskStatus = "OPEN" | "IN_PROGRESS" | "BLOCKED" | "DONE";
export type ProjectStatus = "ACTIVE" | "ARCHIVED";

export interface User {
  readonly id: number;
  username: string;
  passwordHash: string;
  role: Role;
  active: boolean;
}

export interface Project {
  readonly id: number;
  name: string;
  description: string;
  ownerId: number;
  status: ProjectStatus;
}

export interface Task {
  readonly id: number;
  projectId: number;
  title: string;
  status: TaskStatus;
  storyPoints: number;
  priority: number;
}

export interface Store {
  users: User[];
  projects: Project[];
  tasks: Task[];
  nextUserId: number;
  nextProjectId: number;
  nextTaskId: number;
}

export interface CreateProjectBody {
  name: string;
  description?: string;
}

export interface CreateTaskBody {
  title: string;
  storyPoints?: number;
  priority?: number;
}
