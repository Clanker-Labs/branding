#!/usr/bin/env python3
"""Builds the palette hero image: surface ramp, ink ramp, accent, status, core.

Generated from tokens.json so the image can never disagree with tokens.css.
Contrast ratios are COMPUTED here rather than stored in the tokens, because a
stored ratio is a number that can go stale silently while still looking
authoritative. `make palette-image`.
"""
import json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
T = json.loads((ROOT / "tokens" / "tokens.json").read_text())


def val(group, key):
    return T[group][key]["value"]


BG = val("color", "bg")


def _srgb(c):
    c /= 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def _lum(h):
    h = h.lstrip("#")[:6]
    r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
    return 0.2126 * _srgb(r) + 0.7152 * _srgb(g) + 0.0722 * _srgb(b)


def ratio(fg, bg=None):
    la, lb = _lum(fg), _lum(bg or BG)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


PAD = 48
SW, SH, GAP = 128, 76, 12
ROW_H = 168
# Width follows the widest row rather than being a round number a person picked.
# The core row has five swatches and is the widest thing here; hardcoding 1200
# left a third of the canvas empty and made the image look like a crop.
WIDEST = 5
W = PAD * 2 + WIDEST * (SW + GAP) - GAP
FD = "Space Grotesk, DejaVu Sans, sans-serif"
FM = "JetBrains Mono, DejaVu Sans Mono, monospace"
o = []


def label(x, y, text, fill, size=11, font=FD, track=0.0, weight=400, anchor="start"):
    o.append(f'  <text x="{x:.0f}" y="{y:.0f}" fill="{fill}" font-family="{font}" '
             f'font-size="{size}" font-weight="{weight}" letter-spacing="{track}" '
             f'text-anchor="{anchor}">{text}</text>')


def swatches(y, title, items, show_ratio=True):
    """items: [(display name, hex)]. Returns the y of the next row."""
    label(PAD, y, title, val("color", "faint"), 10, FD, 1.6, 600)
    top = y + 16
    for i, (name, hexv) in enumerate(items):
        x = PAD + i * (SW + GAP)
        o.append(f'  <rect x="{x}" y="{top}" width="{SW}" height="{SH}" rx="6" '
                 f'fill="{hexv}" stroke="{val("color", "line")}"/>')
        label(x, top + SH + 20, name, val("color", "body"), 11, FM, 0, 500)
        label(x, top + SH + 36, hexv, val("color", "muted"), 10, FM)
        if show_ratio:
            label(x + SW, top + SH + 36, f"{ratio(hexv):.2f}:1",
                  val("color", "faint"), 10, FM, 0, 400, "end")
    return y + ROW_H


# --- header: the mark, then the wordmark, then the provenance -----------------
mark = (ROOT / "assets" / "logo" / "mark-accent.svg").read_text()
inner = re.search(r"<svg[^>]*>(.*)</svg>", mark, re.S).group(1)
o.append(f'  <g transform="translate({PAD},{PAD - 6}) scale(1.25)">{inner}</g>')
label(PAD + 52, PAD + 22, T["org"].upper(), val("color", "heading"), 15, FD, 2.2, 700)
label(PAD + 52, PAD + 40, f'{T["name"]} · v{T["version"]} · {T["scheme"]}',
      val("color", "muted"), 10, FM)
label(W - PAD, PAD + 22, "upstream", val("color", "faint"), 9, FD, 1.6, 600, "end")
label(W - PAD, PAD + 40, T["upstream"].split(" · ")[0], val("color", "muted"), 10, FM,
      0, 400, "end")

y = PAD + 86
y = swatches(y, "SURFACES", [(k, val("color", k)) for k in
                             ("bg", "bgRaised", "line")], show_ratio=False)
y = swatches(y, "INK", [(k, val("color", k)) for k in
                        ("heading", "body", "muted", "faint")])
y = swatches(y, "ACCENT", [(k, val("color", k)) for k in ("accent", "accentDim")])
y = swatches(y, "STATUS — A SEPARATE AXIS",
             [(k, val("status", k)) for k in ("up", "warn", "down")]
             + [("downRaised", val("color", "downRaised"))])
y = swatches(y, "THE CORE — STATE READOUTS",
             [(k, T["core"][k]) for k in
              ("idle", "listening", "thinking", "speaking", "alert")])

# The one thing a swatch grid cannot show: that two of these axes are 26 degrees
# apart and are kept legible by a glyph rather than by hue.
note = ("Accent 168°, status-pass 142° — 26° apart. "
        "Status is never encoded in colour alone.")
label(PAD, y + 4, note, val("color", "faint"), 11, FD)

H = y + 32
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" '
       f'viewBox="0 0 {W} {H}" role="img" aria-label="{T["org"]} palette">\n'
       f'  <rect width="{W}" height="{H}" fill="{BG}"/>\n'
       + "\n".join(o) + "\n</svg>\n")

out = ROOT / "assets" / "palette" / "chain-teal.svg"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(svg)
print(f"wrote {out.relative_to(ROOT)} ({W}x{H})")
