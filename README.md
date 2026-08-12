# branding

Brand system for **Clanker-Labs** — the single source of truth for colour,
mark, type, and voice across
[chezmoi](https://github.com/Clanker-Labs/chezmoi),
[setup](https://github.com/Clanker-Labs/setup),
[selfkey](https://github.com/Clanker-Labs/selfkey),
[selfmail](https://github.com/Clanker-Labs/selfmail),
[selflix](https://github.com/Clanker-Labs/selflix),
[LeClanker](https://github.com/Clanker-Labs/LeClanker) and
[LeHarness](https://github.com/Clanker-Labs/LeHarness).

If an app's colours drift from this repo, this repo wins.

![Porchlight — palette, status axis, and mark](assets/palette/porchlight.png)

## Current brand

**Porchlight** — graphite under a single warm lamp.

Every service here binds to `127.0.0.1` and is reachable only over the tailnet.
The palette is that architecture drawn out: warm light inside a dark shell, and
nothing leaking onto the street.

| Role | Token | Value |
| :--- | :--- | :--- |
| Ground | `--color-bg` | `#101211` |
| Raised surface | `--color-bg-raised` | `#181b19` |
| Hairline | `--color-line` | `#272b28` |
| Heading | `--color-heading` | `#e9ebe7` |
| Body | `--color-body` | `#a9aea8` |
| Muted | `--color-muted` | `#7e847e` |
| Faint | `--color-faint` | `#636963` |
| Accent | `--color-accent` | `#e79a4b` |

Status is a **separate axis** and never decorative — `--color-up` `#6fbf8b`,
`--color-warn` `#e0b341`, `--color-down` `#d4695f`. The dashboard's whole job is
answering *is it up?*, so that answer never shares a colour with the brand.

Full rationale, the accent budget, and measured contrast in
[`brand/palette.md`](brand/palette.md). Machine-readable copies in
[`tokens/`](tokens/).

## Mark

`[●]` — two monospace brackets holding a lamp. The palette's thesis in three
elements: **a light, contained**. It reads as a shell prompt, which is the
world this org is actually operated from.

It replaced a four-pane window mark that tested fine for legibility but was
indistinguishable from the generic dashboard / app-grid glyph. Thirteen
candidates, all rendered at six sizes on both grounds —
[`research/mark-options.md`](research/mark-options.md) has the shortlist, the
rejects and what each one turned out to look like. Options B and C are
complete files and remain swappable.

Construction, sizing and misuse rules in [`brand/logo.md`](brand/logo.md).

## Type

| Role | Family |
| :--- | :--- |
| Display | Archivo 600–700 |
| Label | Archivo Narrow 600, uppercase, `+0.08em` |
| Prose | Source Serif 4 400 |
| Data | JetBrains Mono 400 |

The labels are industrial and the prose is not — the docs in this org are
*written*, and that earns a reading face. Reasoning in
[`brand/typography.md`](brand/typography.md).

## Contents

```
brand/
├── palette.md        current palette, accent budget, accessibility
├── typography.md     the four roles, the scale, why a serif
├── logo.md           the mark — construction, sizing, misuse
└── voice.md          how the writing sounds
research/
├── palette-study.md  five directions considered, and why four lost
├── mark-options.md   THE current one — 13 candidates, shortlist, swap guide
├── mark-study.md     first round (superseded), kept for its rejects
└── relationship-to-personal-brand.md   sibling, not child
tokens/
├── tokens.css        CSS custom properties
├── tokens.json       design-token JSON (incl. the runner-up palette)
└── tailwind.css      Tailwind v4 @theme block
assets/
└── logo/             SVG marks and favicon
```

## Using it

Drop [`tokens/tokens.css`](tokens/tokens.css) in and style through the custom
properties — never hard-code a hex in an app repo. A component moved between
this brand and [`guilyx/branding`](https://github.com/guilyx/branding) needs a
token-file swap and nothing else; the two systems share a vocabulary
deliberately.

## Relationship to the personal brand

Clanker-Labs is Erwin Lejeune's org and these apps were personal projects until
August 2026. The brands are **siblings, not parent and child**: same token
vocabulary and repo layout, no shared surface colour. The accents are 202°
apart and on opposite sides of the warm/cool line, which is a decision rather
than a drift — see
[`research/relationship-to-personal-brand.md`](research/relationship-to-personal-brand.md).
