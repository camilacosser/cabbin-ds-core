import type { Meta, StoryObj } from "@storybook/react";
import { Toggle } from "./Toggle";

const meta = {
  title: "Components/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  args: { label: "Email" },
  decorators: [
    (Story) => (
      <div className="w-colossal max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {};

export const On: Story = { args: { defaultChecked: true } };

/** Can't be switched off. Dimmed; still focusable and announced as read-only. */
export const LockedOn: Story = { args: { defaultChecked: true, locked: true } };

/** Can't be switched on. */
export const LockedOff: Story = { args: { label: "WhatsApp", locked: true } };

/** Hover (8% layer) and pressed (12%) are interactive states — hover or hold the mouse down on the switch. */
export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-relaxed">
      <Toggle label="Off" />
      <Toggle label="On" defaultChecked />
      <Toggle label="Locked on" defaultChecked locked />
      <Toggle label="Locked off" locked />
    </div>
  ),
};
