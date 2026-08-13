import { ServerResponse } from "http";
import { DomainError } from "../security/accessGuard";

export function sendJson(res: ServerResponse, statusCode: number, body: unknown): void {
  const payload = JSON.stringify(body);
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(payload);
}

export function handleError(res: ServerResponse, err: unknown): void {
  if (err instanceof DomainError) {
    sendJson(res, err.statusCode || 400, { error: err.message });
    return;
  }
  sendJson(res, 500, { error: "internal" });
}
