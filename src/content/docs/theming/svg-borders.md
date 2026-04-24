---
title: SVG borders
description: Texture window borders by tiling an SVG pattern.
---

kara themes can replace the solid-color window border with a **tiled SVG texture**. `fantasy`'s gothic stained-stone border is the canonical example.

## Declare a tile

In `theme.toml`:

```toml
[window_border]
width = 6
radius = 0
color_focused = "$accent"
color_unfocused = "$bg2"
color_urgent = "$danger"

[window_border.svg_tile]
path = "borders/gothic-tile.svg"
tile_width = 48
tile_height = 48
edge_mode = "repeat"
opacity = 1.0
tint_from_palette = "$accent"
```

| Field | Meaning |
|-------|---------|
| `path` | SVG file, relative to the theme directory |
| `tile_width` / `tile_height` | Rasterized tile size in pixels |
| `edge_mode` | `"repeat"` / `"stretch"` / `"mirror"` |
| `opacity` | 0.0 – 1.0 |
| `tint_from_palette` | Optional palette placeholder — tints the tile to match the palette slot |

## How it works

On `kara-beautify apply`, beautify rasterizes the SVG into a PNG using the tile dimensions and tint. The PNG lands alongside the other generated files; `kara-gate` picks it up via theme state and tiles it across the border rect in place of the solid color.

If no `[window_border.svg_tile]` block exists, the border falls back to the flat `color_focused` / `color_unfocused` colors.

## Corner / edge overlays

```toml
[window_border.svg_overlay]
path = "borders/fantasy-rune-corner.svg"
anchor = "corner"           # "corner" | "edge" | "full"
opacity = 1.0
tint_from_palette = "$accent"
```

`corner` stamps the overlay in each corner of the border rect. `edge` centers it along each edge. `full` stretches a single overlay across the whole rect.

## Choosing a tile size

Too small and the pattern disappears; too large and you lose the tiling effect. A good starting point for a 4–6 px `width` border is **48×48**. Adjust based on how dense your SVG pattern is.

## Palette-tinted designs

Use `tint_from_palette` so your tile tracks the active variant automatically. The raw SVG should be drawn in grayscale or desaturated tones; beautify multiplies the palette color in at rasterization time. This is how `fantasy.blood`, `fantasy.venom`, and `fantasy.wraith` get three distinct border looks from the same `gothic-tile.svg`.

## Where the SVG goes

Your theme directory structure:

```
~/.local/share/kara/themes/mytheme/
  theme.toml
  borders/
    gothic-tile.svg
    fantasy-rune-corner.svg
  wallpapers/
    ...
```

Ship SVGs into the user theme directory — the `make install` target intentionally does **not** copy wallpaper or asset binaries out of the repo, since they're gitignored. User themes live entirely under `~/.local/share/kara/`.
