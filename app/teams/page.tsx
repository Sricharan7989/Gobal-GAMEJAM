import type { Metadata } from "next";
import Link from "next/link";
import TeamsDirectory from "@/components/registration/TeamsDirectory";
import { event } from "@/lib/content";

export const metadata: Metadata = {
  title: `Registered Teams | ${event.name}`,
  description: "Browse registered Global Game Jam 2027 teams by team name and team size.",
};

export default function TeamsPage() {
  return (
    <main className="min-h-screen bg-base px-4 py-12 text-hi sm:px-6 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <Link href="/classic" className="text-sm font-medium text-lo transition-colors hover:text-accent">
          ← Back to event details
        </Link>
        <header className="mt-10 max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.24em] text-accent uppercase">Global Game Jam 2027 · Sri City IIIT</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">Registered teams</h1>
          <p className="mt-4 text-base leading-7 text-lo sm:text-lg">
            Meet the teams joining the jam. This public list shows team names and team size only.
          </p>
        </header>
        <TeamsDirectory />
        <p className="mt-10 border-t border-base pt-5 text-sm leading-6 text-lo">
          Team member names, emails, phone numbers, colleges, and team IDs are kept private.
        </p>
      </div>
    </main>
  );
}
