# fonts

Space Grotesk, subset and converted to woff2, so every surface in this org can
self-host the display face instead of calling a CDN from a machine that is
deliberately not reachable from the internet.

| File | Covers | Size |
| :--- | :--- | ---: |
| `space-grotesk-latin.woff2` | `U+0000-00FF` and the usual punctuation/symbol ranges | 26 KB |
| `space-grotesk-latin-ext.woff2` | `U+0100-02BA` and the Latin Extended ranges | 19 KB |

Both are **variable** files carrying a `wght` axis of 300–700. That is the whole
reason one face covers two roles: display wants 600–700 and label wants 600, and
a single variable file serves both from one request. The pair it replaced —
Archivo plus Archivo Narrow — was two families and two downloads.

Split on `unicode-range` exactly as the other vendored faces are, so a page that
never renders a Latin Extended character never fetches the second file.

Rebuilt from `SpaceGrotesk[wght].ttf` upstream with `fontTools.subset`
(`--flavor=woff2 --layout-features=* --no-hinting --desubroutinize`).

Licence: SIL Open Font License 1.1 — see `OFL-SpaceGrotesk.txt`.
