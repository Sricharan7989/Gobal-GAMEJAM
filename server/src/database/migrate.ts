import { createPool } from "../config/database.js";
import { runMigrations } from "./migrations.js";

const pool = createPool();

runMigrations(pool)
  .then(async () => {
    console.log("Database migrations applied");
    await pool.end();
  })
  .catch(async (error: unknown) => {
    console.error("Database migration failed", error);
    await pool.end();
    process.exitCode = 1;
  });
