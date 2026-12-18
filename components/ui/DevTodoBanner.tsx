import { readFileSync } from "node:fs";
import { join } from "node:path";
import { SITE_IS_PUBLIC } from "@/lib/site-visibility";

function countTodos() {
  const source = readFileSync(join(process.cwd(), "lib", "content.ts"), "utf8");
  return source.match(/TODO: confirm/g)?.length ?? 0;
}

/** A server component: the file is read, and anything shown, only in dev. */
export default function DevTodoBanner() {
  if (process.env.NODE_ENV !== "development") return null;
  const count = countTodos();
  if (count === 0) return null;

  return (
    <p className="pointer-events-none fixed bottom-1 left-1/2 z-60 -translate-x-1/2 rounded-sm border border-accent bg-raised px-3 py-1 text-center text-xs whitespace-nowrap text-accent">
      DEV · {count} “TODO: confirm” left in lib/content.ts · indexing{" "}
      {SITE_IS_PUBLIC ? "ON" : "off"}
    </p>
  );
}
