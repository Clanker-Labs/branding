# Palette — Chain Teal

**Status:** current, adopted August 2026. Supersedes Porchlight.
**Upstream:** [Unchained-Labs/branding](https://github.com/Unchained-Labs/branding)
· `tokens/tokens.css`. That repo owns the palette; this one adopts it. If the
two ever disagree, that repo wins.
**Applies to:** the [chezmoi](https://github.com/Clanker-Labs/chezmoi) dashboard
and docs site, [selfkey](https://github.com/Clanker-Labs/selfkey),
[selfmail](https://github.com/Clanker-Labs/selfmail),
[selflix](https://github.com/Clanker-Labs/selflix),
[LeClanker](https://github.com/Clanker-Labs/LeClanker),
[LeHarness](https://github.com/Clanker-Labs/LeHarness),
[tradesights](https://github.com/Clanker-Labs/tradesights),
[selftrade](https://github.com/Clanker-Labs/selftrade).

**Chain Teal on Midnight Navy.** Neither colour was invented here or by the
upstream repo — they are the palette of unchainlabs.xyz and of Kymatics, Otter,
Seal and Lavoix. Adopting them makes Clanker-Labs read as part of that family
rather than as a separate house that happens to sit on the same machine.

## Why this replaced Porchlight

Porchlight was a good palette with a real thesis: a graphite ground under one
warm lamp, because the architecture *is* a house with the lights on and the
curtains shut. Nothing about that argument was wrong, and it is kept in
[`../research/palette-study.md`](../research/palette-study.md) rather than
deleted.

What changed is the count. Porchlight described one org; the surfaces a person
actually moves between in a day now span two — the Clanker-Labs apps and the
Unchained Labs ones — and they run on the same box, appear in the same
dashboard, and are opened from the same tailnet. Two palettes across surfaces
that adjacent does not read as two brands. It reads as drift.

Given that, the choice was to push Porchlight upward into Unchained or adopt
Unchained's. Unchained's is the one with five shipped products behind it, a
measured ramp, and a status axis already split out. Adopting it costs a
metaphor; refusing it costs coherence everywhere the two systems touch.

## Tokens

Both spellings are defined in [`../tokens/tokens.css`](../tokens/tokens.css).
`--color-*` is the name every Clanker-Labs app already uses; `--ul-*` is the
upstream name, which the core component reads through `var(--ul-accent, …)`.
Same values, so a page including that file repaints the core for free.

| Role | Token | Hex | Notes |
| :--- | :--- | :--- | :--- |
| Ground | `--color-bg` | `#0F1419` | Page background. Never lighten for "sections". |
| Raised | `--color-bg-raised` | `#171D26` | App cards, panels, log blocks. |
| Surface | `--color-surface` | `#171D26` | Alias of raised; kept separate so they can diverge. |
| Inset | `--color-bg-inset` | `#0B0F13` | Wells: code blocks, sunken chart areas. |
| Hairline | `--color-line` | `#232B35` | Borders, rules, table dividers. |
| Strong border | `--color-line-strong` | `#313B47` | Focus rings, active panel edges. |
| Heading | `--color-heading` | `#E8EDF2` | Headings and emphasised inline text. |
| Body | `--color-body` | `#A8B3BF` | Running text. |
| Muted | `--color-muted` | `#7C8896` | Secondary text, captions, port numbers. |
| Faint | `--color-faint` | `#5A6673` | Labels, keys, disabled. Lowest legible step. |
| Accent | `--color-accent` | `#00D4AA` | Chain Teal. See budget below. |
| Accent dim | `--color-accent-dim` | `#00A888` | Quieter accent; the core's idle state. |
| Accent wash | `--color-accent-soft` | `rgba(0,212,170,0.08)` | Hover fills only. |
| On accent | `--color-on-accent` | `#0F1419` | Text on a filled accent button. |

### Status — a separate axis

The dashboard's entire job is answering *is it up?* for two dozen services.
That answer must never be confused with "this is the brand colour", so status
lives in its own token group and is never used decoratively.

| State | Token | Hex | Meaning |
| :--- | :--- | :--- | :--- |
| Up | `--color-up` | `#4ADE80` | Health endpoint answered. |
| Degraded | `--color-warn` | `#E8B339` | Reachable, health check failing or slow. |
| Down | `--color-down` | `#E5484D` | No answer. |
| Down, raised | `--color-down-raised` | `#DE7D80` | `down` as **text** on any raised surface. |

**The accent and status-pass are 26° apart, and that is the system's one real
tension.** Chain Teal sits at 168°, `up` at 142°. Moving `up` yellower collides
with `warn`; making it blue breaks the near-universal convention that pass is
green; changing the accent throws away the identity of every product that
already ships it. So the constraint stays and is handled rather than hidden:

**Status is never encoded in colour alone.** Every pass/warn/fail signal carries
a glyph or a word beside it — `✓ pass`, `! warn`, `✗ fail`. That is owed to the
8% of men with red-green colour vision deficiency regardless of hue spacing, so
the honest reading is that the 26° problem forced an accessibility practice the
system owed its users anyway.

Saturation does the rest: the accent is 100% saturated, `up` is 67%. Side by
side the accent reads as the more deliberate colour, which is correct — it is.

### Why `down` has a second value

`--color-down` measures **4.73:1** on the ground. That is the tightest token in
the palette and it has no headroom: on `--color-bg-raised` it falls to 4.33:1,
and inside a status pill's own wash to 2.94:1 — both below the AA body floor.

`--color-down-raised` holds its hue (358°) and saturation (59%) *exactly* and
lifts only the luminance. This is the same move the upstream palette makes for
its light-mode accent, and the justification is the same: arithmetic rather than
preference.

It is for **text only**. Status dots and fills keep the saturated `--color-down`,
where saturation is the signal and body-text contrast does not apply.

## The accent budget

Chain Teal is the only saturated colour outside status, so it is spent
deliberately:

- section keys and small caps labels
- inline links and their hover rules
- the active state of exactly one control at a time
- the lamp in the mark

It is **not** used for: body text, large fills, headings, chart series, buttons
that aren't the single primary action on the page, or anything that repeats more
than about six times on a screen. If a screen looks teal, the budget is blown.

### Chart series are a third axis

Strategy series, agent identities on a fleet map, per-app tints — these say
*which*, never *how healthy*, so they are neither brand nor status. They use a
seven-hue categorical ramp that deliberately skips the 160–180° band (the
accent) and the 135–150° band (`up`), which is why a seven-colour ramp contains
no green and no teal:

`#DE9673` `#DEC373` `#73BADE` `#738DDE` `#9673DE` `#D573DE` `#DE73A8`

All seven sit at one saturation and lightness (HSL 66% / 62%) so they read as a
family rather than as seven unrelated stickers. A strategy tinted like `up`
reads as a winning strategy before you have looked at its number.

## Accessibility

Measured against `--color-bg` (`#0F1419`), sRGB, WCAG 2.1:

| Token | Ratio | Rating |
| :--- | ---: | :--- |
| `heading` | 15.71 | AAA |
| `accent` | 9.69 | AAA |
| `body` | 8.70 | AAA |
| `up` | 10.62 | AAA |
| `warn` | 9.64 | AAA |
| `accent-dim` | 6.13 | AA |
| `muted` | 5.13 | AA |
| `down` | 4.73 | AA |
| `faint` | 3.16 | AA large / non-text only |
| `line` | 1.29 | hairline, never carries text |

`faint` and `line` are below 4.5 by design. `line` separates regions and never
spells anything. `faint` clears AA for large text and fails it for body text:
it is for 20px-and-up labels, disabled controls, and decorative metadata. **If
you find it on a sentence, that is a bug — use `muted`.**

### Measure the composite, not the token

The rule that actually bites. Where a surface is translucent — glass panels,
status pills with their own wash, anything over a gradient — the background an
ink lands on is a *composite*, not a token, and it is always lighter than the
token beneath it. Checking the ink against the raw token passes while the
shipped pixels fail.

Two consequences worth stating outright:

- **Gradient stops are chosen by luminance, not by eye.** Teal is
  green-dominated — 0.7152 of the sRGB luminance weight — so a teal that *looks*
  as deep as a purple of the same apparent darkness is far brighter, and every
  ink on the glass above it silently loses contrast.
- **Solve each stop against the dimmest ink that lands on it**, through every
  glass level the design uses, not just the strongest.

Status colour is never the only signal. Every status pill carries a text label
(`up` / `degraded` / `down`), because the three hues are not distinguishable
under the most common form of colour-blindness.

## Light theme

There isn't one, and that is a decision rather than an omission. Every surface
this palette ships on — the dashboard, the docs site, terminal output — is
looked at in a dark room next to a machine that is also in a dark room. A light
variant would be a second system to keep honest for no user it serves.

**One exception, and it is forced.** GitHub renders READMEs in the reader's
theme, so the mark does appear on white. Chain Teal measures **1.91:1** there
and effectively disappears. Light grounds therefore use
[`mark-light.svg`](../assets/logo/mark-light.svg), which holds the hue and drops
the luminance to `#00604E` (7.55:1 on white) — the upstream light-mode accent.
See [`logo.md`](logo.md).
