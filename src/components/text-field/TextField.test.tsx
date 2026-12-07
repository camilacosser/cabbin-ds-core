import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { TextField } from "./TextField";

describe("TextField", () => {
  it("associates the label with the input", () => {
    render(<TextField label="First name" name="firstName" required />);
    // getByLabelText only resolves if label/input are wired via id/htmlFor.
    expect(screen.getByLabelText("First name")).toBe(
      screen.getByRole("textbox"),
    );
  });

  it("renders a description and wires it via aria-describedby", () => {
    render(
      <TextField label="Staff number" name="staffNumber" description="As printed on your airline ID" />,
    );
    const input = screen.getByRole("textbox");
    const described = input.getAttribute("aria-describedby");
    expect(described).toBeTruthy();
    expect(screen.getByText("As printed on your airline ID").id).toBe(described);
  });

  it("marks a required field with the native attribute and no visible marker", () => {
    render(<TextField label="Email" name="email" required />);
    expect(screen.getByRole("textbox")).toBeRequired();
    // Cabbin forms are required-by-default: no asterisk, no "(Optional)".
    expect(screen.queryByText(/optional/i)).not.toBeInTheDocument();
    expect(screen.queryByText("*", { exact: false })).not.toBeInTheDocument();
  });

  it("labels an un-required field '(Optional)'", () => {
    render(<TextField label="Middle name" name="middle" />);
    expect(screen.getByRole("textbox")).not.toBeRequired();
    expect(screen.getByText(/\(optional\)/i)).toBeInTheDocument();
  });

  it("shows the error, hides the description, and flags the input invalid", () => {
    render(
      <TextField
        label="Email"
        name="email"
        description="We'll only use this to reach you"
        error="Enter a valid email address"
      />,
    );
    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveClass("data-[invalid]:border-field-border-error");
    expect(screen.getByText("Enter a valid email address")).toBeInTheDocument();
    expect(
      screen.queryByText("We'll only use this to reach you"),
    ).not.toBeInTheDocument();
    // Error message is wired into aria-describedby.
    expect(input.getAttribute("aria-describedby")).toBe(
      screen.getByText("Enter a valid email address").id,
    );
  });

  it("disables the input", () => {
    render(<TextField label="Airline" name="airline" disabled />);
    expect(screen.getByRole("textbox")).toBeDisabled();
  });

  it("fires onChange as the user types", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TextField label="First name" name="firstName" onChange={onChange} />);
    await user.type(screen.getByRole("textbox"), "Amelia");
    expect(onChange).toHaveBeenCalled();
    expect(screen.getByRole("textbox")).toHaveValue("Amelia");
  });

  it("forwards the ref to the input element", () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<TextField label="First name" name="firstName" ref={ref} />);
    expect(ref.current).toBe(screen.getByRole("textbox"));
  });

  it("appends className to the wrapper without replacing the input's own classes", () => {
    const { container } = render(
      <TextField label="First name" name="firstName" className="mt-medium" />,
    );
    expect(container.firstElementChild).toHaveClass("mt-medium");
    expect(container.firstElementChild).toHaveClass("flex", "flex-col");
    expect(screen.getByRole("textbox")).toHaveClass("bg-field-background");
  });

  describe("password reveal toggle", () => {
    it("only appears for type=password", () => {
      const { rerender } = render(<TextField label="Email" name="email" type="email" />);
      expect(screen.queryByRole("button", { name: /password/i })).not.toBeInTheDocument();
      rerender(<TextField label="Password" name="password" type="password" />);
      expect(screen.getByRole("button", { name: /show password/i })).toBeInTheDocument();
    });

    it("toggles the input between masked and plain text", async () => {
      const user = userEvent.setup();
      render(<TextField label="Password" name="password" type="password" required />);
      const input = screen.getByLabelText("Password");
      expect(input).toHaveAttribute("type", "password");

      await user.click(screen.getByRole("button", { name: /show password/i }));
      expect(input).toHaveAttribute("type", "text");
      expect(screen.getByRole("button", { name: /hide password/i })).toBeInTheDocument();

      await user.click(screen.getByRole("button", { name: /hide password/i }));
      expect(input).toHaveAttribute("type", "password");
    });

    it("the toggle is a non-submitting button", () => {
      render(<TextField label="Password" name="password" type="password" />);
      expect(screen.getByRole("button", { name: /show password/i })).toHaveAttribute(
        "type",
        "button",
      );
    });

    it("disables the toggle when the field is disabled", () => {
      render(<TextField label="Password" name="password" type="password" disabled />);
      expect(screen.getByRole("button", { name: /show password/i })).toBeDisabled();
    });

    it("shows a cursor-pointer hand on hover — a native <button> has no pointer cursor by default", () => {
      render(<TextField label="Password" name="password" type="password" />);
      expect(screen.getByRole("button", { name: /show password/i })).toHaveClass("cursor-pointer");
    });

    it("shows a Caps Lock hint while typing with Caps Lock on, hides it on blur", async () => {
      const user = userEvent.setup();
      render(
        <>
          <TextField label="Password" name="password" type="password" required />
          <button type="button">elsewhere</button>
        </>,
      );
      await user.click(screen.getByLabelText("Password"));
      expect(screen.queryByText(/caps lock is on/i)).not.toBeInTheDocument();

      await user.keyboard("{CapsLock}a");
      expect(screen.getByText(/caps lock is on/i)).toBeInTheDocument();

      await user.keyboard("{CapsLock}b");
      expect(screen.queryByText(/caps lock is on/i)).not.toBeInTheDocument();

      await user.keyboard("{CapsLock}c");
      expect(screen.getByText(/caps lock is on/i)).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: "elsewhere" }));
      expect(screen.queryByText(/caps lock is on/i)).not.toBeInTheDocument();
    });

    it("never shows the Caps Lock hint on a non-password field", async () => {
      const user = userEvent.setup();
      render(<TextField label="Name" name="name" />);
      await user.click(screen.getByRole("textbox"));
      await user.keyboard("{CapsLock}ABC");
      expect(screen.queryByText(/caps lock/i)).not.toBeInTheDocument();
    });

    it("still forwards a caller's onKeyDown / onBlur", async () => {
      const user = userEvent.setup();
      const onKeyDown = vi.fn();
      const onBlur = vi.fn();
      render(
        <>
          <TextField
            label="Password"
            name="password"
            type="password"
            required
            onKeyDown={onKeyDown}
            onBlur={onBlur}
          />
          <button type="button">elsewhere</button>
        </>,
      );
      await user.click(screen.getByLabelText("Password"));
      await user.keyboard("x");
      expect(onKeyDown).toHaveBeenCalled();
      await user.click(screen.getByRole("button", { name: "elsewhere" }));
      expect(onBlur).toHaveBeenCalled();
    });

    it("keeps password-manager attributes on the input", () => {
      render(
        <TextField
          label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
        />,
      );
      expect(screen.getByLabelText("Password")).toHaveAttribute(
        "autocomplete",
        "new-password",
      );
    });
  });

  it("passes through native input attributes (type, autoComplete, placeholder)", () => {
    render(
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
      />,
    );
    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("type", "email");
    expect(input).toHaveAttribute("autocomplete", "email");
    expect(input).toHaveAttribute("placeholder", "you@example.com");
  });

  describe("multiline", () => {
    it("renders a textarea instead of an input", () => {
      render(<TextField label="Notes" name="notes" multiline required />);
      const field = screen.getByLabelText("Notes");
      expect(field.tagName).toBe("TEXTAREA");
    });

    it("still wires label, description, and error the same as the single-line case", () => {
      render(
        <TextField
          label="Notes"
          name="notes"
          multiline
          description="Optional context for the reviewer"
          required
        />,
      );
      expect(screen.getByText("Optional context for the reviewer")).toBeInTheDocument();

      const { rerender } = render(
        <TextField label="Notes" name="notes2" multiline error="Say a bit more" required />,
      );
      expect(screen.getByText("Say a bit more")).toBeInTheDocument();
      rerender(<TextField label="Notes" name="notes2" multiline error="Say a bit more" required />);
    });

    it("accepts typed input like a normal field", async () => {
      const user = userEvent.setup();
      render(<TextField label="Notes" name="notes" multiline required />);
      const field = screen.getByLabelText("Notes");
      await user.type(field, "Please handle with care");
      expect(field).toHaveValue("Please handle with care");
    });

    it("does not render the password-reveal toggle (multiline is never type=password)", () => {
      render(<TextField label="Notes" name="notes" multiline required />);
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });
});
