import * as React from "react";
import { cx } from "../../utils/cx";

type SectionHeaderTone = "onLight" | "onDark";

export interface SectionHeaderProps {
  /** Small label above the title, e.g. "WHAT PEOPLE ARE BRINGING". Pass normal casing — the component uppercases it. */
  eyebrow: string;
  /**
   * The heading itself. A plain string for a single-color title; a
   * fragment/span when part of it needs a different color (e.g. "You're
   * safe in the <span className="text-brand-two">cabbin</span>").
   */
  title: React.ReactNode;
  /**
   * Which background this sits on. `onLight` (default) = brand-one text,
   * for the light sections. `onDark` = white text, for a dark section like
   * "You're safe in the cabbin".
   */
  tone?: SectionHeaderTone;
  /**
   * Extra classes appended to the root element (never replace the
   * component's own classes) — layout only.
   */
  className?: string;
}

const toneClasses: Record<SectionHeaderTone, string> = {
  onLight: "text-brand-one",
  onDark: "text-text-white"
};

// Purely presentational — no state, no handlers — so no "use client". Text
// color comes from `tone` on the root and both lines inherit it
// (currentColor), matching how Figma's own instances only recolor the
// wrapping frame, never the eyebrow/title text nodes themselves.
function SectionHeader({ eyebrow, title, tone = "onLight", className }: SectionHeaderProps) {
  return (
    <div className={cx("flex flex-col gap-x-small", toneClasses[tone], className)}>
      <p className="font-display text-label font-regular uppercase leading-normal">{eyebrow}</p>
      <p className="font-display text-heading-2 font-extrabold uppercase leading-none">{title}</p>
    </div>
  );
}

export { SectionHeader };
