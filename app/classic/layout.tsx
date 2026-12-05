import type { ReactNode } from "react";
import Nav from "@/components/classic/Nav";
import { skipLinkLabel } from "@/lib/content";

export default function ClassicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#content"
        className="sr-only rounded-md bg-accent font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-3"
      >
        {skipLinkLabel}
      </a>
      <Nav />
      {children}
    </>
  );
}
