import { IncomingMessage, ServerResponse } from "http";
import { CreateTaskBody } from "../models/types";
import { UserRepository } from "../repositories/userRepository";
import { TaskService } from "../services/taskService";
import { authenticate } from "../middleware/authentication";
import { handleError, sendJson } from "../middleware/errorHandler";
import { readJson } from "../middleware/validation";

export class TaskController {
  constructor(private readonly tasks: TaskService) {}

  create(req: IncomingMessage, res: ServerResponse, users: UserRepository, projectId: number): void {
    const user = authenticate(users, req.headers.authorization);
    if (!user) {
      sendJson(res, 401, { error: "unauthorized" });
      return;
    }
    readJson<CreateTaskBody>(req, (err, body) => {
      if (err || !body) {
        sendJson(res, 400, { error: "invalid json" });
        return;
      }
      try {
        const task = this.tasks.create(
          user.username,
          projectId,
          body.title,
          body.storyPoints || 1,
          body.priority || 3
        );
        sendJson(res, 200, {
          id: task.id,
          projectId: task.projectId,
          title: task.title,
          status: task.status,
          storyPoints: task.storyPoints,
          priority: task.priority
        });
      } catch (ex) {
        handleError(res, ex);
      }
    });
  }

  list(req: IncomingMessage, res: ServerResponse, users: UserRepository, projectId: number): void {
    const user = authenticate(users, req.headers.authorization);
    if (!user) {
      sendJson(res, 401, { error: "unauthorized" });
      return;
    }
    const rows = this.tasks.listForProject(projectId);
    const out = [];
    for (let i = 0; i < rows.length; i += 1) {
      out.push({
        id: rows[i].id,
        projectId: rows[i].projectId,
        title: rows[i].title,
        status: rows[i].status,
        storyPoints: rows[i].storyPoints,
        priority: rows[i].priority
      });
    }
    sendJson(res, 200, out);
  }
}
