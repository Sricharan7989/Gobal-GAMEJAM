import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import SmoothScroll from "@/components/layout/SmoothScroll";
import RegisterButton from "@/components/ui/RegisterButton";
import { registerLink, skipLinkLabel } from "@/lib/content";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gaming Hackathon",
  description: "A college gaming hackathon.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // The hero's pre-paint script adds attributes here before hydration.
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}
    >
      <body>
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
      </body>
    </html>
  );
}
