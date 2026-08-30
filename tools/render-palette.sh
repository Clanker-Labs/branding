# Rasterises the palette hero image. Invoked by `make palette-image`.
set -eu
cd "$(dirname "$0")/.."
apt-get update -qq >/dev/null 2>&1 && apt-get install -y -qq --no-install-recommends \
  librsvg2-bin fonts-dejavu-core python3 >/dev/null 2>&1
python3 tools/mkpalette.py
rsvg-convert -w 784 assets/palette/chain-teal.svg -o assets/palette/chain-teal.png
ls -l assets/palette/chain-teal.png
