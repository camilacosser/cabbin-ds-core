import * as React from "react";
import { Avatar, type AvatarPersonProps } from "../avatar/Avatar";
import { cx } from "../../utils/cx";

// A `type` intersection, not `interface extends` — `AvatarPersonProps`
// includes `PhotoProps`' union (photoSrc/photoAlt "both or neither"),
// and an interface can't extend a type with a union in it. Same
// constraint `AvatarProps` itself works around, in `Avatar.tsx`.
export type UserAvatarProps = AvatarPersonProps & {
  /**
   * Renders as this element instead of a plain `<span>` — e.g.
   * `render={<Link href="/profile" />}`. Required: a `UserAvatar` with
   * nowhere to go isn't this component's use case (plain `Avatar` is,
   * for a purely decorative avatar elsewhere). Simple element-cloning,
   * same reasoning as `HotCard`/`RequestCard`'s own `render` — a link
   * needs no Base UI primitive to be correct.
   */
  render: React.ReactElement;
  /**
   * Accessible name for the link — the photo/initials underneath carry
   * no text meaning on their own (see `AGENTS.md`'s icon rule, same
   * principle applied to an avatar-as-link).
   */
  label: string;
  className?: string;
};

// The signed-in user's OWN avatar, used as a real navigation entry point
// (NavHeader → Profile) — distinct from plain `Avatar`, which stays
// purely decorative (PersonSummary, HotCard/RequestCard's owner info,
// the profile page's own display of itself). Composes `Avatar` for the
// actual circle rendering rather than duplicating it — this component
// only adds the interactive shell around it.
function UserAvatar({ render, label, className, ...avatarProps }: UserAvatarProps) {
  const rootClassName = cx(
    "relative isolate inline-flex rounded-full outline-none",
    "focus-visible:ring-2 focus-visible:ring-interactive-primary focus-visible:ring-offset-2",
    // The scrim sits ON TOP of the avatar (an `::after`, not Button's own
    // `::before`/`-z-10` trick) — Button's state layer works by tinting
    // ITS OWN flat background color; an avatar's visible surface is a
    // per-person color or photo, not a color this DS controls, so a
    // scrim placed BEHIND it (Button's approach) would be fully hidden.
    // A neutral dark tint on top darkens either kind of content the same
    // way, matching Material 3's own "state layer over image content"
    // treatment. See IconButton's README for the contrasting case where
    // Button's exact trick DOES apply unchanged.
    "after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:bg-text-base after:opacity-0 after:transition-opacity after:duration-fast after:ease-standard",
    "hover:after:opacity-state-hover active:after:opacity-state-pressed",
    className,
  );

  return React.cloneElement(
    render,
    {
      "aria-label": label,
      className: cx(rootClassName, (render.props as { className?: string }).className),
    },
    // xx-large (40px), no border — this component's own size and
    // treatment, via Avatar's real props (not a className override,
    // which can't reliably win against Avatar's own baked-in size/border
    // classes — see both props' doc comments on AvatarProps). Every
    // other Avatar caller (the landing page's trust-row stack included)
    // is untouched — both props default to the original x-large/bordered
    // behavior when omitted.
    <Avatar {...avatarProps} size="xx-large" bordered={false} />,
  );
}

export { UserAvatar };
