import { describe, expect, it, vi } from "vitest";
import { checkDatabase } from "./health.service.js";

describe("health service", () => {
  it("checks database connectivity", async () => {
    const pool = { query: vi.fn().mockResolvedValue({ rows: [{ ok: 1 }] }) };

    await expect(checkDatabase(pool as never)).resolves.toBe(true);
    expect(pool.query).toHaveBeenCalledWith("SELECT 1");
  });
});
