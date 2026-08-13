import { IncomingMessage, ServerResponse } from "http";
import { UserRepository } from "../repositories/userRepository";
import { NotificationService } from "../services/notificationService";
import { authenticate } from "../middleware/authentication";
import { requireRole } from "../middleware/authorization";
import { sendJson } from "../middleware/errorHandler";

export class UserController {
  constructor(private readonly notifications: NotificationService) {}

  adminNotifications(req: IncomingMessage, res: ServerResponse, users: UserRepository): void {
    const user = authenticate(users, req.headers.authorization);
    if (!user) {
      sendJson(res, 401, { error: "unauthorized" });
      return;
    }
    if (!requireRole(user, "ADMIN")) {
      sendJson(res, 403, { error: "forbidden" });
      return;
    }
    sendJson(res, 200, { events: this.notifications.drain(50) });
  }
}
