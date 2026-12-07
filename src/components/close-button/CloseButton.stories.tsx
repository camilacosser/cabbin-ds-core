import type { Meta, StoryObj } from "@storybook/react";
import { CloseButton } from "./CloseButton";

const meta = {
  title: "Components/CloseButton",
  component: CloseButton,
  tags: ["autodocs"],
} satisfies Meta<typeof CloseButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: { disabled: true },
};

/** BottomSheet's own real usage — a white circle on a white sheet surface. */
export const OnASheetSurface: Story = {
  render: () => (
    <div className="w-full rounded-x-large bg-surface-background p-large shadow-elevation">
      <CloseButton />
    </div>
  ),
};
