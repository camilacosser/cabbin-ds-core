import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../button/Button";
import { Select } from "../select/Select";
import { TextField } from "../text-field/TextField";
import { Dialog } from "./Dialog";

const meta = {
  title: "Components/Dialog",
  component: Dialog.Root,
  tags: ["autodocs"],
} satisfies Meta<typeof Dialog.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Simple: Story = {
  render: () => (
    <Dialog.Root>
      <Dialog.Trigger className="rounded-medium bg-button-secondary-background px-medium py-small text-button-secondary-text">
        Open dialog
      </Dialog.Trigger>
      <Dialog.Popup title="Delete this photo?" description="This can't be undone.">
        <div className="flex justify-end gap-small">
          <Dialog.Close className="rounded-medium bg-button-secondary-background px-medium py-small text-button-secondary-text">
            Cancel
          </Dialog.Close>
          <button className="rounded-medium bg-button-primary-background px-medium py-small text-button-primary-text">
            Delete
          </button>
        </div>
      </Dialog.Popup>
    </Dialog.Root>
  ),
};

/** A report form composed inside the Dialog. */
export const ReportForm: Story = {
  render: () => (
    <Dialog.Root>
      <Dialog.Trigger className="rounded-medium bg-button-secondary-background px-medium py-small text-button-secondary-text">
        Report this request
      </Dialog.Trigger>
      <Dialog.Popup title="Report this request">
        <Select
          label="Reason"
          name="reason"
          items={[
            { label: "Suspicious request", value: "suspicious_request" },
            { label: "Scam", value: "scam" },
            { label: "Harassment", value: "harassment" },
            { label: "Inappropriate content", value: "inappropriate_content" },
            { label: "Other", value: "other" },
          ]}
          placeholder="Choose a reason"
          required
        />
        <TextField label="Notes" name="notes" multiline />
        <Button variant="primary" className="w-full">
          Submit report
        </Button>
      </Dialog.Popup>
    </Dialog.Root>
  ),
};
