import type Lenis from "lenis";

/**
 * Smooth scrolling is disabled for performance: no Lenis instance is created,
 * so the helpers below fall back to native scrolling.
 */
const activeLenis: Lenis | null = null;

export function useLenis() {
  return activeLenis;
}

/**
 * Jumps to an absolute offset without easing, cancelling any scroll animation
 * already in flight.
 *
 * Both calls are needed. Lenis' own `scrollTo` early-returns without touching
 * the DOM when the requested target already matches its internal one, so it
 * alone cannot be trusted to move the page; and moving the page without it
 * would leave Lenis easing back towards a stale target on its next frame.
 * The native call runs second, which also makes Lenis re-read the real position
 * from the resulting scroll event.
 */
export function scrollToInstant(offset: number) {
  activeLenis?.scrollTo(offset, { immediate: true, force: true });
  window.scrollTo(0, offset);
}

export function stopLenis() {
  activeLenis?.stop();
}

export function startLenis() {
  activeLenis?.start();
}
