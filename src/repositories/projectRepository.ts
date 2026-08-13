import { Project, Store } from "../models/types";
import { ProjectModel } from "../models/projectModel";

export class ProjectRepository {
  constructor(private readonly store: Store) {}

  add(fields: { name: string; description: string; ownerId: number }): Project {
    const project = new ProjectModel({
      id: this.store.nextProjectId,
      name: fields.name,
      description: fields.description,
      ownerId: fields.ownerId
    });
    this.store.nextProjectId += 1;
    this.store.projects.push(project);
    return project;
  }

  get(id: number): Project | null {
    for (let i = 0; i < this.store.projects.length; i += 1) {
      if (this.store.projects[i].id === id) {
        return this.store.projects[i];
      }
    }
    return null;
  }

  listByOwner(ownerId: number): Project[] {
    const out: Project[] = [];
    for (let i = 0; i < this.store.projects.length; i += 1) {
      if (this.store.projects[i].ownerId === ownerId) {
        out.push(this.store.projects[i]);
      }
    }
    return out;
  }
}
