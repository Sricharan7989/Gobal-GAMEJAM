import { createApp } from "./app.js";
import { createPool } from "./config/database.js";
import { runMigrations } from "./database/migrations.js";
import dotenv from "dotenv";

dotenv.config();
const port = Number(process.env.PORT ?? 4000);
const pool = createPool();

runMigrations(pool)
  .then(() => {
    createApp().listen(port, () => {
      console.log(`Global Game Jam API listening on port ${port}`);
    });
  })
  .catch(async (error: unknown) => {
    console.error("Unable to start API", error);
    await pool.end();
    process.exitCode = 1;
  });
