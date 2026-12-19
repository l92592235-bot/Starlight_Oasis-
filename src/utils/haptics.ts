/**
 * Safe lightweight haptic feedback wrapper for mobile devices.
 * Silently no-ops on desktop browsers or devices without Vibration API.
 */
function vibrate(pattern: number | number[]) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch {
    // Ignore vibration permission errors on restricted contexts
  }
}

export const haptics = {
  coin(streak = 1) {
    if (streak >= 8) {
      vibrate([10, 18, 12]);
    } else {
      vibrate(12);
    }
  },
  jump() {
    vibrate(18);
  },
  powerUp() {
    vibrate([18, 30, 24]);
  },
  shieldSave() {
    vibrate([30, 25, 35]);
  },
  hit() {
    vibrate([65, 40, 85]);
  },
  dayNightShift() {
    vibrate([14, 24, 14]);
  },
};
