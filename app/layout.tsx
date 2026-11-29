import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import SmoothScroll from "@/components/layout/SmoothScroll";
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
          {/* usePathname needs a boundary on routes with dynamic params. */}
          <Suspense>
            <Navbar />
          </Suspense>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
