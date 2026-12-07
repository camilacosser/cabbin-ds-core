import type { Meta, StoryObj } from "@storybook/react";
import { ButtonGroup } from "./ButtonGroup";
import { Button } from "../button/Button";

const meta = {
  title: "Components/ButtonGroup",
  component: ButtonGroup,
  tags: ["autodocs"],
  args: {
    tertiary: <Button variant="tertiary">Cancel</Button>,
    primary: <Button variant="primary">Use this photo</Button>,
  },
  argTypes: {
    tertiary: { control: false },
    primary: { control: false },
  },
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Loading: Story = {
  args: {
    primary: (
      <Button variant="primary" loading>
        Use this photo
      </Button>
    ),
  },
};

/**
 * A wide row (the real "Edit photo" bottom-sheet footer usage, Figma
 * node 316:10032, at a desktop sheet width) — both buttons stay capped
 * at 200px and anchored to their own margin, leaving empty space
 * between them, rather than either one growing to fill the row.
 */
export const WideContainer: Story = {
  render: () => (
    <div className="max-w-colossal">
      <ButtonGroup
        tertiary={<Button variant="tertiary">Cancel</Button>}
        primary={<Button variant="primary">Use this photo</Button>}
      />
    </div>
  ),
};

/** A row narrower than 2×200px — both buttons still fit at their own natural width, with less (or no) empty space between them. */
export const NarrowContainer: Story = {
  render: () => (
    <div className="max-w-80">
      <ButtonGroup
        tertiary={<Button variant="tertiary">Cancel</Button>}
        primary={<Button variant="primary">Use this photo</Button>}
      />
    </div>
  ),
};
