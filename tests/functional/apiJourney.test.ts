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
): Promise<{ status: number; body: { id?: number; projectId?: number; title?: string } }> {
  return new Promise((resolve, reject) => {
    const req = http.request(
      { hostname: "127.0.0.1", port, path, method, headers: headers || {} },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (c: Buffer) => chunks.push(c));
        res.on("end", () => {
          resolve({
            status: res.statusCode || 0,
            body: JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}")
          });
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

describe("api journey", () => {
  let server: Server;
  let port = 0;

  beforeAll(async () => {
    const app = createApp({ port: 0 });
    app.users.add({
      username: "fn-manager",
      passwordHash: hashPassword(TEST_PASSWORD),
      role: "MANAGER",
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

  it("creates project then task then lists", async () => {
    const headers = {
      Authorization: basic("fn-manager", TEST_PASSWORD),
      "Content-Type": "application/json"
    };
    const created = await request(port, "POST", "/api/projects", headers, {
      name: "Roadmap",
      description: "Q3"
    });
    expect(created.status).toBe(200);
    const task = await request(port, "POST", "/api/projects/" + created.body.id + "/tasks", headers, {
      title: "Design schema",
      storyPoints: 5,
      priority: 2
    });
    expect(task.status).toBe(200);
    const listed = await request(port, "GET", "/api/projects/" + task.body.projectId + "/tasks", headers);
    expect(listed.status).toBe(200);
    expect((listed.body as unknown as Array<{ title: string }>)[0].title).toBe("Design schema");
  });
});
