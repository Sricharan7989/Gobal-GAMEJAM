import { Pool, type PoolConfig } from "pg";

export function createPool(config: PoolConfig = {}) {
  return new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 10,
    idleTimeoutMillis: 30_000,
    ...config,
  });
}
