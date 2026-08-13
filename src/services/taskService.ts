import { Task } from "../models/types";
import { ProjectRepository } from "../repositories/projectRepository";
import { TaskRepository } from "../repositories/taskRepository";
import { UserRepository } from "../repositories/userRepository";
import { DomainError, assertCanManageProject } from "../security/accessGuard";
import * as logger from "../utils/safeLogger";
import * as validator from "../validators/taskRequestValidator";
import { NotificationService } from "./notificationService";

export class TaskService {
  constructor(
    private readonly users: UserRepository,
    private readonly projects: ProjectRepository,
    private readonly tasks: TaskRepository,
    private readonly notifications: NotificationService
  ) {}

  create(actor: string, projectId: number, title: string, points: number, priority: number): Task {
    validator.validateTitle(title);
    validator.validatePriority(priority);
    const user = this.users.findByUsername(actor);
    if (!user) {
      throw new DomainError("unknown user", 401);
    }
    const project = this.projects.get(projectId);
    if (!project) {
      throw new DomainError("project not found", 404);
    }
    assertCanManageProject(user, project.ownerId);
    if (points < 1 || points > 21) {
      throw new DomainError("story points out of range", 400);
    }
    const task = this.tasks.add({
      projectId,
      title,
      storyPoints: points,
      priority
    });
    this.notifications.submit("task-created:" + task.id);
    logger.info("task_created", { taskId: task.id, projectId });
    return task;
  }

  listForProject(projectId: number): Task[] {
    return this.tasks.listByProject(projectId);
  }
}
