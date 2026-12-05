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
  return router;
}
