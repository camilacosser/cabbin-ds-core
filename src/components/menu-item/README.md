# MenuItem

An icon + label row in a vertical list of actions/destinations — the
Profile page's "More options" list: "Account settings", "Get help",
"Invite a friend", "Log out". Built 2026-09-19 for that one screen —
no other usage yet, so props stay minimal rather than anticipating ones
a second caller might need.

## Button by default, link when you pass `render`

Unlike `FooterLink` (always a link), this component is as often an
action trigger ("Log out") as a navigation item (the other three), so
the safe default root is a native `<button type="button">` — a button
with no `href` still makes sense; a link with no `href` doesn't. Pass
`render={<Link href="/settings" />}` (same simple `React.cloneElement`
pattern as the other link-capable components' `render` — not Base UI's
`render` mechanism) for
the navigation rows.

## `disabled` only does anything on the default `<button>` root

A rendered link element has no real "disabled" concept to forward it
to — see the prop's own doc comment. Not needed for this screen's own
4 rows (none are disabled), included for completeness since `onClick`
already implies this could gate a real action (e.g. a future "signing
out…" state).

## Icon

24px (`size-relaxed`), `currentColor` (`text-text-base`), `aria-hidden`
— the label already names the destination/action, matching this DS's
icon rule (`AGENTS.md`). No Figma reference for WHICH icon per row —
Figma's own instances were generic placeholder glyphs, not real Lucide
icons — the caller (the app's profile page) picks the closest
match: `Settings`, `HelpCircle`, `UserPlus`, `LogOut`.

## Spacing gaps from Figma, not M3 fallback

`gap-regular` (12px) between the icon and label, matching Figma's own
`gap-[12px]` exactly. The 20px gap BETWEEN rows in the real list (Figma:
`gap-[20px]` on the list's own wrapper) is a page-composition concern,
not baked into this component (same split `FeedSectionHeader`'s own gap
below it uses) — snapped to `gap-medium` (16px) at the call site, the
same snap already used for the landing page hero's own un-tokened 20px
gap (`docs/ui-patterns.md`).
