import { useEffect } from "react";

/** Mounts only once everything beside it in the Suspense boundary has loaded. */
export default function SceneReady({ onReady }: { onReady: () => void }) {
  useEffect(onReady, [onReady]);
  return null;
}
