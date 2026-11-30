import { LIGHT_COLORS, THRONE_CHAIR } from "@/lib/world-config";
import GreyBox from "./GreyBox";

const { width, depth, height } = THRONE_CHAIR;
const seat = 0.7;
const back = 0.3;
const arm = 0.25;

/** Seat, tall back and two arms. Its origin is the surface it stands on. */
export default function ThroneChair() {
  return (
    <>
      <GreyBox size={[width, seat, depth]} position={[0, seat / 2, 0]} />
      <GreyBox
        size={[width - 0.3, height, back]}
        position={[0, height / 2, (back - depth) / 2]}
      />
      {[-1, 1].map((side) => (
        <GreyBox
          key={side}
          size={[arm, 1.15, depth]}
          position={[(side * (width - arm)) / 2, 1.15 / 2, 0]}
        />
      ))}

      {[-2.6, 2.6].map((x) => (
        <pointLight
          key={x}
          position={[x, 2, 1.5]}
          color={LIGHT_COLORS.gold}
          intensity={30}
          distance={14}
        />
      ))}
    </>
  );
}
