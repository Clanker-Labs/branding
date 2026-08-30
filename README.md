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

![Chain Teal — palette, status axis, and mark](assets/palette/chain-teal.png)

## Two systems, on purpose

**[The palette](brand/palette.md)** is for surfaces you *read*: the dashboard,
the docs, every app card. Chain Teal on Midnight Navy, adopted from
[Unchained-Labs/branding](https://github.com/Unchained-Labs/branding) so the two
orgs' surfaces — which run on the same box and appear in the same dashboard —
read as one family rather than as drift.

**[The core](brand/core.md)** is for the one surface you *talk to*. An assistant
you address by voice needs something to address, and a logo cannot do that job:
a static mark looks identical whether it is listening, thinking, or has crashed.

They share their tokens rather than their look. The core's five state hues are
*defined as* palette tokens — `idle` is `--color-accent-dim`, `alert` is
`--color-down` — so the two systems cannot drift apart about what "working" or
"wrong" looks like. Two of the five read the status axis, which the palette
otherwise keeps strictly separate from the accent; that exemption is narrow and
deliberate, because `thinking` and `alert` genuinely *are* status.

```html
<link rel="stylesheet" href="assets/core/core.css">
<div class="clanker-core" data-state="idle"></div>
<script src="assets/core/core.js"></script>
<script>
  const core = Core.attach(".clanker-core");
  core.setState("thinking");
  // while listening: core.listenTo(micStream) drives the ring from amplitude
</script>
```

Open `assets/core/demo.html` for every state side by side.


## Current brand

**Chain Teal on Midnight Navy** — adopted from
[Unchained-Labs/branding](https://github.com/Unchained-Labs/branding), which
owns the palette. If the two repos disagree, that one wins.

| Role | Token | Value |
| :--- | :--- | :--- |
| Ground | `--color-bg` | `#0F1419` |
| Raised surface | `--color-bg-raised` | `#171D26` |
| Hairline | `--color-line` | `#232B35` |
| Heading | `--color-heading` | `#E8EDF2` |
| Body | `--color-body` | `#A8B3BF` |
| Muted | `--color-muted` | `#7C8896` |
| Faint | `--color-faint` | `#5A6673` |
| Accent | `--color-accent` | `#00D4AA` |
| Accent dim | `--color-accent-dim` | `#00A888` |

Status is a **separate axis** and never decorative — `--color-up` `#4ADE80`,
`--color-warn` `#E8B339`, `--color-down` `#E5484D`. The dashboard's whole job is
answering *is it up?*, so that answer never shares a colour with the brand.

Two rules that are easy to miss and expensive to get wrong: **`--color-down`
has a raised-surface variant** because it measures 4.73:1 on the ground and has
no headroom left, and **chart series are a third axis** that avoids both the
accent and status bands on purpose.

This replaced **Porchlight** (graphite under one warm lamp) in August 2026. That
palette's reasoning was sound and is kept in
[`research/palette-study.md`](research/palette-study.md) rather than deleted;
what changed is that the surfaces a person moves between in a day now span two
orgs on one machine, and two palettes that adjacent read as drift rather than as
two brands.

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
| Display | Space Grotesk 600–700 |
| Label | Space Grotesk 600, uppercase, `+0.08em` |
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
