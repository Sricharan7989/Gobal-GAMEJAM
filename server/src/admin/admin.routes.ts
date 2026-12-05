import { Router } from "express";
import { requireAdmin } from "../auth/admin.middleware.js";
import { AdminTeamsRepository } from "./admin-teams.repository.js";

export function createAdminRouter(repository: AdminTeamsRepository): Router {
  const router = Router();
  router.get("/teams", requireAdmin, async (request, response, next) => {
    try {
      const page = Math.max(Number(request.query.page ?? 1) || 1, 1);
      const pageSize = Math.min(Math.max(Number(request.query.pageSize ?? 25) || 25, 1), 100);
      const trackId = typeof request.query.trackId === "string" ? request.query.trackId : undefined;
      response.json(await repository.listTeams({ page, pageSize, trackId }));
    } catch (error) {
      next(error);
    }
  });
  return router;
}
