import { useEffect, useState } from "react";

/**
 * False for the first frame. drei's Html creates its own React root in an
 * effect; mounted straight away, dev mode's double effect run races that root
 * and can leave it empty.
 */
export function useDeferredMount() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  return ready;
}
