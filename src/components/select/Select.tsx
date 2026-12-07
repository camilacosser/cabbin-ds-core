"use client";

import * as React from "react";
import { Field } from "@base-ui/react/field";
import { Select as BaseSelect } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import { cx } from "../../utils/cx";

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps {
  /** Visible label. Always required. */
  label: string;
  /** Form field name — Base UI renders a hidden input under this for form submission. */
  name: string;
  /** The options, in display order. */
  items: SelectOption[];
  /** Controlled value. */
  value?: string;
  /** Uncontrolled initial value (e.g. to default a field to its most common answer). */
  defaultValue?: string;
  /**
   * Called with the new value. Base UI's own handler also passes an event
   * details object — that's normalised away here so callers just get the
   * string.
   */
  onValueChange?: (value: string) => void;
  /** Shown in the trigger until a value is chosen. Not a label substitute. */
  placeholder?: string;
  /**
   * Error message to show under the field. When set, the field renders in
   * its invalid state. Externally controlled — the form owns validation.
   */
  error?: string;
  /** Helper text under the field, shown when there's no `error`. */
  description?: string;
  /**
   * Sets the field required. Cabbin forms are required-by-default: a
   * required field shows no marker, an un-`required` one gets an
   * "(Optional)" label suffix. See TextField for the full note.
   */
  required?: boolean;
  disabled?: boolean;
  /** Layout classes for the field wrapper only. */
  className?: string;
}

// No Figma design for form fields — Material 3 Expressive is the visual
// baseline, reskinned with Cabbin tokens. The trigger deliberately mirrors
// TextField's input box. Token deviations are flagged in
// docs/components.json / README.
const triggerClasses = cx(
  "group/trigger inline-flex h-xxx-large w-full cursor-pointer items-center justify-between gap-small",
  "rounded-regular border-thin border-solid border-field-border bg-field-background px-medium",
  "font-content text-body text-text-base text-left",
  "outline-none transition-colors duration-fast ease-standard",
  "data-[placeholder]:text-text-placeholder",
  "data-[popup-open]:border-field-border-focus",
  "focus-visible:border-field-border-focus focus-visible:ring-2 focus-visible:ring-field-border-focus focus-visible:ring-offset-2",
  "data-[invalid]:border-field-border-error data-[invalid]:focus-visible:ring-field-border-error",
  "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-disabled data-[disabled]:pointer-events-none",
);

const popupClasses = cx(
  // `--anchor-width` / `--available-height` are Base UI positioning vars
  // (computed at runtime), not design tokens — same category as `min-h-dvh`.
  "max-h-[var(--available-height)] min-w-[var(--anchor-width)] overflow-y-auto",
  "rounded-regular border-thin border-solid border-field-border bg-field-background py-x-small shadow-elevation",
  "outline-none",
);

const itemClasses = cx(
  "flex cursor-default items-center justify-between gap-small px-medium py-small",
  "font-content text-body text-text-base outline-none",
  // The highlighted option uses the overlay surface — the DS has no
  // purpose-built interaction-state colour (flagged in components.json).
  "data-[highlighted]:bg-surface-background-overlay",
  "data-[selected]:font-semibold",
  "data-[disabled]:opacity-disabled data-[disabled]:pointer-events-none",
);

function Select({
  label,
  name,
  items,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  error,
  description,
  required,
  disabled,
  className,
}: SelectProps) {
  return (
    <Field.Root
      name={name}
      disabled={disabled}
      invalid={error != null ? true : undefined}
      className={cx("flex flex-col gap-small", className)}
    >
      <Field.Label
        nativeLabel={false}
        render={<span />}
        className="font-content text-label font-regular text-text-base"
      >
        {label}
        {!required && <span className="text-text-subdued"> (Optional)</span>}
      </Field.Label>

      <BaseSelect.Root
        name={name}
        items={items}
        value={value}
        defaultValue={defaultValue}
        required={required}
        disabled={disabled}
        onValueChange={
          onValueChange ? (next) => onValueChange((next as string | null) ?? "") : undefined
        }
      >
        <BaseSelect.Trigger className={triggerClasses}>
          <BaseSelect.Value className="truncate" placeholder={placeholder} />
          <BaseSelect.Icon className="shrink-0 text-text-subdued transition-transform duration-fast ease-standard group-data-[popup-open]/trigger:rotate-180">
            <ChevronDown className="size-relaxed" aria-hidden="true" />
          </BaseSelect.Icon>
        </BaseSelect.Trigger>

        <BaseSelect.Portal>
          {/* z-[60]: the Positioner is `position: fixed` (its own stacking
              context) with no z-index of its own — nested inside a Dialog
              (z-50), it painted BEHIND the dialog with no z-index override,
              so a click at the option's on-screen position actually hit
              the dialog's content underneath (measured directly: Playwright
              reported the dialog's own textarea "intercepts pointer
              events"). Explicit z-[60] beats Dialog's z-50; see Select's
              README for the full diagnosis. */}
          <BaseSelect.Positioner alignItemWithTrigger={false} sideOffset={4} className="z-[60]">
            <BaseSelect.Popup className={popupClasses}>
              <BaseSelect.List>
                {items.map((item) => (
                  <BaseSelect.Item key={item.value} value={item.value} className={itemClasses}>
                    <BaseSelect.ItemText>{item.label}</BaseSelect.ItemText>
                    <BaseSelect.ItemIndicator className="shrink-0">
                      <Check className="size-relaxed" aria-hidden="true" />
                    </BaseSelect.ItemIndicator>
                  </BaseSelect.Item>
                ))}
              </BaseSelect.List>
            </BaseSelect.Popup>
          </BaseSelect.Positioner>
        </BaseSelect.Portal>
      </BaseSelect.Root>

      {description != null && error == null && (
        <Field.Description className="font-content text-caption text-text-subdued">
          {description}
        </Field.Description>
      )}

      {error != null && (
        <Field.Error match className="font-content text-caption text-field-text-error">
          {error}
        </Field.Error>
      )}
    </Field.Root>
  );
}

export { Select };
