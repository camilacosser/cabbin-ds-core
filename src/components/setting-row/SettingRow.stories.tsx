import type { Meta, StoryObj } from "@storybook/react";
import { SettingRow } from "./SettingRow";

const meta = {
  title: "Components/SettingRow",
  component: SettingRow,
  tags: ["autodocs"],
  args: { title: "Airline", value: "Emirates", actionLabel: "Edit" },
  argTypes: { render: { control: false } },
  decorators: [
    (Story) => (
      <div className="w-colossal max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SettingRow>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A personal-information field: small label, value, and an "Edit" action bottom-aligned to the value. */
export const Field: Story = {};

/** Masked values are the caller's job — the row just shows what it's given. */
export const MaskedField: Story = { args: { title: "Email address", value: "a***m@gmail.com" } };

export const FieldActionNotAvailableYet: Story = { args: { disabled: true } };

/** Title + helper line + a text action (Login & security › Password). */
export const TitleWithDescription: Story = {
  args: { title: "Password", strong: true, value: undefined, description: "Last updated 2 months ago.", actionLabel: "Update" },
};

/** The whole row is the button; a chevron signals it leads somewhere (Privacy section). */
export const ChevronRow: Story = {
  args: {
    title: "Cookie preferences",
    value: undefined,
    actionLabel: undefined,
    chevron: true,
    description: "Control what type of cookies you’d like to allow on Cabbin",
  },
};

export const ChevronRowTitleOnly: Story = {
  args: { title: "Delete my account", value: undefined, actionLabel: undefined, chevron: true },
};
