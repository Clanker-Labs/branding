# Mark options — second round, August 2026

The first round adopted a four-pane window and it was not good enough. This
round drew thirteen candidates, rendered every one at six sizes on both
grounds, and killed anything that collided with a common UI glyph.

**Outcome:** Option A — the prompt — adopted. B and C remain live alternatives.

![all options at every tested size](../assets/logo/mark-options.png)

## Why the first mark was replaced

The four-pane window (one pane lit) tested fine for legibility and read
correctly as "a house with a light on". Its problem was ownership, not
mechanics: **a 2 × 2 grid with one cell highlighted is the generic
dashboard / layout / app-grid glyph**, present in essentially every icon set
shipped in the last decade. A mark that is indistinguishable from a UI control
in the product it sits inside is not doing its job.

It survives at
[`mark-options/rejected-four-pane-window.svg`](mark-options/rejected-four-pane-window.svg).

## The shortlist

### A — The prompt · **adopted**

`[●]` — two monospace brackets holding a solid lamp.

The strongest of the set on every axis. It is the palette thesis stated
literally (a light, contained), it is typographic rather than pictorial —
which suits an org operated entirely from a terminal and a dashboard — and it
is the only candidate that gets *sharper* as it shrinks rather than muddier.
No common UI glyph looks like it.

Square corners are load-bearing: rounding them produces a soft capsule and the
monospace reference disappears.

File: [`mark-options/option-a-prompt.svg`](mark-options/option-a-prompt.svg)

### B — The door

A door frame with a lit wedge where the door stands ajar.

Genuinely good, and the most *narrative* option — light escaping from a room
someone left on. It reads unambiguously as a door from 24 px up.

Not adopted for two reasons. At 16 px the wedge collapses toward a filled bar
inside a rectangle, which is the standard sidebar-panel icon. And it argues
slightly against the brand: this ecosystem's whole claim is that nothing leaks
out, and a door ajar is a small leak.

Swap it in with a copy over `assets/logo/` if the narrative reading is worth
more than the strictness.

File: [`mark-options/option-b-door.svg`](mark-options/option-b-door.svg)

### C — The C lamp

A heavy `C` with the lamp seated in its aperture.

The only monogram that survived. Warm, distinctive at 64 px and up, and the
initial gives it an immediate tie to the org name.

Not adopted because at 16 and 20 px the arc thins into a partial ring around a
dot, which is a spinner — the single worst thing a logo can be mistaken for in
a dashboard that also shows loading states.

File: [`mark-options/option-c-lamp.svg`](mark-options/option-c-lamp.svg)

## Rejected, with reasons

Each of these was drawn, rendered, and looked at before being cut. The failures
were all found by rendering; none were predictable from the geometry.

| Candidate | What it actually looked like |
| :--- | :--- |
| Four-pane window | generic dashboard / app-grid icon |
| Lantern + light cone | a volcano with a sun over it |
| Closed loop, one node | a handbag |
| Roofline + lamp | a "collapse" chevron above a bullet |
| Rack, one unit lit | a hamburger menu |
| Window + light on the ground | a sticky note with a drop shadow |
| Enclosure + lamp (round 1) | an iOS toggle switch in the on position |

Files are kept in [`mark-options/`](mark-options/) prefixed `rejected-` so the
next person to revisit this does not redraw them.

## Method

The failure mode this round was designed to catch is **glyph collision** —
being legible but indistinguishable from a control. It is invisible in a
drawing program and obvious in a contact sheet, so:

1. Draw the candidate at 32 × 32 with real geometry, not a sketch.
2. Render at **16, 20, 24, 32, 64, 110** — small end *and* large end. Round one
   only checked the small end and shipped a toggle switch.
3. Render on `#101211` and on `#f2f4f6`, plus `currentColor` inlined.
4. Ask of every size: *what else is this?* If the answer is a UI control, it is
   dead regardless of how well it draws.

The contact sheet above is regenerable from the SVGs in `mark-options/`.

## Swapping options

All three shortlisted files are complete 32 × 32 marks in the accent colour.
To adopt B or C instead:

```bash
cp research/mark-options/option-b-door.svg assets/logo/mark-accent.svg
sed 's/#e79a4b/currentColor/g' research/mark-options/option-b-door.svg \
  > assets/logo/mark-mono.svg
```

Then redraw `favicon.svg` and `mark-lockup.svg` from it, and update the
construction table in [`../brand/logo.md`](../brand/logo.md). The lockup
wordmark and all spacing rules are independent of which mark is chosen.
