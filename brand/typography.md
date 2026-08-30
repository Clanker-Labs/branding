# Typography

Four roles, three families. The tension in the system is deliberate: the
*labels* are industrial and the *prose* is not.

| Role | Family | Setting |
| :--- | :--- | :--- |
| Display | Space Grotesk 600–700 | headings, app names, numbers on the dashboard |
| Label | Space Grotesk 600 | uppercase, `+0.08em`, section keys and panel legends |
| Prose | Source Serif 4 400 | READMEs, docs-site body, long explanations |
| Data | JetBrains Mono 400 | ports, paths, hostnames, log output, env keys |

Display and label are **one variable face at two weights**, where they used to
be two families. See below.

## Why a serif for the prose

Because the documentation in this org is *written*. The selfmail README spends
three paragraphs on why residential SMTP silently fails; the selfkey README
opens by stating its security model in one sentence and derives the rest from
it. That is essay writing, and it earns a reading face.

Setting it in the same grotesque as the panel labels would flatten the
difference between a thing you operate and a thing you read. Source Serif 4 has
a low-contrast, sturdy build that holds up at 16 px on a dark ground, where a
Didone would shimmer.

This is the one real risk in the identity, and it is the reason the system does
not look like every other homelab dashboard.

## Why Space Grotesk for the machinery

It is [Unchained Labs'](https://github.com/Unchained-Labs/branding) display
face, and this org now shares that palette and that estate. Type is the other
half of a brand; sharing the colour and not the letterforms would have left the
two systems half-aligned, which reads as an unfinished job rather than as a
distinction.

**This reverses an earlier decision, and the reason it can be reversed is that
the reason for it expired.** The previous version of this document rejected
Space Grotesk explicitly — it is the personal brand's display face, and
Clanker-Labs "needs to read as a sibling, not a clone". That argument was about
a *different relationship*. Clanker-Labs is now deliberately part of the
Unchained estate rather than deliberately distinct from a personal brand, and
the thing that signals independence turns out to be which org ships the system,
not which grotesque it sets its headings in.

### What was given up

Archivo has a real condensed sibling, drawn alongside it rather than derived by
squashing, and the label role used it: genuine condensed forms rather than a
`font-stretch` hack. Space Grotesk has no narrow cut, so the label role is now
the same face at weight 600, uppercase and letterspaced.

That is a real loss and it is worth naming rather than glossing. Labels are
slightly wider than they were, which matters most in the tightest place — panel
legends on the dashboard. The mitigation is already in the rules below: labels
are uppercase and tracked `+0.08em`, and at that treatment the difference
between a condensed grotesque and a normal one is far smaller than it is in
running text. Two families collapsing into one variable file also removes a
network request and about 35 KB per surface.

Still deliberately not Inter, which remains the default that signals no
decision was made — including for prose, see below.

## Scale

A 1.25 ratio, because the dashboard is dense and a 1.333 scale pushes panel
headings into the body copy of the panel above.

| Step | Size | Used for |
| :--- | ---: | :--- |
| `--text-xs` | 0.75rem | labels, unit suffixes |
| `--text-sm` | 0.875rem | captions, table cells, log lines |
| `--text-base` | 1rem | body |
| `--text-lg` | 1.25rem | lead paragraphs, panel titles |
| `--text-xl` | 1.5rem | section headings |
| `--text-2xl` | 1.875rem | page titles |
| `--text-3xl` | 2.375rem | the one hero line per page |

## Rules

- Running prose sits at **62–68 characters**. The docs site caps at `68ch`.
- Headings get `text-wrap: balance`. Lead paragraphs get `text-wrap: pretty`.
- Numbers that stack — ports, uptimes, byte counts — get
  `font-variant-numeric: tabular-nums`. This is not optional on the dashboard;
  a column of ports that jitters is the tell of an unconsidered UI.
- Uppercase is **only** the label role. Uppercase body text, uppercase buttons,
  and uppercase headings are all wrong here.
- Never set prose in the mono face to look technical. Mono is for strings a
  human might copy: `127.0.0.1:8120`, `~/apps/chezmoi`, `TOKEN_ENCRYPTION_KEY`.

## Fallbacks

All three families are open-licensed (Space Grotesk: OFL; Source Serif 4: OFL;
JetBrains Mono: OFL) and self-hosted alongside the app — this org does not call
out to a font CDN from a machine that is deliberately not reachable from the
internet.

Space Grotesk ships as a **variable** file with a `wght` axis of 300–700, which
is why one face covers both the display role (600–700) and the label role
(600) from a single request.

```
--font-display: "Space Grotesk", ui-sans-serif, system-ui, sans-serif;
--font-label:   "Space Grotesk", ui-sans-serif, system-ui, sans-serif;
--font-prose:   "Source Serif 4", ui-serif, Georgia, serif;
--font-mono:    "JetBrains Mono", ui-monospace, "SF Mono", monospace;
```
