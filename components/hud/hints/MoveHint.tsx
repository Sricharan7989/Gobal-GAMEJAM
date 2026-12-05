import { world } from "@/lib/content";
import Key from "./Key";

export default function MoveHint() {
  return (
    <>
      <div className="grid grid-cols-3 gap-1">
        <Key label={world.moveKeys.up} className="col-start-2" />
        <Key label={world.moveKeys.left} className="col-start-1" />
        <Key label={world.moveKeys.down} />
        <Key label={world.moveKeys.right} />
      </div>
      <p className="font-display text-lg font-semibold text-hi">
        {world.moveHint}
      </p>
      <p className="text-sm text-lo">{world.runHint}</p>
    </>
  );
}
