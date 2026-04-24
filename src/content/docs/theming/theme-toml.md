---
title: theme.toml reference
description: Every field in a kara theme spec, annotated.
---

A complete annotated example, assembled from the shipped `default`, `moonlight`, and `fantasy` themes.

```toml
# Root-level keys (must come BEFORE any [section] header).
# gtk_theme  — the GTK theme name beautify writes into settings.ini
# icon_theme — the icon theme beautify writes into settings.ini
# file_icon_theme — separate icon theme for file managers, defaults to icon_theme
gtk_theme = "Adwaita-dark"
icon_theme = "Adwaita"

[meta]
name = "moonlight"              # must match the directory name
author = "you"
mode = "dark"                   # "dark" | "light"
default_variant = "calm"        # which variant `apply <theme>` uses

[wallpaper]
# Optional top-level wallpaper fallback. Usually each variant
# overrides this — see [variants.<name>].wallpaper below.
# file = "default-wallpaper.png"

[palette]
primary = "#8fa3c4"             # anchor color. Accent, bg, fg are derived.
accent_strategy = "balanced"    # how the accent is pulled from primary:
                                #   "balanced" | "complement" | "analogous"
contrast = "medium"             # "low" | "medium" | "high" — drives bg/fg spread

[style]
radius = "none"                 # "none" | "small" | "medium" | "large"
density = "normal"              # "compact" | "normal" | "loose"
surface_style = "soft"          # "flat" | "soft"
transparency = 0.92              # alpha for terminal bg (foot, kitty, kara-toe)
blur = false                    # backdrop blur on transparent surfaces

[fonts]
ui_family = "FiraCode Nerd Font"
ui_size = 12
mono_family = "FiraCode Nerd Font"
mono_size = 14

[cursor]
theme = "oreo_spark_lite_cursors"
size = 28

# ── Optional: window border structured block ──────────────────────────
[window_border]
width = 2
radius = 0
color_focused = "$accent"      # $accent / $bg / $bg2 / $fg / $danger
color_unfocused = "$bg2"
color_urgent = "$warning"

# SVG tile that's rasterized and tiled across the border rect on apply.
# Path is relative to the theme directory.
[window_border.svg_tile]
path = "borders/gothic-tile.svg"
tile_width = 48
tile_height = 48
edge_mode = "repeat"            # "repeat" | "stretch" | "mirror"
opacity = 1.0
tint_from_palette = "$accent"

[window_border.svg_overlay]
path = "borders/fantasy-rune-corner.svg"
anchor = "corner"               # "corner" | "edge" | "full"
opacity = 1.0
tint_from_palette = "$accent"

# ── Optional: bar appearance ──────────────────────────────────────────
[bar]
background = true
background_color = "$bg"
background_alpha = 60
height = 38
pill = true
hide_center = true              # hide the center section
blur = true
edge_padding_x = 14
edge_padding_y = 4
module_gap = 14
module_padding_x = 16
module_padding_y = 2
module_rounded = 0
font_family = "ProFont IIx Nerd Font Mono"
font_size = 14
icon_size = 17                  # nerd-font icons often render smaller than text
# When present, replaces the user's `bar { modules { } }` at parse time.
modules = [
    "left monitor group:nav",
    "center workspaces hex",
    "right cpu group:system",
    "right memory group:system",
    "right clock \"%a %d %b %H:%M\"",
]

[bar.module_background_svg]
path = "borders/gothic-tile.svg"
tile_width = 48
tile_height = 48
edge_mode = "repeat"
opacity = 1.0

[bar.svg_overlay]
path = "bar/fantasy-banner.svg"
mode = "background"             # "background" | "foreground"
opacity = 0.9

# ── Optional: sound theme (reserved, no renderer consumes yet) ────────
[sounds]
theme_name = "freedesktop"
[sounds.events]
notify_normal = "message-new-instant.oga"
notify_critical = "dialog-warning.oga"
focus = "window-attention.oga"

# ── Optional: animation timing ────────────────────────────────────────
[animations]
duration_ms_fast = 120
duration_ms_normal = 200
duration_ms_slow = 350
easing = "ease-out-cubic"       # "linear" | "ease-out-cubic" | etc.

# ── Optional: nvim preset ─────────────────────────────────────────────
[nvim]
preset = "semantic"             # passed to kara.nvim dispatch
transparent = true

# ── Variants ──────────────────────────────────────────────────────────
# Each variant swaps palette + wallpaper. Can reference a preset by name,
# or inline a palette block.

[variants.calm]
wallpaper = "calm.mp4"          # resolved against wallpapers/ in the theme dir
preset = "nord"                 # optional: name of a built-in preset in kara-theme
[variants.calm.palette]         # inline palette (used if no preset, or as override)
primary = "#8fa3c4"
accent_strategy = "balanced"
contrast = "medium"

[variants.deep]
wallpaper = "deep.mp4"
[variants.deep.palette]
primary = "#5b6d96"
accent_strategy = "balanced"
contrast = "medium"

# Variants can also carry decoration data — parsed opaquely for forward
# compatibility. Today these are schema-only.
[variants.blood.borders]
focused_texture = "borders/blood-focused.9.png"
unfocused_texture = "borders/blood-unfocused.9.png"
thickness_px = 4
corner_overlay = "borders/blood-rune.svg"

[variants.blood.bar_graphics]
background = "bar/blood-banner.png"
background_tile = true

[variants.blood.cursor_override]
theme = "Fantasy-Blood-Cursors"
size = 24

[variants.blood.icons]
theme = "Fantasy-Icons"

[variants.blood.sounds]
notify = "sounds/fantasy-notify.ogg"
focus = "sounds/fantasy-focus.ogg"
```

## Palette placeholders

Anywhere a field takes a color, you can use either:

- An explicit hex string — `"#8fa3c4"`
- A palette placeholder — `"$accent"`, `"$bg"`, `"$bg2"`, `"$fg"`, `"$fg_muted"`, `"$danger"`, `"$warning"`, `"$ok"`

Placeholders are resolved at render time against the current variant's resolved palette. That means a `window_border` block written once against `$accent` tracks whatever color the active variant lands on.

## Where the full derivation lives

The field → output-color mapping is code in `kara-theme/src/derive.rs` (`accent_strategy`, `contrast`). New built-in presets (`vague`, `gruvbox`, `nord`) also live there. User-authored variants without a `preset` reference fall through to the derive-from-primary path, so you never need to touch Rust to ship a theme.
