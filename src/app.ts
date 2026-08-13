import { createServer, IncomingMessage, Server, ServerResponse } from "http";
import config from "./config";
import { createStore } from "./config/database";
import { UserRepository } from "./repositories/userRepository";
import { ProjectRepository } from "./repositories/projectRepository";
import { TaskRepository } from "./repositories/taskRepository";
import { ProjectService } from "./services/projectService";
import { TaskService } from "./services/taskService";
import { NotificationService } from "./services/notificationService";
import { WorkQueue } from "./performance/concurrency/workQueue";
import { ProjectController } from "./controllers/projectController";
import { TaskController } from "./controllers/taskController";
import { UserController } from "./controllers/userController";
import { sendJson } from "./middleware/errorHandler";

interface AppContext {
  users: UserRepository;
  projectCtl: ProjectController;
  taskCtl: TaskController;
  userCtl: UserController;
}

function dispatch(req: IncomingMessage, res: ServerResponse, ctx: AppContext): void {
  let pathname: string;
  try {
    pathname = new URL(req.url || "/", "http://127.0.0.1").pathname || "/";
  } catch {
    sendJson(res, 400, { error: "bad url" });
    return;
  }
  if (req.method === "GET" && pathname === "/health") {
    sendJson(res, 200, { status: "ok" });
    return;
  }
  if (req.method === "POST" && pathname === "/api/projects") {
    ctx.projectCtl.create(req, res, ctx.users);
    return;
  }
  if (req.method === "GET" && pathname === "/api/admin/notifications") {
    ctx.userCtl.adminNotifications(req, res, ctx.users);
    return;
  }
  routeProject(req, res, ctx, pathname.split("/"));
}

function routeProject(req: IncomingMessage, res: ServerResponse, ctx: AppContext, parts: string[]): void {
  if (req.method === "GET" && parts[1] === "api" && parts[2] === "projects" && parts[3] && !parts[4]) {
    ctx.projectCtl.get(req, res, ctx.users, Number(parts[3]));
    return;
  }
  if (parts[1] === "api" && parts[2] === "projects" && parts[4] === "tasks") {
    const projectId = Number(parts[3]);
    if (req.method === "POST") {
      ctx.taskCtl.create(req, res, ctx.users, projectId);
      return;
    }
    if (req.method === "GET") {
      ctx.taskCtl.list(req, res, ctx.users, projectId);
      return;
    }
  }
  sendJson(res, 404, { error: "not found" });
}

export function createApp(options?: { port?: number }): { server: Server; users: UserRepository; port: number } {
  const store = createStore();
  const users = new UserRepository(store);
  const projects = new ProjectRepository(store);
  const tasks = new TaskRepository(store);
  const queue = new WorkQueue();
  const notifications = new NotificationService(queue);
  const ctx: AppContext = {
    users,
    projectCtl: new ProjectController(new ProjectService(users, projects, tasks)),
    taskCtl: new TaskController(new TaskService(users, projects, tasks, notifications)),
    userCtl: new UserController(notifications)
  };
  const server = createServer((req, res) => {
    dispatch(req, res, ctx);
  });
  return {
    server,
    users,
    port: (options && options.port) || config.port
  };
}
