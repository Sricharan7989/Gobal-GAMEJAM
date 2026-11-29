import { Suspense, type ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";
import SmoothScroll from "@/components/layout/SmoothScroll";
import RegisterButton from "@/components/ui/RegisterButton";
import { registerLink, skipLinkLabel } from "@/lib/content";

// Here rather than in the root layout: the navbar and smooth scroll would sit
// over the 3D world and compete with it for wheel input.
export default function ClassicLayout({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      {/* First focusable element. Above the boot overlay's z-70. */}
      <a
        href="#content"
        className="sr-only rounded-md bg-accent font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-80 focus:px-4 focus:py-3"
      >
        {skipLinkLabel}
      </a>
      {/* usePathname needs a boundary on routes with dynamic params. */}
      <Suspense>
        <Navbar
          register={
            <RegisterButton>
              <span className="uppercase">{registerLink.label}</span>
            </RegisterButton>
          }
          drawerRegister={
            <RegisterButton size="lg">{registerLink.label}</RegisterButton>
          }
        />
      </Suspense>
      <div id="content">{children}</div>
    </SmoothScroll>
  );
}
