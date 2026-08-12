# The mark

A four-pane window with one pane lit.

![the Porchlight mark](../assets/logo/mark-accent.svg)

## Why this

It is the palette's thesis drawn in four elements: warm light inside a dark
shell, and nothing spilling onto the street. Every service in this org binds to
loopback and is reachable only over the tailnet — the house is lit and the
curtains are shut.

It carries a second reading that is equally true. Four panes is a grid of apps
and one of them is running, which is precisely what the chezmoi dashboard shows
you. Neither reading is the "correct" one; they are the same claim at different
scales.

It is deliberately not a robot. "Clanker" is a joke the org tells in words, and
drawing the joke as a droid head fixes the identity to a gag that stops being
funny by the third year.

## Construction

On a 32 × 32 grid:

| Element | Geometry | Weight |
| :--- | :--- | :--- |
| Frame | `rect x 6, y 6, w 20, h 20, rx 3.5` | stroke `1.5`, opacity `0.45` |
| Mullions | `M16 7 V25` and `M7 16 H25` | stroke `1.2`, opacity `0.3` |
| Lit pane | `rect x 17.2, y 17.2, w 7.3, h 7.3, rx 1.5` | solid fill |

The hierarchy inverts the obvious one: the frame is the weakest element and the
lit pane is the only solid one. The building is the consequence; the light is
the subject. The mullions are weaker still, so that at small sizes they fade
before the frame does and the mark degrades toward "a box with a bright corner"
rather than toward mush.

The lit pane is the **bottom-right**. Top-right was drawn and reads as a
notification badge; bottom-left reads as a UI resize handle.

## Files

| File | Use |
| :--- | :--- |
| `assets/logo/mark-accent.svg` | Default. Amber pane, transparent ground. |
| `assets/logo/mark-mono.svg` | `currentColor` throughout. Nav bars, buttons, light grounds. |
| `assets/logo/favicon.svg` | 6 px-radius graphite tile plus the mark, mullions dropped. |
| `assets/logo/mark-lockup.svg` | Mark plus `CLANKER LABS`, horizontal. |

## Rules

- **Minimum size** 16 px, verified by rendering rather than by eye — see
  [`../research/mark-study.md`](../research/mark-study.md). At that size the
  mullions carry no information, which is why `favicon.svg` removes them
  instead of shrinking them.
- **Clear space** at least one pane-width on every side. The frame stroke does
  not count as clear space.
- **The pane is always lit.** There is no dark variant. An unlit mark states
  the opposite of what the org does; disabled states drop opacity on the whole
  mark instead.
- **One pane only.** Two lit panes turns a statement into a pattern and the
  mark into a loading spinner.
- **Colour**: amber pane on graphite, or `currentColor` mono. Never a gradient,
  never a second hue, and never a status colour — the pane is not a health
  indicator and must not be recoloured green or red to signal state.
- **On light grounds** (GitHub light mode, printed slides) use `mark-mono.svg`
  and let it inherit the ink. Amber on white falls to 2.3:1 and reads as a
  warning.
- **Don't** rotate it, fill the other three panes, round it into a circle, add a
  chimney, or set the mark on a photograph.

## Wordmark

`CLANKER LABS` — uppercase, Archivo Narrow 600, tracked `+0.08em`.

The uppercase-condensed setting is borrowed from the silkscreen on the
equipment this org actually runs: rack ears, PSU labels, port legends. It is
the typography of something that expects to be read at an angle, in bad light,
by someone crouching in a cupboard.

The org is written **Clanker-Labs** in prose and URLs (it is the GitHub org
name) and `CLANKER LABS` in the mark. Both are correct in their place; never
hyphenate the wordmark.
