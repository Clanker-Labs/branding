# Typography

Four roles, three families. The tension in the system is deliberate: the
*labels* are industrial and the *prose* is not.

| Role | Family | Setting |
| :--- | :--- | :--- |
| Display | Archivo 600–700 | headings, app names, numbers on the dashboard |
| Label | Archivo Narrow 600 | uppercase, `+0.08em`, section keys and panel legends |
| Prose | Source Serif 4 400 | READMEs, docs-site body, long explanations |
| Data | JetBrains Mono 400 | ports, paths, hostnames, log output, env keys |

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

## Why Archivo for the machinery

Archivo is a grotesque drawn for high-performance printing at small sizes —
squared terminals, tight apertures, a narrow sibling that was designed
alongside it rather than derived by squashing. That narrow cut is what makes
the label role work: real condensed forms rather than a `font-stretch` hack.

Deliberately not Inter (the default that signals no decision was made) and not
Space Grotesk (the personal brand's display face — this org needs to read as a
sibling, not a clone).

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

All three families are open-licensed (Archivo and Archivo Narrow: OFL;
Source Serif 4: OFL; JetBrains Mono: OFL) and self-hosted alongside the app —
this org does not call out to a font CDN from a machine that is deliberately
not reachable from the internet.

```
--font-display: "Archivo", ui-sans-serif, system-ui, sans-serif;
--font-label:   "Archivo Narrow", "Archivo", ui-sans-serif, sans-serif;
--font-prose:   "Source Serif 4", ui-serif, Georgia, serif;
--font-mono:    "JetBrains Mono", ui-monospace, "SF Mono", monospace;
```
