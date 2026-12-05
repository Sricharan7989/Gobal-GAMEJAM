import express, { type Express } from "express";
import rateLimit from "express-rate-limit";
import { createPool } from "./config/database.js";
import { createAdminRouter } from "./admin/admin.routes.js";
import { AdminTeamsRepository } from "./admin/admin-teams.repository.js";
import { AdminTeamStatusRepository } from "./admin/admin-team-status.repository.js";
import { EventSettingsRepository } from "./admin/event-settings.repository.js";
import { createEventSettingsRouter } from "./admin/event-settings.routes.js";
import { createHealthRouter } from "./health/health.routes.js";
import { PostgresRegistrationRepository } from "./registration/registration.repository.js";
import { createRegistrationRouter } from "./registration/registration.routes.js";
import { RegistrationService } from "./registration/registration.service.js";

export function createApp(): Express {
  const app = express();
  const pool = createPool();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "16kb" }));
  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000,
      limit: 100,
      standardHeaders: "draft-8",
      legacyHeaders: false,
    }),
  );
  app.use(createHealthRouter(pool));
  app.use("/api", createRegistrationRouter(new RegistrationService(new PostgresRegistrationRepository(pool))));
  app.use("/api/admin", createAdminRouter(new AdminTeamsRepository(pool), new AdminTeamStatusRepository(pool)));
  app.use("/api/admin", createEventSettingsRouter(new EventSettingsRepository(pool)));

  return app;
}
