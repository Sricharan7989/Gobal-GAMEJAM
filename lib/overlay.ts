/**
 * The HUD elements that follow something in the world. React renders them
 * once; the projector inside the canvas then moves them every frame.
 */
export interface OverlayNode {
  element: HTMLElement;
  width: number;
  height: number;
}

export const overlayNodes = new Map<string, OverlayNode>();

export const overlayRef = (key: string) => (element: HTMLElement | null) => {
  if (!element) return;
  // Measured once: nothing in these ever changes size.
  const { offsetWidth: width, offsetHeight: height } = element;
  overlayNodes.set(key, { element, width, height });
  return () => {
    overlayNodes.delete(key);
  };
};

export const overlayKey = {
  station: (id: string) => `station:${id}`,
  member: (id: string) => `member:${id}`,
  throneArrow: "throneArrow",
};
