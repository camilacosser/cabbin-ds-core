import * as React from "react";
import { cx } from "../../utils/cx";

type CappableElement = React.ReactElement<{ className?: string; style?: React.CSSProperties }>;

export interface ButtonGroupProps {
  /**
   * The main action — anchored to the row's right margin. Typically a
   * `variant="primary"` `Button`.
   */
  primary: CappableElement;
  /**
   * The lower-emphasis action — anchored to the row's left margin.
   * Typically a `variant="tertiary"` `Button`.
   */
  tertiary: CappableElement;
  /**
   * Extra classes appended to the root element (never replace the
   * component's own classes) — layout only.
   */
  className?: string;
}

const MAX_WIDTH_STYLE: React.CSSProperties = { maxWidth: "var(--spacing-vast)" };

function capWidth(element: CappableElement): CappableElement {
  return React.cloneElement(element, {
    style: { ...element.props.style, ...MAX_WIDTH_STYLE },
  });
}

// Purely a layout wrapper — no state, no handlers of its own (the caller
// configures each Button's own onClick/loading/disabled), so no "use
// client". Built 2026-09-19 for the "Edit photo" bottom sheet's footer
// (Figma node 316:10032: tertiary "Cancel" + primary "Use this photo"),
// this DS's original first-planned component (see docs/components.json's
// history — the registry's very first entry was originally named
// "ButtonGroup" before being renamed to a generic placeholder; this is
// that component, finally built for real).
//
// Deliberately takes two already-configured `<Button>` elements rather
// than re-exposing Button's own prop surface (variant/size/loading/
// onClick/render/...) as a second, parallel API — same "thin wrapper,
// don't duplicate a sibling component's props" reasoning `Dialog`/
// `BottomSheet` already follow for Base UI.
//
// Root is `justify-between`, not a `gap` + `flex-1` split (an earlier
// version's approach) — on request: tertiary anchored to the row's left
// margin, primary anchored to the right margin, each capped at a max
// width of `spacing/vast` (200px) rather than one of them growing to
// fill whatever's left. Both buttons get that cap via an inline `style`
// (`maxWidth: var(--spacing-vast)`), not a `max-w-vast` className —
// `Button`'s own base classes already carry `max-w-colossal` (350px),
// and a className can't reliably beat an existing same-specificity
// utility already on the element (the exact TextField/HotCard/
// BottomSheet-close-button class of bug this DS keeps re-finding);
// an inline style always wins over any class, guaranteed, so this is
// the one case in this DS that reaches for `style` over `className` on
// purpose.
function ButtonGroup({ primary, tertiary, className }: ButtonGroupProps) {
  return (
    <div className={cx("flex w-full items-center justify-between", className)}>
      {capWidth(tertiary)}
      {capWidth(primary)}
    </div>
  );
}

export { ButtonGroup };
