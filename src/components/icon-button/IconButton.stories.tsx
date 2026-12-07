import type { Meta, StoryObj } from "@storybook/react";
import { Menu as MenuIcon, Bell, X } from "lucide-react";
import { IconButton } from "./IconButton";

const meta = {
  title: "Components/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  args: {
    icon: <MenuIcon />,
    label: "Menu",
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: { disabled: true },
};

// Two other real early uses — Dialog's own close control, and the
// notification-bell shape the README flags as the reason this is a
// generic `icon` prop rather than a fixed hamburger glyph.
export const AsDialogClose: Story = {
  args: { icon: <X />, label: "Close" },
};

export const AsNotifications: Story = {
  args: { icon: <Bell />, label: "Notifications" },
};
