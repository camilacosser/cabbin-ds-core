"use client";

import * as React from "react";
import { Switch } from "@base-ui/react/switch";
import { Check } from "lucide-react";
import { cx } from "../../utils/cx";

export interface ToggleProps {
  /** Visible label, left of the switch. Also the switch's accessible name (the whole row is a `<label>`). */
  label: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /**
   * The switch can't be changed — "locked on" when checked, "locked off"
   * when not. Maps to Base UI's `readOnly` (not `disabled`): a locked
   * switch stays focusable and a screen reader announces its state plus
   * "read only", instead of the control vanishing from the tab order.
   * Dimmed with `opacity-disabled` and a not-allowed cursor.
   */
  locked?: boolean;
  name?: string;
  className?: string;
}

// Built 2026-10-07 for the Account settings notification rows (Figma
// nodes 341:699 on / 341:713 off). Wraps Base UI's Switch — checked
// state, keyboard (Space), role="switch", form integration all come from
// the primitive. Visuals are Figma's: 48×32 track, 28px thumb in both
// states (not M3's small-off/large-on handle), `text-base` track when on,
// `interactive-secondary` (#868685, an exact match) when off. Deviations
// from Figma, both on request: a Lucide `Check` shows in the thumb when on
// (Figma's placeholder glyph was a close "X"), and Material 3's state
// layers are added — Figma has none.
//
// M3 states covered: off, on, hover (8% layer behind the thumb), pressed
// (12%), focus-visible ring, locked on, locked off.
function Toggle({ label, checked, defaultChecked, onCheckedChange, locked = false, name, className }: ToggleProps) {
  // Base UI's Switch renders a <span role="switch">, which a wrapping
  // <label> does NOT name (only labelable elements like <button>/<input>
  // are associated). Verified in a real browser's accessibility tree:
  // the switch had no name. So the name is wired explicitly.
  const labelId = React.useId();
  return (
    <label className={cx("flex w-full items-center justify-between gap-medium", locked ? "cursor-not-allowed" : "cursor-pointer", className)}>
      <span id={labelId} className="font-content text-body font-regular text-text-base">{label}</span>
      <Switch.Root
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={onCheckedChange ? (next) => onCheckedChange(next) : undefined}
        readOnly={locked}
        aria-labelledby={labelId}
        name={name}
        className={cx(
          "group relative flex h-x-large w-xxx-large shrink-0 items-center rounded-medium p-tiny outline-none",
          "bg-interactive-secondary data-[checked]:bg-text-base",
          "transition-colors duration-fast ease-standard",
          "focus-visible:ring-2 focus-visible:ring-interactive-primary focus-visible:ring-offset-2",
          "data-[readonly]:cursor-not-allowed data-[readonly]:opacity-disabled",
        )}
      >
        <Switch.Thumb
          className={cx(
            "relative isolate flex size-large shrink-0 items-center justify-center rounded-full bg-surface-background text-text-base",
            "transition-transform duration-fast ease-standard data-[checked]:translate-x-medium",
            // M3 state layer: a 40px circle centred on the thumb, in the
            // track's own dark colour, overflowing the 32px track like
            // M3's. Suppressed while locked.
            "before:pointer-events-none before:absolute before:left-1/2 before:top-1/2 before:-z-10 before:size-xx-large before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:bg-text-base before:opacity-0 before:transition-opacity before:duration-fast before:ease-standard",
            "group-hover:before:opacity-state-hover group-active:before:opacity-state-pressed",
            "group-data-[readonly]:before:hidden",
          )}
        >
          <Check
            className="size-medium opacity-0 transition-opacity duration-fast ease-standard group-data-[checked]:opacity-100"
            aria-hidden="true"
          />
        </Switch.Thumb>
      </Switch.Root>
    </label>
  );
}

export { Toggle };
