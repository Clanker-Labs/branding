# Palette study — August 2026

Five directions were considered for Clanker-Labs. Each was checked against the
same brief and scored on the same three failure modes.

**Outcome:** Porchlight adopted. Oxide & Zinc kept on file as runner-up.

> **Superseded, August 2026.** Clanker-Labs now uses **Chain Teal on Midnight
> Navy**, adopted from
> [Unchained-Labs/branding](https://github.com/Unchained-Labs/branding). See
> [`../brand/palette.md`](../brand/palette.md) for the current system.
>
> This study is kept because none of its reasoning turned out to be wrong. What
> it did not weigh — because the situation did not exist yet — is that the
> surfaces a person moves between in a day would come to span two orgs on one
> machine, in one dashboard, over one tailnet. At that point the deciding
> question stops being "which palette is best for this org" and becomes "how
> many palettes can adjacent surfaces carry before they read as drift". The
> answer is one.
>
> The scoring below still stands on its own terms. Read it as a record of how
> the brief was evaluated, not as a description of what ships.

## The brief

- **Dark-first.** Every surface is a dashboard or a docs page read next to a
  machine, usually at night. No light variant to maintain.
- **One warm accent, small budget.** The org runs nineteen services; a palette
  with two accents becomes a palette with five inside a year.
- **A separate status axis** that cannot be confused with brand colour, because
  the flagship surface is a health dashboard.
- **Visibly not the personal brand.** `guilyx/branding` is neutral-cool ink
  (`#0d0e12`) under periwinkle (`#8b95f0`). A sibling, not a clone — see
  [`relationship-to-personal-brand.md`](relationship-to-personal-brand.md).
- **Not the homelab default.** Near-black plus one acid-green or cyan pop is
  what every self-hosted dashboard on the internet already looks like.

## Candidates

### Porchlight — adopted

![the Porchlight palette](../assets/palette/porchlight.png)


Graphite `#101211` with a green-biased neutral ramp, under porch amber
`#e79a4b`.

The ground is the colour of powder-coated equipment rather than paper in
shadow: there are a few degrees of green in it, which reads as *object* rather
than *page*. Amber is the warmest thing in the system and the only warm thing,
which gives the accent budget a rule that enforces itself — if a second warm
colour appears, it is obviously wrong.

The idea it encodes is the architecture: everything binds to loopback and is
reachable only over the tailnet. Warm light inside a dark shell, nothing
leaking out.

Scored: accent 8.17:1 on ground, distinct from personal brand (hue moved 200°
and warm/cool flipped), and amber is uncommon enough in this software category
that the dashboard does not look like a Grafana skin.

**Risk taken:** amber sits close to the `warn` status colour. Handled by
separating status into its own token group and requiring a shape difference
wherever the two could meet. This was the strongest objection to the direction
and the reason the mitigation is written into `palette.md` rather than left to
taste.

### Oxide & Zinc — runner-up

Ground `#131313` (true neutral), accent oxide red `#c0563c`, secondary zinc
`#9aa3a0`.

Genuinely good and closest to the "machine shop" reading — oxide primer on bare
steel. Rejected because the accent is too close to `--color-down`: a red brand
colour on a dashboard whose main job is showing red for *failed* is an
unforced error. Kept on file for anything that isn't the dashboard; the tokens
are in [`../tokens/tokens.json`](../tokens/tokens.json) under `alternates`.

### Sodium — rejected

Ground `#0e0f0e`, accent sodium-lamp `#ffb347`, everything else pushed very
dark for a high-contrast, streetlight-at-night feel.

The same idea as Porchlight, executed louder. Rejected on legibility: at the
contrast levels this direction wanted, `muted` and `faint` collapsed into each
other, and the four-step text ramp the docs site needs became a two-step one.
Porchlight is this direction with the gain turned down.

### Terminal Green — rejected

Near-black with phosphor green `#4ade80`.

This is the direction the category defaults to, and the reason to reject it is
exactly that. It also destroys the status axis: if the brand is green, "up" has
nowhere to go. Considered only long enough to write down why not.

### Slate & Ice — rejected

Cool slate ground with an ice-blue accent.

Competent and completely anonymous. It is also within about 30° of the personal
brand's periwinkle, which is the one thing the brief ruled out. Rejected
without a build.

## Failure modes checked

| | Porchlight | Oxide & Zinc | Sodium | Terminal Green | Slate & Ice |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Collides with status colours | mitigated | **yes — fatal** | mitigated | **yes — fatal** | no |
| Reads as the personal brand | no | no | no | no | **yes** |
| Reads as every other homelab UI | no | no | no | **yes** | yes |
| Four legible text steps on ground | yes | yes | **no** | yes | yes |

## What was measured

Every ratio in [`../brand/palette.md`](../brand/palette.md) is computed sRGB
WCAG 2.1, against both `--color-bg` and `--color-bg-raised`, because the
dashboard puts body text on raised panels far more often than on the page
ground. The raised surface costs roughly 8% of every ratio; the ramp was tuned
so that nothing crosses a threshold when it moves onto a panel.
