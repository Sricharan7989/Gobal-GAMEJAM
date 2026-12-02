import { ArrowUp } from "lucide-react";
import { world } from "@/lib/content";
import { usePathArrow } from "./usePathArrow";

export default function PathHint() {
  const arrow = usePathArrow();

  return (
    <>
      <span ref={arrow} className="flex">
        <ArrowUp aria-hidden="true" className="size-8 text-accent" />
      </span>
      <p className="font-display text-lg font-semibold text-hi">
        {world.pathHint}
      </p>
    </>
  );
}
