"use client";

import * as React from "react";
import { Drawer } from "@base-ui/react/drawer";
import { CloseButton } from "../close-button/CloseButton";
import { cx } from "../../utils/cx";

/**
 * A mobile-style modal that slides up from the bottom — title, a close
 * button, and a `children` slot (the "Edit photo" flow: a photo preview
 * + `ButtonGroup`, per its own README). Compound-component shape
 * (`BottomSheet.Root`/`Trigger`/`Popup`), same convention as `Dialog` —
 * the caller owns open state; this component owns styling + Base UI's
 * drawer behavior (swipe-to-dismiss, focus trap, Escape-to-close,
 * backdrop click, ARIA).
 *
 * Built on `@base-ui/react/drawer`, NOT `Dialog` — Base UI ships a
 * dedicated primitive for exactly this (gesture/swipe support,
 * `swipeDirection` defaulting to `"down"`) rather than `Dialog`'s
 * centered-only positioning. Per AGENTS.md's "use Base UI, don't
 * hand-roll behavior" rule, faking a slide-up-with-swipe-to-dismiss on
 * top of `Dialog` would be exactly the kind of interaction logic that
 * rule exists to avoid — `Drawer` already has it built in.
 */
const Root = Drawer.Root;
const Trigger = Drawer.Trigger;

export interface BottomSheetPopupProps {
  title: string;
  /**
   * Visually hides the title bar's own title text (still rendered, for
   * the dialog's real accessible name — screen readers still announce
   * it) while keeping the close button visible. For a sheet whose
   * `children` already carries its own large headline as part of the
   * content (the "Invite a friend" flow's "Copy invite code" sheet,
   * Figma node 325:10775) — showing the same text twice, once small in
   * the title bar and again large in the content, would be visibly
   * redundant. Defaults to `false` (the "Edit photo" sheet's own
   * small-title-bar look, unchanged).
   */
  hideTitle?: boolean;
  children: React.ReactNode;
  className?: string;
}

function Popup({ title, hideTitle = false, children, className }: BottomSheetPopupProps) {
  return (
    <Drawer.Portal>
      <Drawer.Backdrop className="fixed inset-0 z-40 bg-surface-background/80 transition-opacity duration-normal ease-standard data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
      {/* items-end (mobile, bottom-anchored) -> sm:items-center (a
          floating panel, once it's no longer edge-to-edge, is centered
          on screen — both axes: justify-center already handles
          horizontal at every width). */}
      <Drawer.Viewport className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
        <Drawer.Popup
          className={cx(
            "flex w-full flex-col items-center gap-relaxed overflow-y-auto overscroll-contain bg-surface-background p-large shadow-elevation",
            // Top corners only, flush with the bottom edge — matches a
            // sheet that's part of the screen at mobile widths. Once it's
            // no longer edge-to-edge (sm: and up, capped by max-w-colossal
            // below), it reads as a floating panel, so all four corners
            // round out there instead.
            "rounded-t-x-large sm:rounded-x-large",
            "sm:max-w-colossal",
            // h-[80dvh] (not max-h) at mobile so sparse content (a
            // header + a photo + two buttons) still visually fills most
            // of the screen, matching both Figma's own near-full-height
            // frame and standard modal-bottom-sheet sizing — 80% of the
            // viewport height is the exact figure Base UI's own official
            // bottom-sheet example uses (see its docs' Backdrop/Popup
            // demo, `max-h-[calc(80vh+3rem)]`), and lines up with the
            // common native convention of leaving a sliver of the
            // backdrop visible above the sheet rather than going edge to
            // edge vertically. sm:h-auto reverts to content-sized once
            // it's a centered floating panel.
            "h-[80dvh] sm:h-auto",
            // The transform is Base UI Drawer's own gesture-tracking
            // mechanism, not just an enter/exit animation — `Drawer`
            // continuously updates `--drawer-swipe-movement-y` while the
            // user is actively dragging the sheet, so the resting
            // transform MUST reference that variable (not a plain
            // `translate-y-0`/no-class default) for the sheet to visually
            // follow the user's finger during a swipe-to-dismiss gesture.
            // This is Base UI's own documented pattern (see
            // `@base-ui/react`'s Drawer docs, the bottom-sheet demo's
            // Popup className) — copied here rather than reinvented, per
            // this DS's "preserve the primitive's own characteristics"
            // rule for anything that's actual interaction behavior, not
            // just visual styling.
            "[transform:translateY(var(--drawer-swipe-movement-y))] transition-transform duration-normal ease-standard",
            "data-[starting-style]:[transform:translateY(100%)] data-[ending-style]:[transform:translateY(100%)]",
            // No text-selection drag conflicts while actively swiping,
            // and a snappier close when the user swiped with real
            // velocity — both straight from Base UI's own demo.
            "data-[swiping]:select-none data-[ending-style]:duration-[calc(var(--drawer-swipe-strength)*400ms)]",
            className,
          )}
        >
          {/* A 3-column grid, not relative+absolute positioning — a
              className can't reliably beat a class already on the same
              element (a wrapped button's own root often already carries
              `relative`; an earlier version's `className="absolute
              left-0"` lost that fight silently, leaving the close button
              NOT actually pinned left, the same class of bug this DS has
              hit before on TextField/HotCard). The empty third column is
              real, not redundant — with two equal `1fr` side columns,
              the middle (`auto`-width) column centers on the FULL row
              regardless of what does or doesn't occupy either side,
              which a two-column layout can't guarantee. When `hideTitle`
              is set there's nothing to center against, so the row is
              just a plain flex-start instead of the 3-column grid. */}
          <div className={hideTitle ? "flex w-full items-center" : "grid w-full grid-cols-[1fr_auto_1fr] items-center"}>
            <Drawer.Close render={<CloseButton className={hideTitle ? undefined : "justify-self-start"} />} />
            {/* Figma's own literal spec for this title (node 316:10032):
                Host Grotesk SemiBold 16px — font-display/text-body/
                font-semibold, not Dialog's own no-Figma-reference
                text-heading-4 default; a direct reference wins here.
                `sr-only` when `hideTitle` — the dialog's real accessible
                name still needs a real Title element, just not a
                visible, redundant one. */}
            <Drawer.Title className={cx("font-display text-body font-semibold text-text-base", hideTitle ? "sr-only" : "col-start-2")}>
              {title}
            </Drawer.Title>
          </div>
          {/* flex-1 at mobile so this wrapper actually claims the
              remaining height inside the h-[80dvh] popup above, giving
              its own justify-between something real to distribute
              (header / this content, spread apart) — matches Figma's
              own justify-between spread across its near-full-height
              frame. sm:flex-none/sm:justify-start collapses back to a
              plain content-sized stack once the popup itself is
              content-sized (sm:h-auto above). */}
          <Drawer.Content className="flex w-full flex-1 flex-col items-center justify-between gap-relaxed sm:flex-none sm:justify-start">
            {children}
          </Drawer.Content>
        </Drawer.Popup>
      </Drawer.Viewport>
    </Drawer.Portal>
  );
}

const BottomSheet = { Root, Trigger, Popup, Close: Drawer.Close };

export { BottomSheet };
