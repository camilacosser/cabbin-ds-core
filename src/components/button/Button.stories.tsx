import type { Meta, StoryObj } from "@storybook/react";
import { Camera } from "lucide-react";
import { Button } from "./Button";

/** A simple chevron for the `trailingIcon` stories. Real usage passes the product's own icon. */
function ChevronForward() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-full" aria-hidden="true">
      <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "Join with invite code",
    variant: "primary",
    size: "md",
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["primary", "secondary", "secondaryNeutral", "tertiary"],
    },
    size: {
      control: "inline-radio",
      options: ["md", "sm"],
    },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
    leadingIcon: { control: false },
    trailingIcon: { control: false },
    render: { control: false },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: { variant: "secondary", children: "Maybe later" },
};

/** Neutral gray fill (`color/button/secondary-neutral/*`) — a filled action that shouldn't compete with a real primary/secondary on the same screen (the Profile page's "Edit" button, node 300:9269). */
export const SecondaryNeutral: Story = {
  args: { variant: "secondaryNeutral", children: "Maybe later" },
};

export const Tertiary: Story = {
  args: { variant: "tertiary", children: "Already a member? Log in" },
};

export const SmallPrimary: Story = {
  args: { size: "sm", children: "Log in" },
};

export const SmallWithTrailingIcon: Story = {
  args: { size: "sm", children: "Continue", trailingIcon: <ChevronForward /> },
};

/** The Profile page's real "Edit" button — small, secondaryNeutral, a leading `Camera` icon (size-medium, 16px, matching `size="sm"`). */
export const SmallWithLeadingIcon: Story = {
  args: { size: "sm", variant: "secondaryNeutral", children: "Edit", leadingIcon: <Camera /> },
};

export const Disabled: Story = {
  args: { disabled: true },
};

/** Spinner + label while an action is in flight; not activatable, `aria-busy`. */
export const Loading: Story = {
  args: { loading: true, children: "Submitting…" },
};

export const LoadingSmall: Story = {
  args: { loading: true, size: "sm", children: "Saving…" },
};

export const AsLink: Story = {
  args: {
    children: "Join with invite code",
    render: <a href="#signup" />,
    nativeButton: false,
  },
};

/** Every variant at both sizes, for a quick visual scan in review. */
export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-medium">
      {(["primary", "secondary", "secondaryNeutral", "tertiary"] as const).map((variant) => (
        <div key={variant} className="flex items-center gap-medium">
          <Button {...args} variant={variant} size="md">
            {variant} md
          </Button>
          <Button {...args} variant={variant} size="sm">
            {variant} sm
          </Button>
        </div>
      ))}
    </div>
  ),
  args: { children: undefined },
};
