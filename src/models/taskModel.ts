import { Task, TaskStatus } from "./types";

export class TaskModel implements Task {
  readonly id: number;
  projectId: number;
  title: string;
  status: TaskStatus;
  storyPoints: number;
  priority: number;

  constructor(fields: Omit<Task, "status" | "storyPoints" | "priority"> & Partial<Task>) {
    this.id = fields.id;
    this.projectId = fields.projectId;
    this.title = fields.title;
    this.status = fields.status ?? "OPEN";
    this.storyPoints = fields.storyPoints ?? 1;
    this.priority = fields.priority ?? 3;
  }
}
