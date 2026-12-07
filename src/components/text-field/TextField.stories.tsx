import type { Meta, StoryObj } from "@storybook/react";
import { TextField } from "./TextField";

const meta = {
  title: "Components/TextField",
  component: TextField,
  tags: ["autodocs"],
  args: {
    label: "First name",
    name: "firstName",
    placeholder: "As on your airline ID",
    // Cabbin forms are required-by-default — a required field carries no
    // marker; an un-required one gets an "(Optional)" label suffix.
    required: true,
  },
  argTypes: {
    error: { control: "text" },
    description: { control: "text" },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
    type: { control: false },
    ref: { control: false },
  },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** No `required` → the label picks up an "(Optional)" suffix. */
export const Optional: Story = {
  args: { label: "Middle name", name: "middleName", required: false, placeholder: undefined },
};

export const WithDescription: Story = {
  args: {
    label: "Staff number",
    name: "staffNumber",
    description: "As printed on your airline ID.",
  },
};

export const WithError: Story = {
  args: {
    label: "Email",
    name: "email",
    type: "email",
    error: "Enter a valid email address.",
  },
};

/** An error replaces the description while it's present. */
export const ErrorReplacesDescription: Story = {
  args: {
    label: "Email",
    name: "email",
    type: "email",
    description: "We'll only use this to reach you about your application.",
    error: "That email has already applied.",
  },
};

export const Disabled: Story = {
  args: { label: "Airline", name: "airline", value: "Emirates", disabled: true },
};

/**
 * `type="password"` adds an in-field reveal toggle (Material 3 pattern).
 * The toggle's accessible name flips between "Show password" / "Hide
 * password"; the input keeps whatever `autoComplete` you pass
 * (`current-password` on sign-in, `new-password` on set/reset).
 */
export const Password: Story = {
  args: {
    label: "Password",
    name: "password",
    type: "password",
    placeholder: undefined,
    autoComplete: "current-password",
    defaultValue: "hunter2hunter2",
  },
};

export const PasswordDisabled: Story = {
  args: { ...Password.args, disabled: true },
};

export const PasswordWithError: Story = {
  args: { ...Password.args, error: "Use at least 10 characters." },
};

export const Prefilled: Story = {
  args: { defaultValue: "Amelia" },
};

/** Every state stacked, for a quick visual scan in review. */
export const AllStates: Story = {
  render: () => (
    <div className="flex w-full max-w-colossal flex-col gap-relaxed">
      <TextField label="First name" name="a" required placeholder="As on your airline ID" />
      <TextField label="Middle name" name="b" />
      <TextField label="Staff number" name="c" required description="As printed on your airline ID." />
      <TextField label="Email" name="d" type="email" required error="Enter a valid email address." />
      <TextField label="Airline" name="e" value="Emirates" required disabled />
    </div>
  ),
  args: { label: "", name: "" },
};
