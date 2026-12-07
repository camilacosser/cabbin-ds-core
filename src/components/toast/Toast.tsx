"use client";

import * as React from "react";
import { Toast as BaseToast } from "@base-ui/react/toast";

// This subpath's CJS build only exposes the consolidated `Toast`
// namespace, not a flat `useToastManager` named export, even though the
// package's own .d.ts declares one at the top level — destructuring off
// the namespace works under both resolutions.
const { useToastManager } = BaseToast;
import { CircleCheck, CircleX, X } from "lucide-react";
import { cx } from "../../utils/cx";

export interface ToastProviderProps {
  children: React.ReactNode;
}

/**
 * Mount once, near the root of the app (cabbin-app wraps its root layout
 * with this) — every `useToast().add(...)` call anywhere in the tree
 * queues onto the same viewport rendered here. See README for why this
 * is a Provider + hook rather than a single drop-in-per-use component.
 */
function ToastProvider({ children }: ToastProviderProps) {
  return (
    <BaseToast.Provider>
      {children}
      <BaseToast.Portal>
        <BaseToast.Viewport
          className={cx(
            "fixed inset-x-0 bottom-0 z-50 flex flex-col items-center gap-small p-medium",
            "sm:inset-x-auto sm:right-0 sm:items-end",
          )}
        >
          <ToastList />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
}

const iconFor: Record<string, React.ReactNode> = {
  error: <CircleX className="size-relaxed shrink-0 text-semantic-negative-two" aria-hidden="true" />,
};
const defaultIcon = (
  <CircleCheck className="size-relaxed shrink-0 text-semantic-positive-two" aria-hidden="true" />
);

function ToastList() {
  const { toasts } = useToastManager();
  return (
    <>
      {toasts.map((toast) => (
        <BaseToast.Root
          key={toast.id}
          toast={toast}
          className={cx(
            "flex w-full max-w-colossal items-start gap-small rounded-medium bg-surface-background p-medium shadow-elevation",
            // Slide-in/out, driven by Base UI's own transition-status data
            // attribute — no motion tokens exist yet (same gap flagged
            // since Marquee); duration/easing here are literal.
            "transition-all duration-normal ease-standard",
            "data-[starting-style]:translate-y-2 data-[starting-style]:opacity-0",
            "data-[ending-style]:opacity-0",
          )}
        >
          {iconFor[toast.type ?? ""] ?? defaultIcon}
          <div className="flex min-w-0 flex-1 flex-col gap-x-small">
            {toast.title != null && (
              <BaseToast.Title className="font-content text-label font-semibold text-text-base">
                {toast.title}
              </BaseToast.Title>
            )}
            {toast.description != null && (
              <BaseToast.Description className="font-content text-caption text-text-subdued">
                {toast.description}
              </BaseToast.Description>
            )}
          </div>
          <BaseToast.Close
            aria-label="Dismiss"
            className={cx(
              "shrink-0 rounded-regular text-text-subdued transition-colors duration-fast ease-standard",
              "hover:text-text-base",
              "outline-none focus-visible:text-text-base focus-visible:ring-2 focus-visible:ring-field-border-focus",
            )}
          >
            <X className="size-relaxed" aria-hidden="true" />
          </BaseToast.Close>
        </BaseToast.Root>
      ))}
    </>
  );
}

/**
 * Call from any component under `<ToastProvider>` to queue a toast:
 * `useToast().add({ title: "Profile updated." })`. Re-exported from Base
 * UI as-is — no wrapping needed, it already returns exactly the
 * `{ toasts, add, close, update, promise }` shape a caller needs, and
 * cabbin-ds shouldn't invent a parallel API for what's already correct.
 */
const useToast = useToastManager;

export { ToastProvider, useToast };
