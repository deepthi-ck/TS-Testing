import { describe, it, expect, beforeAll, afterAll } from "vitest";
import * as http from "http";
import { Server } from "http";
import { createApp } from "../../src/app";
import { hashPassword } from "../../src/security/passwordHasher";

const TEST_PASSWORD = "local-test";

function basic(user: string, password: string): string {
  return "Basic " + Buffer.from(user + ":" + password).toString("base64");
}

function request(
  port: number,
  method: string,
  path: string,
  headers?: http.OutgoingHttpHeaders,
  body?: unknown
): Promise<{ status: number; body: Record<string, unknown> }> {
  return new Promise((resolve, reject) => {
    const req = http.request(
      { hostname: "127.0.0.1", port, path, method, headers: headers || {} },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (c: Buffer) => chunks.push(c));
        res.on("end", () => {
          const text = Buffer.concat(chunks).toString("utf8");
          resolve({ status: res.statusCode || 0, body: text ? JSON.parse(text) : {} });
        });
      }
    );
    req.on("error", reject);
    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

describe("access control", () => {
  let server: Server;
  let port = 0;

  beforeAll(async () => {
    const app = createApp({ port: 0 });
    app.users.add({
      username: "sec-admin",
      passwordHash: hashPassword(TEST_PASSWORD),
      role: "ADMIN",
      active: true
    });
    app.users.add({
      username: "sec-member",
      passwordHash: hashPassword(TEST_PASSWORD),
      role: "MEMBER",
      active: true
    });
    await new Promise<void>((resolve) => {
      app.server.listen(0, "127.0.0.1", () => {
        const addr = app.server.address();
        port = typeof addr === "object" && addr ? addr.port : 0;
        server = app.server;
        resolve();
      });
    });
  });

  afterAll(async () => {
    await new Promise<void>((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
    });
  });

  it("health is public", async () => {
    const res = await request(port, "GET", "/health");
    expect(res.status).toBe(200);
  });

  it("projects require auth", async () => {
    const res = await request(port, "GET", "/api/projects/1");
    expect(res.status).toBe(401);
  });

  it("member cannot call admin", async () => {
    const res = await request(port, "GET", "/api/admin/notifications", {
      Authorization: basic("sec-member", TEST_PASSWORD)
    });
    expect(res.status).toBe(403);
  });

  it("admin can call admin", async () => {
    const res = await request(port, "GET", "/api/admin/notifications", {
      Authorization: basic("sec-admin", TEST_PASSWORD)
    });
    expect(res.status).toBe(200);
  });
});
