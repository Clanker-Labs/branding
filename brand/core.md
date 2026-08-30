# The core — a living mark

**Status:** adopted August 2026, alongside [Porchlight](palette.md) rather than
replacing it.

Porchlight is a palette for *rooms*: a graphite ground under one warm lamp,
domestic and still. It is right for a dashboard you read.

The core is for the one surface you **talk to**. An assistant you address by
voice needs something to address, and a logo cannot do that job — a static mark
is the same whether it is listening, thinking, or has crashed.

## The thesis

**State is the design.** Everything the core does is a readout, and nothing it
does is decoration. If you cannot name what a movement tells you, it should not
be moving.

That is the whole discipline here, and it is what separates this from the genre
it obviously belongs to. Sci-fi interfaces animate constantly to look busy;
busy-looking is exactly the wrong signal from something that is supposed to be
attending to you. A core at rest should look **at rest** — awake, but not
performing.

## The five states

| State | Reads as | Motion | Hue | Unchained token |
| :--- | :--- | :--- | :--- | :--- |
| `idle` | present, not working | one slow breath, ~6s | teal, dim | `--ul-accent-dim` `#00A888` |
| `listening` | hearing you | rings expand with your voice | teal, bright | `--ul-accent` `#00D4AA` |
| `thinking` | working, no answer yet | inner ring rotates, breath holds | amber | `--ul-warn` `#E8B339` |
| `speaking` | answering | pulses on the syllables | near-white | `--ul-heading` `#E8EDF2` |
| `alert` | something needs you | one sharp expansion, then still | red | `--ul-down` `#E5484D` |

The hues are [Unchained Labs'](https://github.com/Unchained-Labs/branding),
because the core ships inside Unchained surfaces. Both builds read them from
the live `--core-*` custom properties, so a host page that defines the `--ul-*`
palette repaints the core without touching this component — and the CSS build
and the canvas build cannot drift apart, because there is one source for both.

Two states borrow from Unchained's status axis, which that palette otherwise
keeps strictly separate from the brand accent. The exemption is narrow and
deliberate: `thinking` and `alert` *are* status — "working" and "wrong" — so
they are reading the axis rather than colliding with it. `speaking` uses
heading ink rather than a hue, so the loudest state does not invent a sixth
colour, and `idle`/`listening` are one hue at two luminances, which is the
distinction the palette already draws between `accent` and `accent-dim`.

Breathing rather than spinning is the load-bearing choice. A spinner means
"wait"; a breath means "here". They are different promises, and an assistant
that spins at rest is telling you it is stuck.

`alert` deliberately moves ONCE and then stops. A pulsing alert becomes
wallpaper within a minute — the eye adapts to periodic motion and stops
reporting it — so the attention is spent on the transition, which the eye
cannot adapt to.

## Motion budget

The machine this runs on has been OOM-killed. A dashboard is left open for days,
so anything here runs for days.

- **CSS animation only, no `requestAnimationFrame` loop.** Transforms and
  opacity are composited on the GPU and cost nothing measurable when the tab is
  backgrounded; a rAF loop keeps a core busy forever whether or not anyone is
  looking.
- **No blur filters in the animation.** `filter: blur()` re-rasterises every
  frame and is the single most expensive thing you can animate. Glow is a
  static radial-gradient underneath.
- **Idle is the cheap state.** One 6-second transform on two elements.
  Everything expensive is tied to something actually happening.
- **`prefers-reduced-motion` stops the motion and keeps the colour.** State is
  still legible without a single thing moving, because state is carried by hue
  and brightness too — never by motion alone. That is an accessibility
  requirement and it is also what makes the core readable in a screenshot.

## Voice

`setLevel(0..1)` drives the ring radius while listening. It is the amplitude of
what the microphone hears, smoothed — not a spectrum, not a waveform.

A waveform looks more impressive and says less: at conversational distance it is
mostly noise, and a visualiser that dances at silence teaches you to distrust
it. One number that means "I can hear you this loudly" is honest and is the only
thing the speaker needs to know.

## Two builds

**`neural.js` is the real one** — a sphere of nodes, edges between near
neighbours, and signals travelling along them. The distinction that matters is
that you can see something moving *between* parts rather than the parts moving
together: nodes pulsing in place read as decoration, a signal crossing an edge
reads as thought.

**`core.js` is the CSS-only fallback** — rings and an orb, no canvas, no loop.
Right for a 30px badge in a list, where a 90-node graph is an illegible smudge
that costs a frame budget to draw.

### On the loop

The CSS version argued that a `requestAnimationFrame` loop runs for as long as
a dashboard is open, on a machine that has been OOM-killed. That was right about
the risk and wrong about the source: what exhausted the box was several browser
instances, image builds and servers at once, not one canvas.

A network cannot be drawn without a loop. So the loop exists, and the
mitigations are enforced rather than promised:

- Stops when the tab is hidden. A backgrounded dashboard costs nothing.
- Stops when the canvas scrolls out of view, via `IntersectionObserver`.
- Device pixel ratio capped at 2 — above that the pixel count triples for a
  glow nobody can see.
- `prefers-reduced-motion` draws **one** frame and stops. Still legible,
  because depth and hue carry the state rather than the movement.
- `destroy()` exists, and callers use it.

## Files

| File | Use |
| :--- | :--- |
| `assets/core/neural.js` | The network. `NeuralCore.attach(el)`. |
| `assets/core/core.css` | Both builds' styling. Drop in, no build step. |
| `assets/core/core.js` | The CSS-only fallback, for badge sizes. |
| `assets/core/demo.html` | Every state, and a microphone button. |
