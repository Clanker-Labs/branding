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

| State | Reads as | Motion | Hue |
| :--- | :--- | :--- | :--- |
| `idle` | present, not working | one slow breath, ~6s | cyan, dim |
| `listening` | hearing you | rings expand with your voice | cyan, bright |
| `thinking` | working, no answer yet | inner ring rotates, breath holds | amber |
| `speaking` | answering | pulses on the syllables | warm white |
| `alert` | something needs you | one sharp expansion, then still | red |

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

## Files

| File | Use |
| :--- | :--- |
| `assets/core/core.css` | The component. Drop in, no build step. |
| `assets/core/core.js` | `Core.attach(el)` → `.setState()`, `.setLevel()`. |
| `assets/core/demo.html` | Every state, side by side. |
