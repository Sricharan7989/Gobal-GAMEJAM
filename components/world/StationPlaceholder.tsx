import type { ReactNode } from "react";
import type { Station, StationId } from "@/lib/world-config";
import LanternPath from "./shapes/LanternPath";
import { Banners, Noticeboard, PrizeVault, Well } from "./shapes/props";
import Throne from "./shapes/Throne";
import WorldLabel from "./WorldLabel";

interface Shape {
  labelHeight: number;
  render: (station: Station) => ReactNode;
}

const SHAPES: Record<StationId, Shape> = {
  throne: {
    labelHeight: 3.8,
    render: (station) => <Throne height={station.position[1]} />,
  },
  noticeboard: { labelHeight: 4.2, render: () => <Noticeboard /> },
  banners: { labelHeight: 4.8, render: () => <Banners /> },
  well: { labelHeight: 2, render: () => <Well /> },
  lanternPath: { labelHeight: 2.2, render: () => <LanternPath /> },
  prizeVault: { labelHeight: 3, render: () => <PrizeVault /> },
};

export default function StationPlaceholder({ station }: { station: Station }) {
  const shape = SHAPES[station.id];

  return (
    // Dev placement mode finds this group by its name.
    <group
      name={station.id}
      position={station.position}
      rotation={station.rotation ?? [0, 0, 0]}
      scale={station.scale ?? [1, 1, 1]}
    >
      {shape.render(station)}
      <WorldLabel position={[0, shape.labelHeight, 0]} text={station.id} />
    </group>
  );
}
