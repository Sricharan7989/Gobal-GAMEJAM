import { describe, expect, it } from "vitest";
import { createApp } from "./app.js";
import type { Express } from "express";

async function request(app: Express, method: "GET" | "POST", path: string, body?: unknown) {
  const server = app.listen(0);
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Test server did not bind");
  const response = await fetch(`http://127.0.0.1:${address.port}${path}`, {
    method,
    headers: body ? { "content-type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  server.close();
  return { status: response.status, body: await response.json() };
}

describe("public API", () => {
  it("exposes a health endpoint", async () => {
    const response = await request(createApp(), "GET", "/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ ok: true });
  });

  it("rejects malformed registration payloads", async () => {
    const response = await request(createApp(), "POST", "/api/registrations", { fullName: "Asha Rao" });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe("Invalid registration details");
  });
});
