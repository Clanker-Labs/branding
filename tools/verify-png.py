"""Check the rendered PNGs are the size and ink they claim to be.

Worth having because both failure modes are silent: a mis-scaled raster looks
fine in a file listing, and `mark-mono-white` rendering black is invisible
against a dark preview background — you find out when it disappears on a dark
README.
"""

import glob
import os
import re
import sys

from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), "..", "assets", "logo", "png")
LOCKUP_RATIO = 172 / 32

EXPECTED_INK = {"black": (0, 0, 0), "white": (255, 255, 255)}
ACCENT = (0, 212, 170)        # #00D4AA, Chain Teal — dark grounds
ACCENT_LIGHT = (0, 96, 78)    # #00604E, the light-ground variant


def mean_opaque(path):
    image = Image.open(path).convert("RGBA")
    pixels = [p for p in image.getdata() if p[3] > 200]  # noqa: deprecated in Pillow 14
    if not pixels:
        return None, image.size
    mean = tuple(sum(p[i] for p in pixels) // len(pixels) for i in range(3))
    return mean, image.size


def close(a, b, tolerance=3):
    """Antialiasing moves a channel by a point or two; that is not a defect."""
    return all(abs(x - y) <= tolerance for x, y in zip(a, b))


def main():
    problems = []
    files = sorted(glob.glob(os.path.join(ROOT, "*.png")))
    if not files:
        print("no PNGs found — run `make png`")
        return 1

    for path in files:
        name = os.path.basename(path)
        mean, (width, height) = mean_opaque(path)
        if mean is None:
            problems.append(f"{name}: no opaque pixels — rendered empty")
            continue

        square = re.search(r"-(\d+)\.png$", name)
        if name.startswith("mark-lockup-h"):
            want_h = int(re.search(r"-h(\d+)\.png$", name).group(1))
            if height != want_h:
                problems.append(f"{name}: height {height}, expected {want_h}")
            if abs(width / height - LOCKUP_RATIO) > 0.02:
                problems.append(f"{name}: aspect {width}x{height} is not 172:32")
        elif square:
            want = int(square.group(1))
            if (width, height) != (want, want):
                problems.append(f"{name}: {width}x{height}, expected {want}x{want}")

        for ink, rgb in EXPECTED_INK.items():
            if f"mark-mono-{ink}-" in name and not close(mean, rgb):
                problems.append(f"{name}: ink is {mean}, expected {rgb}")
        if name.startswith("mark-accent-") and not close(mean, ACCENT, tolerance=4):
            problems.append(f"{name}: accent is {mean}, expected ~{ACCENT}")
        # The light variant exists precisely BECAUSE it is a different ink; if
        # it renders as the dark accent, the fix silently did not ship.
        if name.startswith("mark-light-") and not close(mean, ACCENT_LIGHT, tolerance=4):
            problems.append(f"{name}: light accent is {mean}, expected ~{ACCENT_LIGHT}")

    print(f"checked {len(files)} PNGs")
    for problem in problems:
        print(f"  ✗ {problem}")
    if problems:
        return 1
    print("  all sizes and inks correct")
    return 0


if __name__ == "__main__":
    sys.exit(main())
