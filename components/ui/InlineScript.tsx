"use client";

// Pattern from the Next.js "preventing flash before hydration" guide: the
// script executes from server HTML and stays inert when React renders it.
export default function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
