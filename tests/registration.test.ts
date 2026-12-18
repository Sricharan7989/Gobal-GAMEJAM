import assert from "node:assert/strict";
import { isAdminRequest } from "../lib/registration/admin-auth.ts";
import { registrationSchema } from "../lib/registration/schema.ts";

let passed = 0;
function check(label: string, run: () => void) {
  run();
  passed += 1;
  process.stdout.write(`✓ ${label}\n`);
}

const lead = {
  fullName: "Jamie Lead",
  email: "Jamie.Lead@Students.Example.edu",
  collegeName: "Example Institute",
  whatsappNumber: "+91 (98765) 43210",
};

check("accepts a solo team and normalizes email, phone, and team name", () => {
  const result = registrationSchema.parse({ teamName: "  Solo Devs  ", consent: true, lead, members: [] });
  assert.equal(result.teamName, "Solo Devs");
  assert.equal(result.lead.email, "jamie.lead@students.example.edu");
  assert.equal(result.lead.whatsappNumber, "+919876543210");
});

check("accepts a four person team from multiple colleges", () => {
  const members = ["One", "Two", "Three"].map((name, index) => ({
    fullName: `Member ${name}`,
    email: `member${index}@example.edu`,
    collegeName: `College ${name}`,
  }));
  assert.equal(registrationSchema.parse({ teamName: "Mixed College Team", consent: true, lead, members }).members.length, 3);
});

check("rejects a fifth participant", () => {
  const members = Array.from({ length: 4 }, (_, index) => ({
    fullName: `Member ${index}`,
    email: `member${index}@example.edu`,
    collegeName: "Example College",
  }));
  assert.equal(registrationSchema.safeParse({ teamName: "Too Many", consent: true, lead, members }).success, false);
});

check("rejects duplicate emails even when their case differs", () => {
  const member = { fullName: "Jamie Member", email: "JAMIE.LEAD@students.example.edu", collegeName: "Other College" };
  assert.equal(registrationSchema.safeParse({ teamName: "Duplicate Email", consent: true, lead, members: [member] }).success, false);
});

check("rejects invalid lead phones, malformed emails, and missing names", () => {
  assert.equal(registrationSchema.safeParse({ teamName: "Bad Phone", consent: true, lead: { ...lead, whatsappNumber: "12" }, members: [] }).success, false);
  assert.equal(registrationSchema.safeParse({ teamName: "Bad Email", consent: true, lead: { ...lead, email: "no-at-sign" }, members: [] }).success, false);
  assert.equal(registrationSchema.safeParse({ teamName: "A", consent: true, lead: { ...lead, fullName: " " }, members: [] }).success, false);
});

check("requires lead confirmation before storing teammate details", () => {
  assert.equal(registrationSchema.safeParse({ teamName: "No Consent", lead, members: [], consent: false }).success, false);
});

check("accepts only the configured admin bearer token", () => {
  process.env.REGISTRATION_ADMIN_TOKEN = "test-admin-token-that-is-not-for-production";
  assert.equal(isAdminRequest(new Request("https://example.test", {
    headers: { authorization: "Bearer test-admin-token-that-is-not-for-production" },
  })), true);
  assert.equal(isAdminRequest(new Request("https://example.test")), false);
  assert.equal(isAdminRequest(new Request("https://example.test", {
    headers: { authorization: "Bearer wrong-token" },
  })), false);
  delete process.env.REGISTRATION_ADMIN_TOKEN;
});

process.stdout.write(`\n${passed} registration checks passed.\n`);
