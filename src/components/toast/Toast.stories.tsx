import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../button/Button";
import { ToastProvider, useToast } from "./Toast";

const meta = {
  title: "Components/Toast",
  component: ToastProvider,
  tags: ["autodocs"],
  // Every story below supplies its own `render`, which ignores `args` —
  // this default only exists to satisfy ToastProvider's required
  // `children` prop for the type checker.
  args: { children: null },
} satisfies Meta<typeof ToastProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

function Demo({
  label,
  toast,
}: {
  label: string;
  toast: Parameters<ReturnType<typeof useToast>["add"]>[0];
}) {
  const manager = useToast();
  return (
    <Button variant="primary" size="sm" onClick={() => manager.add(toast)}>
      {label}
    </Button>
  );
}

/** The success case — profile photo save, report submitted. */
export const Success: Story = {
  render: () => (
    <ToastProvider>
      <Demo label="Show success toast" toast={{ title: "Profile updated." }} />
    </ToastProvider>
  ),
};

export const WithDescription: Story = {
  render: () => (
    <ToastProvider>
      <Demo
        label="Show toast with description"
        toast={{ title: "Report submitted.", description: "Our team will take a look shortly." }}
      />
    </ToastProvider>
  ),
};

export const ErrorType: Story = {
  render: () => (
    <ToastProvider>
      <Demo
        label="Show error toast"
        toast={{ title: "Something went wrong.", type: "error", description: "Please try again." }}
      />
    </ToastProvider>
  ),
};

/** Two queued at once — hover to expand the stack and dismiss individually. */
export const Stacked: Story = {
  render: () => (
    <ToastProvider>
      <div className="flex gap-small">
        <Demo label="Add toast A" toast={{ title: "First toast" }} />
        <Demo label="Add toast B" toast={{ title: "Second toast" }} />
      </div>
    </ToastProvider>
  ),
};
