import crypto from "node:crypto";

const ADMIN_TOKEN_HASH = process.env.ADMIN_TOKEN_SHA256;

export function requireAdmin(request: { header(name: string): string | undefined }, response: { status(code: number): { json(body: unknown): unknown } }, next: () => void) {
  const configuredHash = ADMIN_TOKEN_HASH?.toLowerCase();
  const providedToken = request.header("x-admin-token");
  if (!configuredHash || !providedToken) {
    response.status(401).json({ error: "Admin authentication required" });
    return;
  }

  const providedHash = crypto.createHash("sha256").update(providedToken).digest("hex");
  const expected = Buffer.from(configuredHash, "hex");
  const actual = Buffer.from(providedHash, "hex");
  const matches = expected.length === actual.length && crypto.timingSafeEqual(actual, expected);
  if (!matches) {
    response.status(403).json({ error: "Invalid admin credentials" });
    return;
  }

  next();
}
