import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Gamepad2 } from "lucide-react";
import RegistrationFlow from "@/components/registration/RegistrationFlow";
import { event, siteMeta } from "@/lib/content";

export const metadata: Metadata = {
  title: `Team registration | ${siteMeta.title}`,
  description: "Submit your team details, then complete registration on the official Global Game Jam page.",
};

export default function RegisterPage() {
  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="inline-flex items-center gap-2 rounded-sm text-sm text-lo hover:text-hi">
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to event
        </Link>
        <header className="mt-8 text-center sm:mt-12">
          <p className="flex items-center justify-center gap-2 font-display text-sm font-semibold tracking-wide text-accent sm:text-base">
            <Gamepad2 aria-hidden="true" className="size-5" />
            {event.name}
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">Register your team</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-lo sm:text-lg">
            Save your team details here, then finish your registration on the official Global Game Jam page.
          </p>
        </header>
        <RegistrationFlow />
      </div>
    </main>
  );
}
