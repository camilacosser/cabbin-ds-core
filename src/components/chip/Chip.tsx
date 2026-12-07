import * as React from "react";
import { cx } from "../../utils/cx";

export interface ChipProps extends React.ComponentPropsWithoutRef<"span"> {
  /**
   * Extra classes appended to the root element (never replace the
   * component's own classes) — layout only, same convention as every
   * other component's `className`.
   */
  className?: string;
}

// Purely presentational — a static label, no state or handlers to get
// wrong — so no "use client", matching Badge/Avatar's own precedent in
// AGENTS.md. No Figma reference this sprint (session-wide OAuth gap) —
// Material 3 Expressive's "Assist chip" is the structural/visual baseline,
// reskinned with this DS's tokens; see README.
function Chip({ children, className, ...props }: ChipProps) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-large bg-surface-background-overlay px-regular py-x-small",
        "font-content text-caption text-text-subdued whitespace-nowrap",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export { Chip };
