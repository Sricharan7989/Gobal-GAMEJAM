import { usePropTransform, type Placement } from "@/lib/props";
import { PROPS, type PropId } from "@/lib/world-config";
import Prop from "../Prop";

/** A prop from the PROPS table, following its sliders. */
export default function PlacedProp({
  id,
  instances,
}: {
  id: PropId;
  instances?: Placement[];
}) {
  const transform = usePropTransform(id);
  const { url, lift, selfLight } = PROPS[id];

  return (
    <Prop
      url={url}
      lift={lift}
      selfLight={selfLight}
      instances={instances}
      {...transform}
    />
  );
}
