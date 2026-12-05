import { useMemo } from "react";
import { placeFootprint, usePropTransform } from "@/lib/props";
import type { PropStationId } from "@/lib/world-config";
import { bannerRow } from "../props/bannerRow";

/** Footprints follow each model's sliders, so they never drift apart. */
export function useStationBlockers(id: PropStationId) {
  const prop =
    id === "prizeVault" ? "chest" : id === "lanternPath" ? "altar" : id;
  const transform = usePropTransform(prop);

  return useMemo(
    () =>
      placeFootprint(prop, transform, id === "banners" ? bannerRow : undefined),
    [id, prop, transform],
  );
}
