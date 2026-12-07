import * as React from "react";
import { ChevronRight } from "lucide-react";
import { cx } from "../../utils/cx";

export interface SettingRowProps {
  /**
   * With `value`: a small subdued field label above the value ("Airline").
   * Without: the row's own 16px title ("Password", "Cookie preferences").
   */
  title: string;
  /** The current value of a field row, already formatted/masked by the caller (e.g. "Emirates", "a***m@gmail.com"). */
  value?: string;
  /** Subdued 14px helper line under a title-only row. Ignored when `value` is set. */
  description?: string;
  /** Semibold title (Password, notification group headings). Ignored when `value` is set. */
  strong?: boolean;
  /**
   * A text action on the right ("Edit", "Update"): link-coloured, semibold,
   * underlined. Mutually exclusive with `chevron`.
   */
  actionLabel?: string;
  /**
   * Makes the WHOLE row the interactive element, with a trailing chevron
   * — a row that leads somewhere (Cookie preferences, Delete my account).
   * Mutually exclusive with `actionLabel`.
   */
  chevron?: boolean;
  onAction?: React.MouseEventHandler;
  /**
   * Renders the action (or, with `chevron`, the whole row) as this
   * element instead of a `<button>` — e.g. `render={<Link href="/x" />}`.
   * Same simple `cloneElement` pattern as `MenuItem`/`FooterLink`.
   */
  render?: React.ReactElement;
  /**
   * The action exists in the design but isn't available yet: rendered
   * dimmed and inert, and skipped by the tab order. Not a loading state.
   */
  disabled?: boolean;
  className?: string;
}

// Purely presentational — no state of its own, so no "use client" (the
// caller's onAction may need one, same as MenuItem). Built 2026-10-07
// from Account settings' repeated row shapes (Figma node 325:10317): the
// personal-information field rows, Password, and the Privacy rows.
function SettingRow({
  title,
  value,
  description,
  strong = false,
  actionLabel,
  chevron = false,
  onAction,
  render,
  disabled = false,
  className,
}: SettingRowProps) {
  const isField = value !== undefined;

  const text = isField ? (
    <div className="flex min-w-px flex-1 flex-col gap-x-small text-left">
      <span className="font-content text-label font-regular text-text-subdued">{title}</span>
      <span className="truncate font-content text-body font-regular text-text-base">{value}</span>
    </div>
  ) : (
    <div className="flex min-w-px flex-1 flex-col gap-x-small text-left">
      <span className={cx("font-content text-body text-text-base", strong ? "font-semibold" : "font-regular")}>{title}</span>
      {description && <span className="font-content text-label font-regular text-text-subdued">{description}</span>}
    </div>
  );

  const interactive = cx(
    "outline-none focus-visible:ring-2 focus-visible:ring-interactive-primary focus-visible:ring-offset-2",
    disabled ? "pointer-events-none cursor-not-allowed opacity-disabled" : "cursor-pointer",
  );

  // `render` clones its element with our className/handlers/children; for
  // a disabled link there's no native disabled state, so it's taken out of
  // the tab order and marked aria-disabled instead.
  function interactiveElement(className: string, children: React.ReactNode, ariaLabel?: string) {
    if (render) {
      return React.cloneElement(
        render,
        {
          className: cx(className, (render.props as { className?: string }).className),
          onClick: onAction,
          "aria-label": ariaLabel,
          ...(disabled ? { "aria-disabled": true, tabIndex: -1 } : {}),
        } as React.HTMLAttributes<HTMLElement>,
        children,
      );
    }
    return (
      <button type="button" className={className} onClick={onAction} disabled={disabled} aria-label={ariaLabel}>
        {children}
      </button>
    );
  }

  if (chevron) {
    return interactiveElement(
      cx("flex w-full items-center gap-medium", interactive, className),
      <>
        {text}
        {/* Subdued 24px chevron, same as MenuItem's — not Figma's placeholder "X" glyph. */}
        <ChevronRight className="size-relaxed shrink-0 text-text-subdued" aria-hidden="true" />
      </>,
    );
  }

  return (
    // Field rows bottom-align the action with the value line (Figma's
    // `items-end`); title rows centre it against the title block.
    <div className={cx("flex w-full gap-medium", isField ? "items-end" : "items-center", className)}>
      {text}
      {actionLabel &&
        interactiveElement(
          cx("shrink-0 rounded-regular font-content text-body font-semibold text-interactive-link underline", interactive),
          actionLabel,
          // Several rows each say "Edit" — name which one, keeping the
          // visible word first so the accessible name contains it.
          `${actionLabel} ${title.toLowerCase()}`,
        )}
    </div>
  );
}

export { SettingRow };
