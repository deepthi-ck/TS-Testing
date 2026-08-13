import { Project, User } from "../models/types";
import { ProjectRepository } from "../repositories/projectRepository";
import { TaskRepository } from "../repositories/taskRepository";
import { UserRepository } from "../repositories/userRepository";
import { DomainError, requireActive } from "../security/accessGuard";
import * as logger from "../utils/safeLogger";
import { backlogRisk } from "./taskScoringService";

export class ProjectService {
  constructor(
    private readonly users: UserRepository,
    private readonly projects: ProjectRepository,
    private readonly tasks: TaskRepository
  ) {}

  create(actor: string, name: string, description: string): Project {
    const user = this.users.findByUsername(actor);
    requireActive(user);
    const project = this.projects.add({ name, description, ownerId: (user as User).id });
    logger.info("project_created", { projectId: project.id });
    return project;
  }

  get(id: number): Project {
    const project = this.projects.get(id);
    if (!project) {
      throw new DomainError("project not found", 404);
    }
    return project;
  }

  riskForOwner(ownerId: number): number {
    const owned = this.projects.listByOwner(ownerId);
    const ids: number[] = [];
    for (let i = 0; i < owned.length; i += 1) {
      ids.push(owned[i].id);
    }
    if (ids.length === 0) {
      return 0;
    }
    const loaded = this.tasks.listByProjectIds(ids);
    return backlogRisk(loaded);
  }
}
