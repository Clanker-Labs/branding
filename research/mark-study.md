# Mark study — August 2026, first round

> **Superseded.** The lit-pane window adopted here was replaced in a second
> round — a 2 × 2 grid with one cell highlighted is the generic dashboard /
> app-grid glyph. The current mark and the full option set are in
> [`mark-options.md`](mark-options.md). This document is kept for the
> reasoning and for the rejected concepts, which were not redrawn.

Five concepts were drawn. One was adopted, then **cut after rendering**, and
the replacement is what ships. That sequence is the most useful thing in this
document, so it is written up honestly rather than tidied away.

**Outcome:** the lit-pane window adopted.

## The brief

- Legible at 16 px, because the mark's most common appearance is a browser tab
  next to eighteen other localhost tabs.
- Under ten SVG elements — it ships inline in a dashboard header, not as a
  fetched asset.
- Says "something is running at home", not "we do robots".
- Works in `currentColor` mono, because it appears on GitHub's light ground.
- Cannot be mistaken for a UI control. This one was added *after* the first
  adopted concept failed on exactly that point.

## The concept that was cut

### Enclosure and lamp — adopted, then rejected on render

A rounded rectangle (22 × 14) with a horizontal vent and a solid dot at the
right-hand end. Front panel of a small appliance, indicator lit.

On paper it was the strongest idea in the set: correct hierarchy (housing
faint, lamp solid), an honest reference to the actual object in the actual
cupboard, and a clean 16 px reading.

Rendered at 64 px and above, it is **an iOS toggle switch in the on position**.
A pill, a track, a knob at the right. Once seen it cannot be unseen, and in a
dashboard header — a surface that contains real toggles — it would be actively
confusing rather than merely unfortunate.

The lesson is procedural: the concept was checked at 16 px, where it passed,
and not at 128 px, where the failure lives. Both ends of the range are now part
of the test.

## The adopted concept

### Lit pane — adopted

A 2 × 2 window, bottom-right pane filled.

It is the palette's thesis drawn directly, it reads simultaneously as a window
and as an app grid with one app running, and there is no UI control it collides
with. The mullions are lighter than the frame, so the mark degrades gracefully:
at 16 px it becomes a box with a bright corner rather than a smear.

Pane position was tested. Top-right reads as a notification badge; bottom-left
reads as a resize handle; bottom-right is clean.

## Also rejected

### The droid head

A visor slot in a rounded square — the closest thing to drawing the org's name.
Rejected because it fixes the identity to a joke, and because at 16 px a
horizontal slot in a square is a hamburger menu with one line.

### The house with a node inside

A pentagon house outline containing a filled circle. Too literal, and the
pentagon reads as the generic "home" glyph from the first tab of every mobile
app ever shipped. Also fails in mono: with no fill difference the circle looks
like a bullet in a box.

The adopted mark is arguably this idea done right — the house is implied by
the panes rather than outlined, so it never becomes a pictogram.

### The plug / power symbol

IEC 5009 with an amber fill. Instantly legible and instantly not ownable — it
is a standard symbol with a fixed meaning, so the mark would say "power button"
wherever it sat near a control. Rejected on function.

## The size test

Every candidate is rendered at 16, 20, 24, 32, 64 and 128 px, on both grounds,
and judged at **both ends** rather than only at the small one.

| Candidate | 16 px | 128 px |
| :--- | :--- | :--- |
| Lit pane | box with a bright corner — holds | window, one room lit — holds |
| Enclosure and lamp | dot in a rectangle — holds | **toggle switch — fatal** |
| Droid head | reads as a menu icon | holds |
| House with node | reads as a generic home glyph | holds |
| Power symbol | holds | holds, but isn't ours |

The contact sheet used for this is regenerable: render the four SVGs at those
sizes on `#101211` and on `#f2f4f6`, and look at the large end first.

## Why the pane is never dark

An unlit variant was drawn — frame and mullions, no fill — for disabled states
and loading skeletons. It was cut.

The claim this org makes is that the machines are running. A mark whose default
state can be "off" undercuts that every time it appears greyed out in a nav
bar. Disabled states drop opacity on the whole mark, which reads as "this
control is unavailable" rather than "the house is down".
