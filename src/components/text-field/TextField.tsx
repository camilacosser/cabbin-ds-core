"use client";

import * as React from "react";
import { Field } from "@base-ui/react/field";
import { Input } from "@base-ui/react/input";
import { Eye, EyeOff } from "lucide-react";
import { cx } from "../../utils/cx";

type InputProps = React.ComponentPropsWithoutRef<typeof Input>;

export interface TextFieldProps extends Omit<InputProps, "className" | "render"> {
  /**
   * Renders a multi-line `<textarea>` instead of a single-line `<input>`
   * (e.g. the report dialog's notes field) — still through Base UI's
   * `Field.Control` (via its own `render` prop), so label/description/
   * error/required wiring all keep working exactly as they do for the
   * single-line case. A smaller, more consistent change than a separate
   * `Textarea` component.
   */
  multiline?: boolean;
  /** Visible label. Always required — a placeholder is not a label. */
  label: string;
  /** Form field name. Base UI wires label/input `id` + `aria-describedby` from this. */
  name: string;
  /**
   * Error message to show under the field. When set, the field renders in
   * its invalid state. This is externally controlled — the DS component
   * doesn't validate; the form (in the consuming app) owns
   * that and passes the message down.
   */
  error?: string;
  /** Helper text under the field, shown when there's no `error`. */
  description?: string;
  /**
   * Marks the field required — sets the native `required` attribute. Cabbin
   * forms are required-by-default: a required field shows no marker, and a
   * field *without* `required` gets an "(Optional)" label suffix. So pass
   * `required` on every field the user must fill, or they'll all read as
   * optional.
   */
  required?: boolean;
  disabled?: boolean;
  /**
   * Layout classes for the field wrapper only (margin, width, grid/flex
   * placement) — never to restyle the input itself.
   */
  className?: string;
}

// Styling hangs off Base UI's data-attributes (`data-invalid`, `data-focused`,
// `data-disabled`, …) which the `Input` exposes when it's inside a
// `Field.Root`. No Figma design for form fields — Material 3 Expressive is
// the visual baseline, reskinned with Cabbin's field/* tokens.
//
// Height is deliberately its OWN class, applied separately per variant
// (fixed h-xxx-large for single-line, h-auto for multiline) rather than
// folded into this shared string — two same-specificity Tailwind height
// utilities in one class list don't reliably override by string order
// (it's whichever rule the compiled stylesheet happens to emit later),
// so single-line and multiline never both carry a height utility at once.
const fieldControlClasses = cx(
  "w-full rounded-regular border-thin border-solid border-field-border bg-field-background px-medium",
  "font-content text-body text-text-base placeholder:text-text-placeholder",
  "outline-none transition-colors duration-fast ease-standard",
  // Focus ring stays `ring-2` — the `ring-*` utility has no token-name form;
  // 2px === border-width/thick, noted in the README.
  "focus-visible:border-field-border-focus focus-visible:ring-2 focus-visible:ring-field-border-focus focus-visible:ring-offset-2",
  "data-[invalid]:border-field-border-error data-[invalid]:focus-visible:ring-field-border-error",
  "disabled:opacity-disabled disabled:pointer-events-none",
);

// FieldControl's exported type isn't generic over the rendered element
// (it's fixed to <input>'s event-handler generics even though `render` +
// its rest props genuinely accept any element at runtime, per Base UI's
// own "any Base UI input component works with Field" doc comment on
// FieldControl). Every prop built here is really <textarea>-shaped; the
// mismatch is purely in the exported type's generic, not a real runtime
// issue — one narrow, isolated `any` for that gap, not a broad loosening
// of this component's own public types.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function textareaFieldControlProps(required: boolean | undefined, inputProps: Record<string, unknown>): any {
  return {
    render: <textarea rows={4} />,
    required,
    className: cx(fieldControlClasses, "h-auto resize-none py-medium"),
    ...inputProps,
  };
}

const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, name, error, description, required, disabled, className, type = "text", multiline, ...props },
  ref,
) {
  // For `type="password"`:
  //  - an in-field reveal toggle (Material 3 pattern: trailing icon button
  //    swapping the input between masked and plain text — the accessible
  //    name changes rather than using `aria-pressed`, matching how
  //    password managers and screen readers handle this control);
  //  - a "Caps Lock is on" hint while the field is focused.
  const isPassword = type === "password";
  const [revealed, setRevealed] = React.useState(false);
  const [capsLock, setCapsLock] = React.useState(false);
  const effectiveType = isPassword && revealed ? "text" : type;

  const { onKeyDown, onKeyUp, onBlur, ...inputProps } = props;
  const readCaps = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (isPassword && typeof e.getModifierState === "function") {
      setCapsLock(e.getModifierState("CapsLock"));
    }
  };

  return (
    <Field.Root
      name={name}
      disabled={disabled}
      invalid={error != null ? true : undefined}
      className={cx("flex flex-col gap-small", className)}
    >
      <Field.Label className="font-content text-label font-regular text-text-base">
        {label}
        {!required && <span className="text-text-subdued"> (Optional)</span>}
      </Field.Label>

      <div className="relative">
        {multiline ? (
          // Still through Base UI's Field.Control (via its own `render`
          // prop) rather than a bare <textarea> — Field wires the same
          // id/aria-describedby/data-invalid plumbing either way. Ref
          // forwarding still assumes an <input> element (see README) —
          // no caller has needed a ref into the multiline case yet.
          <Field.Control {...textareaFieldControlProps(required, inputProps)} />
        ) : (
          <Input
            ref={ref}
            type={effectiveType}
            required={required}
            className={cx(fieldControlClasses, "h-xxx-large", isPassword && "pr-xxx-large")}
            onKeyDown={(e) => {
              readCaps(e);
              onKeyDown?.(e);
            }}
            onKeyUp={(e) => {
              readCaps(e);
              onKeyUp?.(e);
            }}
            onBlur={(e) => {
              setCapsLock(false);
              onBlur?.(e);
            }}
            {...inputProps}
          />
        )}

        {isPassword && (
          <button
            type="button"
            tabIndex={disabled ? -1 : 0}
            disabled={disabled}
            aria-label={revealed ? "Hide password" : "Show password"}
            onClick={() => setRevealed((v) => !v)}
            className={cx(
              "absolute inset-y-0 right-0 flex w-xxx-large cursor-pointer items-center justify-center rounded-regular",
              "text-text-subdued transition-colors duration-fast ease-standard",
              "hover:text-text-base",
              "outline-none focus-visible:text-text-base focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-field-border-focus",
              "disabled:cursor-not-allowed disabled:opacity-disabled disabled:pointer-events-none",
            )}
          >
            {revealed ? (
              <EyeOff className="size-relaxed" aria-hidden="true" />
            ) : (
              <Eye className="size-relaxed" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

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

      {isPassword && capsLock && (
        <p role="status" className="font-content text-caption text-semantic-warning-one">
          Caps Lock is on
        </p>
      )}
    </Field.Root>
  );
});

TextField.displayName = "TextField";

export { TextField };
