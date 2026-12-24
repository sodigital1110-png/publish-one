// Runs `cb` once the visitor first scrolls, taps, clicks, moves the mouse or presses a key (at once if they
// already have). Returns a function that cancels it.
//
// Why: the homepage showreel, the flower animation and the reel galleries on service, case study and landing
// pages used to put a <video> element in the page straight away. Google indexes a video only on a page whose
// main content is that one video (its watch page at /videos/<slug>), and it reported every one of those
// galleries in Search Console as "Video isn't on a watch page", 21 in all (December 2026). Those sections sit
// below the first screen, so a visitor always scrolls before reaching them and sees no difference; Google's
// crawler never scrolls or taps, so it sees the poster images and the links to each watch page instead.
const EVENTS = ["scroll", "wheel", "pointerdown", "pointermove", "touchstart", "keydown"];

let engaged = false;
const waiting = new Set();

function engage() {
  if (engaged) return;
  engaged = true;
  EVENTS.forEach((e) => window.removeEventListener(e, engage, { passive: true }));
  waiting.forEach((cb) => cb());
  waiting.clear();
}

export function afterEngagement(cb) {
  if (typeof window === "undefined") return () => {};
  if (engaged) {
    cb();
    return () => {};
  }
  if (waiting.size === 0) EVENTS.forEach((e) => window.addEventListener(e, engage, { passive: true }));
  waiting.add(cb);
  return () => waiting.delete(cb);
}
