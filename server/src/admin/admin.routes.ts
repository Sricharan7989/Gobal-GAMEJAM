import { Router } from "express";
import { requireAdmin } from "../auth/admin.middleware.js";
import { AdminTeamsRepository } from "./admin-teams.repository.js";
import { AdminTeamStatusRepository } from "./admin-team-status.repository.js";

export function createAdminRouter(repository: AdminTeamsRepository, statusRepository: AdminTeamStatusRepository): Router {
  const router = Router();
  router.get("/teams", requireAdmin, async (request, response, next) => {
    try {
      const page = Math.max(Number(request.query.page ?? 1) || 1, 1);
      const pageSize = Math.min(Math.max(Number(request.query.pageSize ?? 25) || 25, 1), 100);
      const trackId = typeof request.query.trackId === "string" ? request.query.trackId : undefined;
      const status = request.query.status === "cancelled" || request.query.status === "registered" ? request.query.status : undefined;
      response.json(await repository.listTeams({ page, pageSize, trackId, status }));
    } catch (error) {
      next(error);
    }
  });

  router.patch("/teams/:teamCode/status", requireAdmin, async (request, response, next) => {
    try {
      const status = request.body?.status;
      if (status !== "registered" && status !== "cancelled") {
        response.status(400).json({ error: "Invalid team status" });
        return;
      }
      const team = await statusRepository.updateStatus(request.params.teamCode, status);
      if (!team) {
        response.status(404).json({ error: "Team not found" });
        return;
      }
      response.json(team);
    } catch (error) {
      next(error);
    }
  });
  return router;
}
