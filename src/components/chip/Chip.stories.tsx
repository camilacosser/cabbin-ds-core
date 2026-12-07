import type { Meta, StoryObj } from "@storybook/react";
import { Chip } from "./Chip";

const meta = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  args: {
    children: "Fragile",
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongLabel: Story = {
  args: { children: "Needs cold storage" },
};

/** A request card's context-tag row — several chips wrapping. */
export const Row: Story = {
  render: () => (
    <div className="flex max-w-64 flex-wrap gap-x-small">
      <Chip>Fragile</Chip>
      <Chip>Gift</Chip>
      <Chip>Needs cold storage</Chip>
    </div>
  ),
};
