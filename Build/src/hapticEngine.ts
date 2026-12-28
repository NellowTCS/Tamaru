import { HapticEvent } from "./types";
import { triggerHaptic as tactusTrigger } from "tactus";
import { isIOSLike } from "./platform";

let lastHapticAt = 0;

export function triggerHaptic(event: HapticEvent) {
  if (typeof document !== "undefined" && document.hidden) return;

  const minGapMs = event === "spin" ? 120 : 35;
  const now = performance.now();
  if (now - lastHapticAt < minGapMs) return;
  lastHapticAt = now;

  const patterns: Record<HapticEvent, number | number[]> = {
    grab: 40,
    release: 25,
    snap: 50,
    spin: 80,
    stop: 30,
  };

  const p = patterns[event];
  const duration = typeof p === "number" ? p : (p as number[])[0];

  try {
    if (
      !isIOSLike() &&
      typeof navigator !== "undefined" &&
      typeof navigator.vibrate === "function"
    ) {
      navigator.vibrate(duration);
      return;
    }
    tactusTrigger(duration);
  } catch {
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.vibrate === "function"
    ) {
      navigator.vibrate(duration);
    }
  }
}
