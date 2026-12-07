import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Dialog } from "./Dialog";

// Same conclusion NavHeader/Select already reached for their own Base UI
// popups: opening a dialog under jsdom + user-event is unreliable and,
// for a portal-based primitive like this, was separately measured (on
// NavHeader's Menu) to hang the test process for 10+ minutes. These
// tests cover only what's closed-by-default and the trigger itself; the
// real open -> fill -> submit -> close round trip is covered by
// cabbin-app's Playwright e2e in a real browser.

function setup() {
  return render(
    <Dialog.Root>
      <Dialog.Trigger>Report this request</Dialog.Trigger>
      <Dialog.Popup title="Report this request">
        <p>Form content</p>
      </Dialog.Popup>
    </Dialog.Root>,
  );
}

describe("Dialog", () => {
  it("renders the trigger", () => {
    setup();
    expect(screen.getByRole("button", { name: "Report this request" })).toBeInTheDocument();
  });

  it("the popup content is not in the DOM until opened", () => {
    setup();
    expect(screen.queryByText("Form content")).not.toBeInTheDocument();
  });

  it("the trigger is a real, keyboard-focusable button", () => {
    setup();
    const trigger = screen.getByRole("button", { name: "Report this request" });
    expect(trigger.tagName).toBe("BUTTON");
  });
});
