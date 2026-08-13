import { Store, Task } from "../models/types";
import { TaskModel } from "../models/taskModel";

export class TaskRepository {
  constructor(private readonly store: Store) {}

  add(fields: { projectId: number; title: string; storyPoints: number; priority: number; status?: Task["status"] }): Task {
    const task = new TaskModel({
      id: this.store.nextTaskId,
      projectId: fields.projectId,
      title: fields.title,
      storyPoints: fields.storyPoints,
      priority: fields.priority,
      status: fields.status
    });
    this.store.nextTaskId += 1;
    this.store.tasks.push(task);
    return task;
  }

  listByProject(projectId: number): Task[] {
    const out: Task[] = [];
    for (let i = 0; i < this.store.tasks.length; i += 1) {
      if (this.store.tasks[i].projectId === projectId) {
        out.push(this.store.tasks[i]);
      }
    }
    return out;
  }

  listByProjectIds(projectIds: number[]): Task[] {
    const idSet: Record<number, boolean> = {};
    for (let i = 0; i < projectIds.length; i += 1) {
      idSet[projectIds[i]] = true;
    }
    const out: Task[] = [];
    for (let i = 0; i < this.store.tasks.length; i += 1) {
      if (idSet[this.store.tasks[i].projectId]) {
        out.push(this.store.tasks[i]);
      }
    }
    return out;
  }
}
