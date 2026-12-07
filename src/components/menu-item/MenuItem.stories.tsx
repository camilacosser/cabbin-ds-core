import type { Meta, StoryObj } from "@storybook/react";
import { Settings, HelpCircle, UserPlus, LogOut } from "lucide-react";
import { MenuItem } from "./MenuItem";

const meta = {
  title: "Components/MenuItem",
  component: MenuItem,
  tags: ["autodocs"],
  args: {
    icon: <Settings />,
    children: "Account settings",
  },
  argTypes: {
    render: { control: false },
    icon: { control: false },
  },
} satisfies Meta<typeof MenuItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AsLink: Story = {
  args: { render: <a href="#" /> },
};

export const Disabled: Story = {
  args: { disabled: true },
};

/** The Profile page's real "More options" list (node 300:9269) — 3 links + a log-out action. */
export const List: Story = {
  render: () => (
    <div className="flex flex-col gap-medium">
      <MenuItem icon={<Settings />} render={<a href="#" />}>
        Account settings
      </MenuItem>
      <MenuItem icon={<HelpCircle />} render={<a href="#" />}>
        Get help
      </MenuItem>
      <MenuItem icon={<UserPlus />} render={<a href="#" />}>
        Invite a friend
      </MenuItem>
      <MenuItem icon={<LogOut />} onClick={() => {}}>
        Log out
      </MenuItem>
    </div>
  ),
};
