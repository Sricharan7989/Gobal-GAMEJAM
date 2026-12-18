import type { StationId } from "@/lib/world-config";

/* One silhouette per station, so the map is learnt by shape. */
const RUNES: Record<StationId, string> = {
  // Crown
  throne: "M3 18 L3 6 L8 11 L12 4 L16 11 L21 6 L21 18 Z",
  // Scroll with lines
  noticeboard: "M16 21 V19 A4 4 0 0 0 8 19 V21 M12 11 A3 3 0 1 0 12 5 A3 3 0 0 0 12 11 M22 21 V19 A4 4 0 0 0 18 15 M18 5.1 A3 3 0 0 1 18 10.9",
  // Forked pennant
  banners: "M6 22 V2 M6 3 H20 L15 8 L20 13 H6",
  // Rings of water
  well: "M12 3 A9 9 0 1 0 12.01 3 Z M12 8 A4 4 0 1 0 12.01 8 Z",
  // Gem
  prizeVault: "M7 4 H17 L22 10 L12 21 L2 10 Z M2 10 H22",
  // Open tome
  lanternPath: "M3 5 C6 3.5 9.5 4 12 6 C14.5 4 18 3.5 21 5 V19 C18 17.5 14.5 18 12 20 C9.5 18 6 17.5 3 19 Z M12 6 V20",
  // Shield
  avenue: "M12 3 L20 6 V12 C20 17 16.5 20 12 22 C7.5 20 4 17 4 12 V6 Z M12 7.5 V17",
};

export default function Rune({ id }: { id: StationId }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-6"
    >
      <path d={RUNES[id]} />
    </svg>
  );
}
