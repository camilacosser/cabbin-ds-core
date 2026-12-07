# PageHeader

The single page-level title for an internal, non-feed screen — built
2026-09-19 by extracting the Profile page's own bare `<h1>`  into a reusable component so every future screen of the same
kind (Account settings, …) renders its title identically
instead of re-typing the same classes per page.

## What "internal, non-feed" means here

Feed screens use a separate section-header component
for their own inner section titles and don't have a separate page-level title of their own. A page
like Profile is different: a single screen about one thing, with its
own title at the top. `PageHeader` is for that second kind of screen.
It pairs with the product's page-layout convention (a 40px bottom
spacing rule).

## Usage

```tsx
<PageHeader title="Profile" />
```

One per page, directly under `AppHeader` (the app-chrome nav bar) and
above the page's own content.

## Deliberately minimal

Just a title — no back button, no trailing action, no eyebrow. Nothing
built so far needs one (Profile's own actions live in its "More
options" list, not this header). Extend this component the day a real
internal page needs e.g. a back chevron or a trailing action — don't
fork a second header component for it.

## Not `SectionHeader` or `FeedSectionHeader`

Three different jobs, three different components:
- `SectionHeader` — the landing page's marketing sections (eyebrow +
  large display-weight title).
- A feed section header (product-specific, not in this repo) — a feed
  page's OWN inner section titles.
- `PageHeader` (this one) — the one title for a whole internal screen.
