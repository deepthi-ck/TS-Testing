import { IncomingMessage, ServerResponse } from "http";
import { CreateProjectBody } from "../models/types";
import { UserRepository } from "../repositories/userRepository";
import { ProjectService } from "../services/projectService";
import { authenticate } from "../middleware/authentication";
import { handleError, sendJson } from "../middleware/errorHandler";
import { readJson } from "../middleware/validation";
import { sanitizeText } from "../validators/taskRequestValidator";

export class ProjectController {
  constructor(private readonly projects: ProjectService) {}

  create(req: IncomingMessage, res: ServerResponse, users: UserRepository): void {
    const user = authenticate(users, req.headers.authorization);
    if (!user) {
      sendJson(res, 401, { error: "unauthorized" });
      return;
    }
    readJson<CreateProjectBody>(req, (err, body) => {
      if (err || !body) {
        sendJson(res, 400, { error: "invalid json" });
        return;
      }
      try {
        const name = sanitizeText(body.name);
        const project = this.projects.create(user.username, name, body.description || "");
        sendJson(res, 200, {
          id: project.id,
          name: project.name,
          status: project.status,
          ownerId: project.ownerId
        });
      } catch (ex) {
        handleError(res, ex);
      }
    });
  }

  get(req: IncomingMessage, res: ServerResponse, users: UserRepository, id: number): void {
    const user = authenticate(users, req.headers.authorization);
    if (!user) {
      sendJson(res, 401, { error: "unauthorized" });
      return;
    }
    try {
      const project = this.projects.get(id);
      sendJson(res, 200, {
        id: project.id,
        name: project.name,
        status: project.status,
        ownerId: project.ownerId
      });
    } catch (ex) {
      handleError(res, ex);
    }
  }
}
