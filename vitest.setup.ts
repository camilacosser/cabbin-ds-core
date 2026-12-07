import "@testing-library/jest-dom/vitest";

// jsdom doesn't implement these, and Base UI's interactive primitives
// (Select, Menu, Popover, …) call them during pointer/keyboard handling.
// Without the stubs, `user-event` interactions against those components
// hang. Only stub what's missing — real browser behaviour is covered by
// cabbin-app's Playwright e2e.
if (typeof window !== "undefined") {
  if (!Element.prototype.scrollIntoView) {
    Element.prototype.scrollIntoView = () => {};
  }
  if (!Element.prototype.hasPointerCapture) {
    Element.prototype.hasPointerCapture = () => false;
  }
  if (!Element.prototype.setPointerCapture) {
    Element.prototype.setPointerCapture = () => {};
  }
  if (!Element.prototype.releasePointerCapture) {
    Element.prototype.releasePointerCapture = () => {};
  }
  // Base UI's non-native-button controls (Switch) re-dispatch a click as a
  // PointerEvent on Space/Enter keyup; jsdom has MouseEvent but no PointerEvent.
  if (!("PointerEvent" in window)) {
    (window as unknown as { PointerEvent: typeof MouseEvent }).PointerEvent = class PointerEvent extends MouseEvent {} as typeof MouseEvent;
  }
  const w = window as typeof window & { ResizeObserver?: typeof ResizeObserver };
  if (!w.ResizeObserver) {
    w.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver;
  }
}
