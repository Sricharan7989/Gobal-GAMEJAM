import type { Pool } from "pg";

export async function checkDatabase(pool: Pool): Promise<boolean> {
  await pool.query("SELECT 1");
  return true;
}
