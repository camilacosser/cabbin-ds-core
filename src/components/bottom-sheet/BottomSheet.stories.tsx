import { Copy } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../button/Button";
import { ButtonGroup } from "../button-group/ButtonGroup";
import { BottomSheet } from "./BottomSheet";

const meta = {
  title: "Components/BottomSheet",
  component: BottomSheet.Root,
  tags: ["autodocs"],
} satisfies Meta<typeof BottomSheet.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Simple: Story = {
  render: () => (
    <BottomSheet.Root>
      <BottomSheet.Trigger className="rounded-medium bg-button-secondary-background px-medium py-small text-button-secondary-text">
        Open sheet
      </BottomSheet.Trigger>
      <BottomSheet.Popup title="Preview">
        <p className="font-content text-body text-text-base">Sheet content goes here.</p>
      </BottomSheet.Popup>
    </BottomSheet.Root>
  ),
};

/**
 * The real "Edit photo" flow's actual composition (Figma node
 * 316:10032). The photo sits in its own `flex-1 justify-center` wrapper
 * — specific to this composition, not something `BottomSheet` itself
 * imposes — so it centers vertically in the space between the header
 * and `ButtonGroup`, rather than sitting flush under the header.
 */
export const PhotoPreview: Story = {
  render: () => (
    <BottomSheet.Root>
      <BottomSheet.Trigger className="rounded-medium bg-button-secondary-background px-medium py-small text-button-secondary-text">
        Edit photo
      </BottomSheet.Trigger>
      <BottomSheet.Popup title="Preview">
        <div className="flex w-full flex-1 flex-col items-center justify-center">
          <div className="size-massive shrink-0 overflow-clip rounded-full">
            <img
              src="https://picsum.photos/seed/cabbin-profile-preview/512/512"
              alt=""
              className="size-full object-cover"
            />
          </div>
        </div>
        <ButtonGroup
          tertiary={<Button variant="tertiary">Cancel</Button>}
          primary={<Button variant="primary">Use this photo</Button>}
        />
      </BottomSheet.Popup>
    </BottomSheet.Root>
  ),
};

/**
 * The "Invite a friend" flow's "Copy invite code" sheet (Figma node
 * 325:10775) has no small title-bar text at all — its own big headline
 * lives in the scrollable content instead. `hideTitle` keeps the header
 * row down to just the close button, while `Drawer.Title` still renders
 * (`sr-only`) so the dialog has a real accessible name.
 */
export const InviteCode: Story = {
  render: () => (
    <BottomSheet.Root>
      <BottomSheet.Trigger className="rounded-medium bg-button-secondary-background px-medium py-small text-button-secondary-text">
        Generate invite code
      </BottomSheet.Trigger>
      <BottomSheet.Popup title="Copy invite code" hideTitle>
        <div className="flex w-full flex-col items-center gap-medium">
          <h2 className="font-display text-heading-2 font-extrabold text-text-base">Copy invite code</h2>
          <p className="text-center font-content text-body text-text-subdued">
            Generate up to 3 single-use invite codes.
          </p>
          <button
            type="button"
            className="flex w-full items-center justify-between rounded-regular border-thin border-neutral-outline px-medium py-regular font-display text-heading-4 text-text-base"
          >
            XXXXXX
            <Copy className="size-relaxed" aria-hidden="true" />
          </button>
        </div>
      </BottomSheet.Popup>
    </BottomSheet.Root>
  ),
};
