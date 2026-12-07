import type { Meta, StoryObj } from "@storybook/react";
import { SectionHeader } from "./SectionHeader";

const meta = {
  title: "Components/SectionHeader",
  component: SectionHeader,
  tags: ["autodocs"],
  args: {
    eyebrow: "What people are bringing",
    title: "Insider finds",
    tone: "onLight"
  },
  argTypes: {
    tone: {
      control: "inline-radio",
      options: ["onLight", "onDark"]
    }
  }
} satisfies Meta<typeof SectionHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OnLight: Story = {};

/** The dark "You're safe in the cabbin" usage — a differently-colored word inside the title. */
export const OnDark: Story = {
  args: {
    eyebrow: "Built by ex-crew, for crew",
    title: (
      <>
        You&rsquo;re safe in the <span className="text-brand-two">cabbin</span>
      </>
    ),
    tone: "onDark",
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
  decorators: [
    (Story) => (
      <div className="bg-brand-one p-relaxed">
        <Story />
      </div>
    ),
  ],
};
