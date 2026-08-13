import { Project, ProjectStatus } from "./types";

export class ProjectModel implements Project {
  readonly id: number;
  name: string;
  description: string;
  ownerId: number;
  status: ProjectStatus;

  constructor(fields: Omit<Project, "status"> & { status?: ProjectStatus }) {
    this.id = fields.id;
    this.name = fields.name;
    this.description = fields.description;
    this.ownerId = fields.ownerId;
    this.status = fields.status ?? "ACTIVE";
  }
}
