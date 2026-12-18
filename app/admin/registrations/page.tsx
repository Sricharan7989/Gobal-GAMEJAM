import type { Metadata } from "next";
import Link from "next/link";
import AdminRegistrationConsole from "@/components/registration/AdminRegistrationConsole";

export const metadata: Metadata = {
  title: "Admin registrations | Global Game Jam 2027",
  robots: { index: false, follow: false },
};

export default function AdminRegistrationsPage() {
  return (
    <main className="min-h-screen bg-base px-4 py-8 text-hi sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm font-medium text-lo transition-colors hover:text-accent">
          ← Back to event site
        </Link>
        <header className="mt-8">
          <p className="text-xs font-semibold tracking-[0.24em] text-accent uppercase">Organizer tools</p>
          <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Team registrations</h1>
          <p className="mt-2 text-sm text-lo">Private organizer view. Participant details are loaded only when you open a team.</p>
        </header>
        <AdminRegistrationConsole />
      </div>
    </main>
  );
}
