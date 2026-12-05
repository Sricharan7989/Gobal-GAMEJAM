import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ComingSoonTrigger from "@/components/ui/coming-soon/ComingSoonTrigger";
import { registerLink, registerPanel as copy } from "@/lib/content";
import type { RegistrationStatus } from "@/lib/types";

const className =
  "accent-glow inline-flex h-16 w-full max-w-md items-center justify-center gap-3 rounded-md bg-accent font-display text-xl font-bold text-on-accent hover:opacity-90";

/** Null while the status loads: the button is drawn but does nothing yet. */
export default function RegisterCta({
  status,
}: {
  status: Exclude<RegistrationStatus, "closed"> | null;
}) {
  const label = (
    <>
      {copy.button}
      <ArrowRight aria-hidden="true" className="size-6" />
    </>
  );

  if (status === "open") {
    return (
      <Link href={registerLink.href} className={className}>
        {label}
      </Link>
    );
  }
  if (status === "coming_soon") {
    return (
      <ComingSoonTrigger className={className}>{label}</ComingSoonTrigger>
    );
  }
  return (
    <span aria-disabled="true" className={className}>
      {label}
    </span>
  );
}
