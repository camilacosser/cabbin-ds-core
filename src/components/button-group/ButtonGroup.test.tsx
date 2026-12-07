import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ButtonGroup } from "./ButtonGroup";
import { Button } from "../button/Button";

describe("ButtonGroup", () => {
  it("renders both buttons, tertiary first then primary", () => {
    const { container } = render(
      <ButtonGroup
        tertiary={<Button variant="tertiary">Cancel</Button>}
        primary={<Button variant="primary">Use this photo</Button>}
      />,
    );
    const buttons = container.querySelectorAll("button");
    expect(buttons).toHaveLength(2);
    expect(buttons[0]).toHaveTextContent("Cancel");
    expect(buttons[1]).toHaveTextContent("Use this photo");
  });

  it("root is justify-between — tertiary anchored left, primary anchored right", () => {
    const { container } = render(
      <ButtonGroup
        tertiary={<Button variant="tertiary">Cancel</Button>}
        primary={<Button variant="primary">Use this photo</Button>}
      />,
    );
    expect(container.firstElementChild).toHaveClass("flex", "w-full", "justify-between");
  });

  it("caps both buttons at max-width: var(--spacing-vast) via inline style, not a className", () => {
    // Inline style, not a `max-w-vast` class — Button's own base classes
    // already carry `max-w-colossal`, and a className can't reliably
    // beat an existing same-specificity utility already on the element.
    render(
      <ButtonGroup
        tertiary={<Button variant="tertiary">Cancel</Button>}
        primary={<Button variant="primary">Use this photo</Button>}
      />,
    );
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveStyle({ maxWidth: "var(--spacing-vast)" });
    expect(screen.getByRole("button", { name: "Use this photo" })).toHaveStyle({ maxWidth: "var(--spacing-vast)" });
  });

  it("does not touch size — both buttons render at their own default (md) height", () => {
    // Regression test for the inverse of a real bug: an earlier version
    // of this component forced size="sm" on both buttons to work around
    // a real overflow at mobile widths — fixed properly since, at the
    // source, in Button's own `md` padding (see Button.tsx). ButtonGroup
    // itself should never override `size` again.
    render(
      <ButtonGroup
        tertiary={<Button variant="tertiary">Cancel</Button>}
        primary={<Button variant="primary">Use this photo</Button>}
      />,
    );
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveClass("h-xxx-large");
    expect(screen.getByRole("button", { name: "Use this photo" })).toHaveClass("h-xxx-large");
  });

  it("merges the max-width style with any style already on the buttons", () => {
    render(
      <ButtonGroup
        tertiary={<Button variant="tertiary">Cancel</Button>}
        primary={
          <Button variant="primary" style={{ color: "red" }}>
            Use this photo
          </Button>
        }
      />,
    );
    const primaryButton = screen.getByRole("button", { name: "Use this photo" });
    expect(primaryButton).toHaveStyle({ maxWidth: "var(--spacing-vast)", color: "rgb(255, 0, 0)" });
  });

  it("appends className instead of replacing the component's own classes", () => {
    const { container } = render(
      <ButtonGroup
        tertiary={<Button variant="tertiary">Cancel</Button>}
        primary={<Button variant="primary">Use this photo</Button>}
        className="mt-relaxed"
      />,
    );
    expect(container.firstElementChild).toHaveClass("mt-relaxed", "w-full");
  });

  it("both buttons are independently clickable", async () => {
    const user = userEvent.setup();
    const onTertiaryClick = vi.fn();
    const onPrimaryClick = vi.fn();
    render(
      <ButtonGroup
        tertiary={
          <Button variant="tertiary" onClick={onTertiaryClick}>
            Cancel
          </Button>
        }
        primary={
          <Button variant="primary" onClick={onPrimaryClick}>
            Use this photo
          </Button>
        }
      />,
    );
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onTertiaryClick).toHaveBeenCalledTimes(1);
    expect(onPrimaryClick).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Use this photo" }));
    expect(onPrimaryClick).toHaveBeenCalledTimes(1);
  });
});
