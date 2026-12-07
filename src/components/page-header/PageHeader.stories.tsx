import type { Meta, StoryObj } from "@storybook/react";
import { PageHeader } from "./PageHeader";

const meta = {
  title: "Components/PageHeader",
  component: PageHeader,
  tags: ["autodocs"],
  args: {
    title: "Profile",
  },
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The other internal, non-feed pages this component is meant for as they're built. */
export const OtherTitles: Story = {
  render: () => (
    <div className="flex flex-col gap-relaxed">
      <PageHeader title="Profile" />
      <PageHeader title="Account settings" />
      <PageHeader title="Account settings" />
    </div>
  ),
};
