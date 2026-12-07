# UserAvatar

The signed-in user's own avatar, rendered as a real navigation link
(NavHeader → Profile). Built specifically for that entry-point role —
not a size or style variant of plain `Avatar`.

## When to use it vs. plain `Avatar`

- **`UserAvatar`**: the current user's avatar as a clickable/tappable
  entry point to their own profile — right now, exactly one place:
  `NavHeader`.
- **`Avatar`**: everywhere else an avatar is shown — other
  people's avatars on cards and summaries (someone who ISN'T the
  viewer), and the profile page's own display of the viewer's own photo
  (not a link there — the page IS the profile).

**Changed 2026-09-14: `UserAvatar` is now 40px (`Avatar`'s own
`size="xx-large"`), with no border (`bordered={false}`) — distinct from
`Avatar`'s own 32px/bordered default.** `UserAvatar` sets both via
`Avatar`'s real props internally (not a `className` override, which
can't reliably win against `Avatar`'s own baked-in classes — see
`AvatarProps`' own doc comments in `Avatar.tsx`). No other `Avatar`
caller changed — cards, summaries, the profile
page's own photo, and the landing page's trust-row stack all still get
the original 32px/bordered look, since both props default to that when
omitted.

## `render` is required

Unlike the product cards' optional `render` (they have a
sensible non-interactive fallback, a plain `<div>`), `UserAvatar` has no
non-interactive use case — if you don't need a link, use `Avatar`
directly instead of passing a no-op render target.

## `label` is required

Same reasoning as every icon/photo-only control in this DS: the avatar
image or initials carry no text meaning on their own for assistive
tech — pass the real destination ("Profile").

## Interaction states — the scrim sits on top, not underneath

See the `IconButton`/`Button` state-layer for the more common version of
this pattern (a scrim tucked BEHIND the icon, tinting the button's own
flat background color). That doesn't work here: the visible surface is
the `Avatar` itself — a per-person color or a real photo, not a color
this DS controls — so a scrim placed behind it would be completely
hidden. `UserAvatar` instead layers a neutral dark tint ON TOP of the
avatar on hover/press (same `opacity-state-hover`/`opacity-state-pressed`
tokens and timing as everywhere else), which darkens either a color
fallback or a photo the same way — Material 3's own treatment for a
state layer over image content, not this DS's invention.

## Known deviations (pending review)

No Figma reference this sprint (session-wide OAuth gap) — reskinned per
this DS's existing tokens; the on-top-scrim interaction treatment above
is a house pattern with no Figma precedent to match yet.
