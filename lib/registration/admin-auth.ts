import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";

export function isAdminRequest(request: Request) {
  const expected = process.env.REGISTRATION_ADMIN_TOKEN;
  const authorization = request.headers.get("authorization");
  if (!expected || expected.length < 32 || !authorization?.startsWith("Bearer ")) return false;

  const supplied = authorization.slice("Bearer ".length);
  const expectedDigest = createHash("sha256").update(expected).digest();
  const suppliedDigest = createHash("sha256").update(supplied).digest();
  return timingSafeEqual(expectedDigest, suppliedDigest);
}
