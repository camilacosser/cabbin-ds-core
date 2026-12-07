"use client";

import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { IconButton } from "../icon-button/IconButton";
import { cx } from "../../utils/cx";

/**
 * A generic modal — title, optional description, a close button, and a
 * `children` slot for whatever the caller composes inside (the report
 * flow: `Select` + `TextField multiline` + `Button`, per its own
 * README). Compound-component shape (`Dialog.Root`/`Trigger`/`Popup`),
 * same convention as `Menu`/`Toast` — the caller owns open state and
 * form logic; this component owns styling + Base UI's dialog behavior
 * (focus trap, Escape-to-close, backdrop click, ARIA role/labelling).
 */
const Root = BaseDialog.Root;
const Trigger = BaseDialog.Trigger;

export interface DialogPopupProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

function Popup({ title, description, children, className }: DialogPopupProps) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 z-40 bg-surface-background/80 transition-opacity duration-normal ease-standard data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
      <BaseDialog.Popup
        className={cx(
          "fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-colossal -translate-x-1/2 -translate-y-1/2",
          "rounded-x-large bg-surface-background p-relaxed shadow-elevation",
          "transition-all duration-normal ease-standard data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
          className,
        )}
      >
        <div className="flex items-start justify-between gap-medium">
          <div className="flex flex-col gap-x-small">
            <BaseDialog.Title className="font-display text-heading-4 text-text-base">
              {title}
            </BaseDialog.Title>
            {description && (
              <BaseDialog.Description className="font-content text-caption text-text-subdued">
                {description}
              </BaseDialog.Description>
            )}
          </div>
          {/* Was a hand-styled icon with no button-shaped container at
              all — replaced with the real IconButton component so this
              is a real button, not a one-off (see IconButton's README
              "Known deviations" for the visual change this is). */}
          <BaseDialog.Close render={<IconButton icon={<X />} label="Close" className="shrink-0" />} />
        </div>
        <div className="mt-relaxed flex flex-col gap-relaxed">{children}</div>
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  );
}

const Dialog = { Root, Trigger, Popup, Close: BaseDialog.Close };

export { Dialog };
