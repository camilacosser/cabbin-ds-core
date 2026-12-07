import type { Meta, StoryObj } from "@storybook/react";
import { Avatar } from "./Avatar";

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  args: {
    initials: "CH",
    color: "cyan"
  },
  argTypes: {
    color: {
      control: "inline-radio",
      options: ["cyan", "magenta"]
    }
  }
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Cyan: Story = {};

export const Magenta: Story = {
  args: { initials: "AM", color: "magenta" },
};

/** The hero's trust-row usage: an overlapping stack, decorative (the caption next to it carries the meaning). */
export const OverlappingStack: Story = {
  render: () => (
    <div className="flex items-center" aria-hidden="true">
      <Avatar initials="CH" color="cyan" className="-mr-x-small" />
      <Avatar initials="AM" color="magenta" className="-mr-x-small" />
      <Avatar initials="CC" color="cyan" />
    </div>
  ),
};

/** A real photo (Sprint 5's profile/PersonSummary usage) — loads over the initials fallback. */
export const WithPhoto: Story = {
  args: {
    initials: "CH",
    color: "cyan",
    photoSrc: "https://picsum.photos/seed/cabbin-avatar/96/96",
    photoAlt: "Cameron Ha",
  },
};

/** A broken/missing photo URL falls back to the initials, never a blank circle. */
export const BrokenPhotoFallsBackToInitials: Story = {
  args: {
    initials: "CH",
    color: "cyan",
    photoSrc: "https://example.invalid/does-not-exist.jpg",
    photoAlt: "Cameron Ha",
  },
};

/** UserAvatar's own size (40px) — same circle, no size prop elsewhere in the DS needed to change. */
export const XXLarge: Story = {
  args: { size: "xx-large" },
};

/** The Profile page's own photo size (160px, node 300:9269 — Figma specifies 144px, flagged in the component's own comment). Confirms `rounded-full` keeps this a true circle at a size where the old fixed radius wouldn't have. */
export const Giant: Story = {
  args: {
    size: "giant",
    photoSrc: "https://picsum.photos/seed/cabbin-avatar-giant/320/320",
    photoAlt: "Cameron Ha",
  },
};

/** UserAvatar's own treatment (no ring) — see its own story/README for why. */
export const NoBorder: Story = {
  args: { bordered: false },
};
