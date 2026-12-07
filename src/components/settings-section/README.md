# SettingsSection

A titled group of settings: a 20px semibold `h2` over a vertical stack of
`SettingRow`s and `Toggle`s (Account settings' five sections).

- The heading is an `h2` and labels the `<section>`, so assistive tech lists
  each group as a named region. Assumes the page has one `h1` (`PageHeader`)
  above it.
- **The divider between sections is the page's job.** Put the sections in a
  container with `divide-y` and give each section vertical padding; a lone
  section shouldn't carry a stray rule.
- Rows are spaced `relaxed` (24px). Figma uses 20px, which has no token (16
  and 24 tie); 24 matches the rest of the app's page rhythm.
