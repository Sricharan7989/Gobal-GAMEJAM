import { registrationClosedLabel, registrationSoon } from "@/lib/content";
import type { RegistrationStatus } from "@/lib/types";

/** Said in place of the numbers while sign-ups are not open. */
export default function RegistrationNote({
  status,
  className,
}: {
  status: RegistrationStatus;
  className: string;
}) {
  if (status === "open") return null;
  return (
    <p className={`text-lo ${className}`}>
      {status === "closed" ? registrationClosedLabel : registrationSoon.line}
    </p>
  );
}
