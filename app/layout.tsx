import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import ComingSoonHost from "@/components/ui/coming-soon/ComingSoonHost";
import { siteMeta } from "@/lib/content";
import { COLORS } from "@/lib/world-config";
import "./globals.css";

// Turns COLORS.textHi into --token-text-hi, which globals.css builds on.
const tokens = Object.entries(COLORS)
  .map(([name, value]) => {
    const kebab = name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
    return `--token-${kebab}:${value}`;
  })
  .join(";");

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = siteMeta;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // The hero's pre-paint script adds attributes here before hydration.
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}
    >
      <head>
        <style>{`:root{${tokens}}`}</style>
      </head>
      <body>
        {children}
        <ComingSoonHost />
      </body>
    </html>
  );
}
