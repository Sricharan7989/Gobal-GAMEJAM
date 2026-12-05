/**
 * An enter/leave trigger: it fires on entry, then not again until the player
 * has fully left and the cooldown has passed. Staying inside never repeats it.
 */
export function createTrigger(cooldown: number) {
  let armed = true;
  let firedAt = -Infinity;

  return {
    /** Call on entry. True if this entry should do something. */
    enter() {
      const now = performance.now() / 1000;
      const fires = armed && now - firedAt >= cooldown;
      armed = false;
      if (fires) firedAt = now;
      return fires;
    },
    /** Call once the player is well clear. */
    leave() {
      armed = true;
    },
    reset() {
      armed = true;
      firedAt = -Infinity;
    },
  };
}
