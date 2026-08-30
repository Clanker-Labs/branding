# The mark

Two brackets holding a lamp.

![the Clanker Labs mark](../assets/logo/mark-accent.svg)

**Status:** adopted August 2026, replacing a four-pane window mark. The window
was too close to the generic "dashboard / layout / app grid" glyph that ships
in every icon set. See
[`../research/mark-options.md`](../research/mark-options.md) for the full set
of alternatives, including two shortlisted options that remain swappable.

## Why this

It is the palette's thesis in three elements: **a light, contained**. Every
service in this org binds to loopback and is reachable only over the tailnet.
The brackets are that boundary and the lamp is the house lit inside it.

It also reads as what it looks like — a shell prompt. This org is operated from
a terminal and a dashboard, its docs are full of `127.0.0.1:8120` and
`~/apps/chezmoi`, and its wordmark is already set in a condensed industrial
face. A typographic mark belongs to that world in a way a pictogram doesn't.

Two readings, one claim: something is running, and it is enclosed.

It is deliberately not a robot. "Clanker" is a joke the org tells in words, and
drawing the joke fixes the identity to a gag that stops being funny by the
third year.

## Construction

On a 32 × 32 grid:

| Element | Geometry | Weight |
| :--- | :--- | :--- |
| Left bracket | `M12 6.5 H7.5 V25.5 H12` | stroke `2.4`, opacity `0.55` |
| Right bracket | `M20 6.5 H24.5 V25.5 H20` | stroke `2.4`, opacity `0.55` |
| Lamp | circle centre `(16, 16)`, r `3.5` | solid fill |

Square corners and butt caps, not rounded — these are monospace brackets, and
rounding them turns the mark into a soft capsule that loses the terminal
reference entirely.

The hierarchy inverts the obvious one: the brackets are stroked at 55% and the
lamp is the only solid element. The enclosure is the consequence; the light is
the subject.

**Proportions were tuned by rendering.** Stroke `2.0` goes weak at 16 px;
stroke `2.4` holds. Lamp radius `3.9` with tighter brackets was tried and the
lamp crowds the arms — `3.5` at a `4` unit gap is the balance point.

## Files

| File | Use |
| :--- | :--- |
| `assets/logo/mark-accent.svg` | Default. Chain Teal, transparent ground. |
| `assets/logo/mark-dark.svg` | Dark grounds via `<img>`. Identical to accent. |
| `assets/logo/mark-light.svg` | **Light grounds** via `<img>` — GitHub's light README. See below. |
| `assets/logo/mark-mono.svg` | `currentColor` — **inline only**, see below. |
| `assets/logo/favicon.svg` | 6 px-radius Midnight Navy tile plus the mark, brackets inset. |
| `assets/logo/mark-lockup.svg` | Mark plus `CLANKER LABS`, horizontal. |
| `assets/logo/mark-options.png` | Contact sheet: shortlist, rejects, applied uses. |
| `assets/logo/png/` | Rasterised versions of the above — see below. |

### Light grounds are a real case, and the old note was wrong

The previous version of this table said the accent "works on both" grounds. It
was never measured. On white, the old porch amber managed **2.30:1** and Chain
Teal manages **1.91:1** — both under the 3:1 floor WCAG 1.4.11 sets for
meaningful graphics, and the brackets at 55% opacity are far worse (1.56 and
1.49). The mark was quietly illegible in GitHub's light theme the whole time.

`mark-light.svg` fixes it the way the palette fixes links: hold the hue, drop
the luminance. The lamp becomes `#00604E` (**7.55:1** on white) and the bracket
opacity goes to **0.61**, because 0.55 of any mid-tone on white lands below the
floor no matter which hue you pick.

| Ground | File | Lamp | Brackets |
| :--- | :--- | ---: | ---: |
| Dark (`#0F1419`) | `mark-accent.svg` / `mark-dark.svg` | 9.69:1 | 3.70:1 |
| Light (`#FFFFFF`) | `mark-light.svg` | 7.55:1 | 3.07:1 |

If you are placing the mark on a mid-tone that is neither, use
`mark-mono.svg` inline and let it inherit — that is what `currentColor` is for.

### PNGs

The SVGs remain the source of truth; these exist for the places that cannot
take one — favicon fallbacks, social cards, app manifests, README hosts that
strip SVG, and anything that wants a fixed pixel size.

| Pattern | Sizes |
| :--- | :--- |
| `mark-accent-<n>.png`, `mark-dark-<n>.png`, `favicon-<n>.png` | 16, 32, 48, 64, 128, 180, 256, 512 |
| `mark-lockup-h<n>.png` | heights 32, 64, 128, 256 (width follows the 172:32 ratio) |
| `mark-mono-black-<n>.png`, `mark-mono-white-<n>.png` | 16, 32, 64, 128, 256, 512 |

**`mark-mono` ships as two explicit inks, and that is the interesting one.** The
SVG is `currentColor`, which a PNG cannot inherit — rasterising it as-is
silently yields black and quietly discards half the reason the mono variant
exists. Rather than ship a file whose colour is an accident, the ink is chosen
and named: `-black` for light grounds, `-white` for dark ones. Verified by
reading the pixels back, not by eye: (0,0,0) and (255,255,255) respectively.

16 px is included because the mark was drawn for the small end and the rules
above claim it works there; shipping the raster makes that claim checkable
rather than aspirational.

Regenerate with `make png` (librsvg). Do not hand-edit anything in `png/` — it
is output, and the next regeneration will overwrite it.

### `currentColor` does not cross an `<img>` boundary

`mark-mono.svg` renders **black**, not your text colour, when loaded as
`<img src="mark-mono.svg">` — an image document has no parent to inherit from.
This was verified by rendering, not assumed. Inline the SVG where you want
inheritance; use `mark-accent.svg` in a README, where inlining isn't possible.

## Rules

- **Minimum size** 16 px, verified by rendering at 16 / 20 / 24 / 32 / 64 /
  110 on both grounds. The mark was drawn for the small end.
- **Clear space** at least the lamp radius (`r`) on every side.
- **The lamp is always lit.** There is no dark variant — it would state the
  opposite of what the org does. Disabled states drop opacity on the whole
  mark instead.
- **One lamp.** Two dots between the brackets reads as a loading indicator.
- **Never fill the brackets** or close them into a full rectangle. Once the
  enclosure is solid it becomes a button, and the mark is inside every button
  in the dashboard.
- **Colour**: Chain Teal lamp, brackets in the same hue at reduced opacity, or
  `currentColor` mono. Never a gradient, never a second hue, and never a status
  colour — the lamp is not a health indicator.
- **Don't** rotate it, replace the brackets with parentheses or braces, set the
  lamp as a ring, or letterspace the brackets apart to hold a word.

## Wordmark

`CLANKER LABS` — uppercase, Archivo Narrow 600, tracked `+0.08em`.

The uppercase-condensed setting is borrowed from the silkscreen on the
equipment this org actually runs: rack ears, PSU labels, port legends. It is
the typography of something that expects to be read at an angle, in bad light,
by someone crouching in a cupboard.

The org is written **Clanker-Labs** in prose and URLs (it is the GitHub org
name) and `CLANKER LABS` in the mark. Both are correct in their place; never
hyphenate the wordmark.
