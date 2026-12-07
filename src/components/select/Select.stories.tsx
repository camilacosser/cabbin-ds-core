import type { Meta, StoryObj } from "@storybook/react";
import { Select } from "./Select";

const AIRLINES = [
  { label: "Emirates", value: "EK" },
  { label: "Other", value: "OTHER" },
];

const REFERRAL = [
  { label: "Crew community", value: "crew_community" },
  { label: "Friends & family", value: "friends_family" },
  { label: "Social media", value: "social_media" },
  { label: "Other", value: "other" },
];

const meta = {
  title: "Components/Select",
  component: Select,
  tags: ["autodocs"],
  args: {
    label: "Airline",
    name: "airline",
    items: AIRLINES,
    placeholder: "Choose one",
    // Required-by-default: a required field has no marker; an un-required
    // one gets an "(Optional)" label suffix.
    required: true,
  },
  argTypes: {
    items: { control: false },
    value: { control: false },
    error: { control: "text" },
    description: { control: "text" },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
    onValueChange: { control: false },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** No `required` → the label picks up an "(Optional)" suffix. */
export const Optional: Story = {
  args: { label: "Preferred hub", name: "hub", required: false },
};

/** `defaultValue` pre-selects the most common answer. */
export const WithDefault: Story = {
  args: { defaultValue: "EK" },
};

export const WithDescription: Story = {
  args: { description: "Pick the airline printed on your ID." },
};

export const WithError: Story = {
  args: { error: "Select an airline." },
};

export const Disabled: Story = {
  args: { defaultValue: "EK", disabled: true },
};

/** A longer option list — the "how did you hear about us?" waitlist field. */
export const FourOptions: Story = {
  args: {
    label: "How did you hear about us?",
    name: "referralSource",
    items: REFERRAL,
    placeholder: "Choose one",
  },
};

export const AllStates: Story = {
  render: () => (
    <div className="flex w-full max-w-colossal flex-col gap-relaxed">
      <Select label="Airline" name="a" items={AIRLINES} required placeholder="Choose one" />
      <Select label="Preferred hub" name="b" items={AIRLINES} />
      <Select label="Airline" name="c" items={AIRLINES} required defaultValue="EK" />
      <Select label="Airline" name="d" items={AIRLINES} required error="Select an airline." />
      <Select label="Airline" name="e" items={AIRLINES} required defaultValue="EK" disabled />
    </div>
  ),
  args: { label: "", name: "", items: AIRLINES },
};
