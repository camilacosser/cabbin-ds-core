import type { Meta, StoryObj } from "@storybook/react";
import { ArrowRight } from "lucide-react";
import { IconNavButton } from "./IconNavButton";

const meta = {
  title: "Components/IconNavButton",
  component: IconNavButton,
  tags: ["autodocs"],
  args: {
    icon: <ArrowRight />,
    label: "View all hot posts",
  },
} satisfies Meta<typeof IconNavButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Hover to see the "slight increase in size" — the one trait this has that IconButton doesn't. */
export const Default: Story = {};

export const Disabled: Story = {
  args: { disabled: true },
};

/** Link usage — renders as a Next.js `<Link>` via Base UI's `render` polymorphism. */
export const AsLink: Story = {
  args: { render: <a href="/all" /> },
};

/** Next to a section header, its actual placement in the product. */
export const NextToSectionHeader: Story = {
  render: (args) => (
    <div className="flex items-center justify-between gap-medium">
      <h2 className="font-display text-heading-4 font-semibold text-text-base">Featured</h2>
      <IconNavButton {...args} />
    </div>
  ),
};
