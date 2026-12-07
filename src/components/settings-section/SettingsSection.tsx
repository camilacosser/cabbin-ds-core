import * as React from "react";
import { cx } from "../../utils/cx";

export interface SettingsSectionProps {
  /** The section heading ("Personal information"). Rendered as an `h2` and used as the section's accessible name. */
  title: string;
  children: React.ReactNode;
  className?: string;
}

// Purely presentational. Built 2026-10-07 for Account settings' five
// sections (Figma node 325:10317): a 20px semibold heading over a stack of
// `SettingRow`s/`Toggle`s. The divider between sections is the PAGE's job
// (a `divide-y` on the container), not baked in here — a lone section
// shouldn't carry a stray line. The heading is an `h2`, assuming the
// page's own `h1` (`PageHeader`) sits above.
function SettingsSection({ title, children, className }: SettingsSectionProps) {
  const headingId = React.useId();
  return (
    <section aria-labelledby={headingId} className={cx("flex flex-col gap-relaxed", className)}>
      <h2 id={headingId} className="font-content text-heading-4 font-semibold text-text-base">
        {title}
      </h2>
      {children}
    </section>
  );
}

export { SettingsSection };
