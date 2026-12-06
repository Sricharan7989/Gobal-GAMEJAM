import { Router } from "express";
import type { RegistrationService } from "./registration.service.js";

export function createRegistrationRouter(service: RegistrationService): Router {
  const router = Router();
  router.post("/registrations", async (request, response, next) => {
    try {
      const result = await service.registerTeam(request.body);
      response.status(result.status).json(result.ok ? { teamCode: result.teamCode } : { error: result.error });
    } catch (error) {
      next(error);
    }
  });
  router.get("/registrations/:teamCode", async (request, response, next) => {
    try {
      const team = await service.getTeam(request.params.teamCode);
      if (!team) {
        response.status(404).json({ error: "Team not found" });
        return;
      }
      response.json(team);
    } catch (error) {
      next(error);
    }
  });
  router.put("/registrations/:teamCode", async (request, response, next) => {
    try {
      const result = await service.updateTeam(request.params.teamCode, request.body);
      response.status(result.status).json(result.ok ? { message: "Team updated" } : { error: result.error });
    } catch (error) {
      next(error);
    }
  });
  return router;
}
