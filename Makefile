# Rasterise the logo SVGs. The SVGs are the source of truth; everything under
# assets/logo/png is generated and safe to delete.
#
# Runs librsvg in a container rather than expecting it installed: this repo is
# opened on whatever machine is to hand, and a branding repo should not require
# a toolchain to read.
.PHONY: png
png:
	docker run --rm -v "$(CURDIR)":/w -w /w debian:bookworm-slim sh tools/render-png.sh

.PHONY: verify
verify: ## check the rendered PNGs are the sizes and inks they claim
	docker run --rm -v "$(CURDIR)":/w -w /w python:3-slim sh -c \
	  'pip install -q pillow && python tools/verify-png.py'

.PHONY: palette-image
palette-image: ## rebuild the palette hero image from tokens.json
	docker run --rm -v "$(CURDIR)":/w -w /w debian:bookworm-slim sh tools/render-palette.sh
