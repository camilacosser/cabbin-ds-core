import * as React from "react";
import { cx } from "../../utils/cx";

export interface PageHeaderProps extends Omit<React.ComponentPropsWithoutRef<"h1">, "title"> {
  /**
   * The page's own title — e.g. "Profile". Named `title` for readability
   * at the call site (`<PageHeader title="Profile" />`), which shadows
   * and replaces the native `<h1>` `title` HTML attribute (the hover
   * tooltip) — nothing in this DS uses that attribute today.
   */
  title: React.ReactNode;
  /**
   * Extra classes appended to the root element (never replace the
   * component's own classes) — layout only, same convention as every
   * other component's `className`.
   */
  className?: string;
}

// Purely presentational — a static title, no state or handlers — so no
// "use client" (same reasoning as Chip/Stat/SafetyPoint). Built
// 2026-09-19, extracted from the Profile page's own bare <h1> (Figma
// node 300:9269: font-display/text-heading-3/font-semibold/text-base) so
// every internal, non-feed page (Profile today; Account settings, My
// Requests, etc. as they're built) renders its own page title the exact
// same way instead of each page re-typing the same three classes.
//
// Deliberately just a title — no back button, no trailing action, no
// eyebrow. Nothing built so far needs one (Profile's own "More options"
// list, not this header, is where its actions live) — see this DS's own
// "don't design for hypothetical future requirements" rule. Extend this
// component, don't fork a second one, the day a real internal page needs
// e.g. a back chevron or a trailing action.
//
// Distinct from `SectionHeader` (the landing page's marketing sections,
// eyebrow + big display-weight title) and `FeedSectionHeader` (a feed's
// OWN inner section title, e.g. "Featured") — this is the one PAGE
// title for a whole internal screen, not a section within one.
function PageHeader({ title, className, ...props }: PageHeaderProps) {
  return (
    <h1
      className={cx("font-display text-heading-3 font-semibold text-text-base", className)}
      {...props}
    >
      {title}
    </h1>
  );
}

export { PageHeader };
