import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BottomSheet } from "./BottomSheet";

// Same conclusion Dialog/NavHeader/Select already reached for their own
// Base UI popups: opening a portal-based primitive under jsdom +
// user-event is unreliable (measured to hang the test process 10+
// minutes on NavHeader's Menu). These tests cover only what's closed by
// default and the trigger itself; the real open -> swipe/close round
// trip is covered by cabbin-app's Playwright e2e in a real browser.

function setup() {
  return render(
    <BottomSheet.Root>
      <BottomSheet.Trigger>Edit</BottomSheet.Trigger>
      <BottomSheet.Popup title="Preview">
        <p>Sheet content</p>
      </BottomSheet.Popup>
    </BottomSheet.Root>,
  );
}

describe("BottomSheet", () => {
  it("renders the trigger", () => {
    setup();
    expect(screen.getByRole("button", { name: "Edit" })).toBeInTheDocument();
  });

  it("the popup content is not in the DOM until opened", () => {
    setup();
    expect(screen.queryByText("Sheet content")).not.toBeInTheDocument();
    expect(screen.queryByText("Preview")).not.toBeInTheDocument();
  });

  it("the trigger is a real, keyboard-focusable button", () => {
    setup();
    const trigger = screen.getByRole("button", { name: "Edit" });
    expect(trigger.tagName).toBe("BUTTON");
  });
});
