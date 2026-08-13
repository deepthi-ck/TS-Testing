import { describe, it, expect } from "vitest";
import { createStore } from "../../src/config/database";
import { UserRepository } from "../../src/repositories/userRepository";
import { ProjectRepository } from "../../src/repositories/projectRepository";
import { TaskRepository } from "../../src/repositories/taskRepository";
import { ProjectService } from "../../src/services/projectService";
import { hashPassword } from "../../src/security/passwordHasher";
import { pointsByStatus } from "../../src/performance/database/taskQueryAggregator";

describe("project persistence", () => {
  it("creates a project and prefetches tasks", () => {
    const store = createStore();
    const users = new UserRepository(store);
    const projects = new ProjectRepository(store);
    const tasks = new TaskRepository(store);
    users.add({ username: "mgr-it", passwordHash: hashPassword("local-test"), role: "MANAGER", active: true });
    const service = new ProjectService(users, projects, tasks);
    const created = service.create("mgr-it", "Atlas", "Delivery");
    tasks.add({ projectId: created.id, title: "Write API", storyPoints: 5, priority: 2 });
    const loaded = tasks.listByProject(created.id);
    expect(loaded.length).toBe(1);
    expect(service.riskForOwner(created.ownerId)).toBeGreaterThan(0);
    expect(pointsByStatus(loaded).OPEN).toBe(5);
  });
});
