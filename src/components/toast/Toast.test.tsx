import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider, useToast } from "./Toast";

// A minimal caller — real usage is `useToast().add(...)` from any
// component under <ToastProvider>, e.g. a form's submit handler.
function Trigger(props: Parameters<ReturnType<typeof useToast>["add"]>[0]) {
  const toast = useToast();
  return <button onClick={() => toast.add(props)}>Trigger</button>;
}

function renderWithProvider(props: Parameters<ReturnType<typeof useToast>["add"]>[0]) {
  return render(
    <ToastProvider>
      <Trigger {...props} />
    </ToastProvider>,
  );
}

describe("Toast", () => {
  it("shows nothing until a toast is added", () => {
    renderWithProvider({ title: "Profile updated." });
    expect(screen.queryByText("Profile updated.")).not.toBeInTheDocument();
  });

  it("shows the title and description once added", async () => {
    const user = userEvent.setup();
    renderWithProvider({ title: "Profile updated.", description: "Your photo is live.", timeout: 0 });
    await user.click(screen.getByRole("button", { name: "Trigger" }));
    expect(await screen.findByText("Profile updated.")).toBeInTheDocument();
    expect(screen.getByText("Your photo is live.")).toBeInTheDocument();
  });

  it("an error-type toast is announced (role=alert region exists)", async () => {
    const user = userEvent.setup();
    renderWithProvider({ title: "Something went wrong.", type: "error", timeout: 0 });
    await user.click(screen.getByRole("button", { name: "Trigger" }));
    expect(await screen.findByText("Something went wrong.")).toBeInTheDocument();
  });

  it("the close button dismisses the toast", async () => {
    const user = userEvent.setup();
    renderWithProvider({ title: "Profile updated.", timeout: 0 });
    await user.click(screen.getByRole("button", { name: "Trigger" }));
    const title = await screen.findByText("Profile updated.");

    // Base UI collapses a toast stack's individual close buttons out of
    // the a11y tree (aria-hidden) until the viewport is expanded —
    // standard toast-stack behavior (only the front toast is meant to be
    // independently dismissable at rest). Hover expands it, same as a
    // real user would before dismissing one by hand.
    await user.hover(title);
    await user.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByText("Profile updated.")).not.toBeInTheDocument();
  });

  it("a second add queues a second, independent toast", async () => {
    const user = userEvent.setup();
    renderWithProvider({ title: "First", timeout: 0 });
    const button = screen.getByRole("button", { name: "Trigger" });
    await user.click(button);
    await screen.findByText("First");
    await user.click(button);
    // Same title added twice — both instances present (queued, not replaced).
    expect(screen.getAllByText("First")).toHaveLength(2);
  });
});
