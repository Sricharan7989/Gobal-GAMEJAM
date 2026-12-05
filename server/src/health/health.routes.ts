import { Router } from "express";
import { checkDatabase } from "./health.service.js";
import type { Pool } from "pg";

export function createHealthRouter(pool: Pool): Router {
  const router = Router();

  router.get("/health", (_request, response) => {
    response.json({ ok: true });
  });

  router.get("/health/ready", async (_request, response) => {
    try {
      await checkDatabase(pool);
      response.json({ ok: true, database: "up" });
    } catch {
      response.status(503).json({ ok: false, database: "down" });
    }
  });

  return router;
}
