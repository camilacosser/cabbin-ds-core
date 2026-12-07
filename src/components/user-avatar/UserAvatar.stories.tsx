import type { Meta, StoryObj } from "@storybook/react";
import { UserAvatar } from "./UserAvatar";

const meta = {
  title: "Components/UserAvatar",
  component: UserAvatar,
  tags: ["autodocs"],
  args: {
    render: <a href="#" />,
    label: "Profile",
    initials: "CH",
    color: "cyan",
  },
} satisfies Meta<typeof UserAvatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithPhoto: Story = {
  args: {
    photoSrc: "https://picsum.photos/seed/cabbin-user-avatar/64/64",
    photoAlt: "Cameron Ha",
  },
};

export const Magenta: Story = {
  args: { color: "magenta", initials: "RO" },
};
