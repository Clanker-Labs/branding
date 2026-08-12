# Palette — Porchlight

**Status:** current, adopted August 2026.
**Applies to:** the [chezmoi](https://github.com/Clanker-Labs/chezmoi) dashboard
and docs site, [selfkey](https://github.com/Clanker-Labs/selfkey),
[selfmail](https://github.com/Clanker-Labs/selfmail),
[selflix](https://github.com/Clanker-Labs/selflix),
[LeClanker](https://github.com/Clanker-Labs/LeClanker),
[LeHarness](https://github.com/Clanker-Labs/LeHarness).

A graphite ground under a single warm lamp. The ground is *not* the neutral-cool
ink of the [personal brand](https://github.com/guilyx/branding) — it carries a
few degrees of green, the colour of powder-coated equipment rather than paper in
shadow. The accent is the only warm thing in the system.

## The thesis

Every service in this ecosystem binds to `127.0.0.1` and is reachable only
across a tailnet. The architecture *is* a house with the lights on and the
curtains shut — warm inside, invisible from the street. Porchlight is that
literally: amber light in a dark shell, and nothing spilling out.

This is why the accent is warm and everything else is not. Spending warmth
anywhere else breaks the only idea the palette has.

## Tokens

| Role | Token | Hex | Notes |
| :--- | :--- | :--- | :--- |
| Ground | `--color-bg` | `#101211` | Page background. Never lighten for "sections". |
| Raised | `--color-bg-raised` | `#181b19` | App cards, panels, log blocks. |
| Surface | `--color-surface` | `#181b19` | Alias of raised; kept separate so they can diverge. |
| Hairline | `--color-line` | `#272b28` | Borders, rules, table dividers. |
| Heading | `--color-heading` | `#e9ebe7` | Headings and emphasised inline text. |
| Body | `--color-body` | `#a9aea8` | Running text. |
| Muted | `--color-muted` | `#7e847e` | Secondary text, captions, port numbers. |
| Faint | `--color-faint` | `#636963` | Labels, keys, disabled. Lowest legible step. |
| Accent | `--color-accent` | `#e79a4b` | Porch amber. See budget below. |
| Accent wash | `--color-accent-soft` | `rgba(231,154,75,0.08)` | Hover fills only. |

### Status — a separate axis

The dashboard's entire job is answering *is it up?* for nineteen services. That
answer must never be confused with "this is the brand colour", so status lives
in its own token group and is never used decoratively.

| State | Token | Hex | Meaning |
| :--- | :--- | :--- | :--- |
| Up | `--color-up` | `#6fbf8b` | Health endpoint answered. |
| Degraded | `--color-warn` | `#e0b341` | Reachable, health check failing or slow. |
| Down | `--color-down` | `#d4695f` | No answer. |

`--color-warn` sits close to the accent on purpose — degraded is the state
where "the lamp is on but something is wrong" is the correct reading. Never put
`warn` and `accent` adjacent in the same component; use a shape difference (a
filled pill vs. an outlined one) rather than relying on the hue gap.

## The accent budget

Amber is the only saturated colour outside status, so it is spent deliberately:

- section keys and small caps labels
- inline links and their hover rules
- the active state of exactly one control at a time
- the lamp in the mark

It is **not** used for: body text, large fills, headings, chart series, buttons
that aren't the single primary action on the page, or anything that repeats more
than about six times on a screen. If a screen looks amber, the budget is blown.

## Accessibility

Measured against `--color-bg` (`#101211`), sRGB, WCAG 2.1:

| Token | Ratio | Rating |
| :--- | ---: | :--- |
| `heading` | 15.67 | AAA |
| `body` | 8.33 | AAA |
| `accent` | 8.17 | AAA |
| `up` | 8.51 | AAA |
| `warn` | 9.58 | AAA |
| `down` | 5.36 | AA |
| `muted` | 4.92 | AA |
| `faint` | 3.34 | AA large / non-text only |

Against `--color-bg-raised` (`#181b19`) the same tokens lose roughly 8%:
`heading` 14.47, `body` 7.69, `accent` 7.54, `muted` 4.54. All still pass at
their stated level, which is why raised panels need no token substitutions.

`faint` is below 4.5 by design and is **not** for prose. It is for keys, unit
suffixes, and disabled controls. If a string must be read, it is `muted` or
better.

Status colour is never the only signal. Every status pill carries a text label
(`up` / `degraded` / `down`), because the three hues are not distinguishable
under the most common form of colour-blindness.

## Light theme

There isn't one, and that is a decision rather than an omission. Every surface
this palette ships on — the dashboard, the docs site, terminal output — is
looked at in a dark room next to a machine that is also in a dark room. A light
variant would be a second system to keep honest for no user it serves.

Docs-site code blocks and diagrams therefore also assume the dark ground; see
[`logo.md`](logo.md) for the mark's behaviour on light grounds, which *does*
happen (GitHub's light mode renders the README).
