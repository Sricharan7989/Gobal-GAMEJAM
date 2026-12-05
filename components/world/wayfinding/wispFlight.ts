import { Vector3 } from "three";
import { STATIONS, WISP, type Vec3 } from "@/lib/world-config";

const throne = STATIONS.find(({ id }) => id === "throne");
const [throneX, , throneZ] = throne?.position ?? [0, 0, 0];

export interface Flight {
  at: Vector3;
  /** 0 settled, 1 hurrying. */
  energy: number;
  /** Seconds of wandering, which run faster while hurrying. */
  clock: number;
}

export const newFlight = (): Flight => ({
  at: new Vector3(),
  energy: 0,
  clock: 0,
});

interface Step {
  player: Vec3;
  moving: boolean;
  delta: number;
  ahead: number;
  speed: number;
  bob: number;
  /** Jump straight there, for a wisp that was not showing. */
  snap: boolean;
  still: boolean;
}

const target = new Vector3();

/** Moves the wisp towards its spot: in front of the player, throne-wards. */
export function flyWisp(flight: Flight, step: Step) {
  const { delta, still } = step;
  const [px, py, pz] = step.player;
  const { hurry, rates, wander } = WISP;
  const wanted = step.moving ? 1 : 0;
  flight.energy +=
    (wanted - flight.energy) * Math.min(1, delta * WISP.settle);
  flight.clock += delta * (1 + flight.energy * hurry.rate);

  const dx = throneX - px;
  const dz = throneZ - pz;
  const far = Math.hypot(dx, dz) || 1;
  const sway = still ? 0 : 1;
  const t = flight.clock;
  // Two unrelated waves, so the path never repeats as a straight swing.
  const side =
    sway *
    wander.side *
    (Math.sin(t * rates.side) * 0.7 + Math.sin(t * rates.side * 2.3) * 0.3);
  const reach =
    Math.min(step.ahead, far) + sway * wander.ahead * Math.sin(t * rates.ahead);
  target.set(
    px + (dx / far) * reach + (dz / far) * side,
    py + WISP.height + sway * step.bob * Math.sin(t * rates.bob),
    pz + (dz / far) * reach - (dx / far) * side,
  );
  if (step.snap) {
    flight.at.copy(target);
    return;
  }
  const rate = step.speed * (1 + flight.energy * hurry.speed);
  flight.at.lerp(target, 1 - Math.exp(-rate * delta));
}
