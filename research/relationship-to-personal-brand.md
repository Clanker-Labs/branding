# Relationship to the personal brand

Clanker-Labs is Erwin Lejeune's org, and the apps in it were his personal
projects until August 2026. So the question is not *whether* the two brands are
related but how visibly.

**Decision: sibling, not child.** Shared structure, no shared surface colour.

> **Partly superseded, August 2026.** Clanker-Labs adopted
> [Unchained Labs'](https://github.com/Unchained-Labs/branding) Chain Teal, so
> "no shared surface colour" now holds against the *personal* brand but not
> against Unchained Labs — those two are deliberately the same palette.
>
> The sibling-not-child framing still holds for the relationship this document
> is actually about. What it gets wrong in hindsight is treating colour
> independence as the thing that signals independence; the org that ships the
> palette is a stronger signal, and Clanker-Labs and Unchained Labs sharing one
> is a statement that they are the same estate, which they are.
>
> That was followed through on the type side too:
> [`../brand/typography.md`](../brand/typography.md) used to reject Space
> Grotesk *because* the personal brand uses it, and Clanker-Labs has now adopted
> it, since Unchained Labs uses it and this org is part of that estate. So the
> row below reading "Space Grotesk | Archivo" is history — both columns are
> Space Grotesk now.
>
> The framing that survives is that independence is signalled by which org
> ships the system, not by which grotesque sets the headings.

## What is shared

The *system* is shared, deliberately, because it is a good system and because
one person maintains both:

- The token vocabulary. `--color-bg`, `--color-bg-raised`, `--color-line`,
  `--color-heading`, `--color-body`, `--color-muted`, `--color-faint`,
  `--color-accent`, `--color-accent-soft` — same names, same roles, same
  four-step text ramp. A component ported between the two needs a token file
  swap and nothing else.
- The repo layout: `brand/`, `research/`, `tokens/`, `assets/`.
- The one-accent discipline and the idea of an accent *budget*.
- The rule that the mark's subject is solid and its context is weakened
  (`guilyx`: nodes solid, formation faint — here: lamp solid, housing faint).

## What is not shared

| | `guilyx/branding` | `Clanker-Labs/branding` |
| :--- | :--- | :--- |
| Name | Ink & Iris | Porchlight |
| Ground | `#0d0e12` neutral-cool | `#101211` green-biased graphite |
| Accent | `#8b95f0` periwinkle | `#e79a4b` porch amber |
| Temperature | cool accent, cool ground | warm accent, cool ground |
| Display face | Space Grotesk | Archivo |
| Prose face | Inter | Source Serif 4 |
| Mark subject | three agents in formation | one lamp in an enclosure |
| Status axis | none | three tokens, separate group |

The accent hues are 202° apart and on opposite sides of the warm/cool line.
That is the largest single move available and it was taken on purpose: the two
brands appear side by side on the same person's GitHub profile, and a
near-miss would read as a mistake where a clean break reads as a decision.

## Why the personal brand didn't just get reused

Three reasons, in order of weight.

**The org outlives the person's palette.** `guilyx/branding` is explicitly the
brand for "anything that carries my name" — a CV, a portfolio, a blog. It is
allowed to be re-picked when taste moves. An org with nineteen deployed
services and a docs site cannot be re-skinned that cheaply, so it needs its own
source of truth with its own change cadence.

**Periwinkle can't carry a status axis.** Ink & Iris has no need for
up/degraded/down, and its accent sits close enough to a "info blue" that
introducing one would muddy it. Porchlight was designed around the status axis
from the first candidate.

**Different reader.** The personal brand addresses someone deciding whether to
hire or read Erwin. This one addresses someone — increasingly, some *agent* —
trying to find out which port selfmail is on and whether it is up. The second
reader wants a legible ramp and unambiguous state, not a point of view.

## The one place they meet

`chezmoi`'s docs site links back to elejeune.me, and the personal site links
into these repos. At that boundary, whichever site the reader is *on* wins
completely — no co-branded header, no dual lockup. A link is enough
attribution.
