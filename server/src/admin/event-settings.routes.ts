import { Router } from "express";
import { requireAdmin } from "../auth/admin.middleware.js";
import { EventSettingsRepository } from "./event-settings.repository.js";

export function createEventSettingsRouter(repository: EventSettingsRepository): Router {
  const router = Router();

  router.get("/settings", requireAdmin, async (_request, response, next) => {
    try {
      response.json(await repository.get());
    } catch (error) {
      next(error);
    }
  });

  router.patch("/settings", requireAdmin, async (request, response, next) => {
    try {
      const { registrationOpen, maxTeams } = request.body ?? {};
      if (typeof registrationOpen !== "boolean" || (maxTeams !== null && (!Number.isInteger(maxTeams) || maxTeams < 1))) {
        response.status(400).json({ error: "Invalid event settings" });
        return;
      }
      response.json(await repository.update({ registrationOpen, maxTeams }));
    } catch (error) {
      next(error);
    }
  });

  return router;
}
