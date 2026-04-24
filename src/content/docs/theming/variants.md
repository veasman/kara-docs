---
title: Variants
description: Multi-variant themes — same aesthetic, different palette.
---

A **variant** is a palette swap within a theme. You get to stay in the same theme's aesthetic (fonts, bar layout, border SVGs) while changing the color feel.

The three shipped themes each carry several variants:

| Theme | Variants |
|-------|----------|
| `default` | `vague` (default), `gruvbox`, `nord` |
| `moonlight` | `calm` (default), `deep`, `frost` |
| `fantasy` | `blood` (default), `venom`, `wraith` |

## Apply a variant

```sh
kara-beautify apply moonlight --variant frost
```

Without `--variant`, the `meta.default_variant` from `theme.toml` is used.

## List variants

```sh
kara-beautify list-variants moonlight
```

## Toggle through variants

```sh
kara-beautify toggle              # next variant
kara-beautify toggle --direction prev   # previous
```

This is what `mod+Shift+t` (the theme picker) lets you click through, but it also works straight from a keybind:

```conf
commands {
    theme-next  "kara-beautify toggle"
    theme-prev  "kara-beautify toggle --direction prev"
}
binds {
    "mod+F5" spawn "theme-prev"
    "mod+F6" spawn "theme-next"
}
```

`toggle` talks to the beautify daemon first (fast — no cold-load of the theme); falls back to a direct CLI apply when the daemon isn't running.

## Author a variant

In the theme's `theme.toml`:

```toml
[variants.my-variant]
wallpaper = "my-wall.jpg"

[variants.my-variant.palette]
primary = "#7eccd6"
accent_strategy = "balanced"
contrast = "high"
```

Or, reference a preset instead of inlining a palette:

```toml
[variants.nord]
preset = "nord"
```

## Variant-scoped decoration slots

Variants can also carry decoration blocks — parsed opaquely today, consumed by v2 renderers:

```toml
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
```

These let a theme ship per-variant cursors, textures, and sound events. Renderers that know about them today (cursor, for instance) consume them; the rest are stored for forward compatibility.

## Undo / Redo

```sh
kara-beautify undo
kara-beautify redo
```

Both require the beautify daemon to be running (the history ring-buffer is daemon-side state). Useful for "eh, that wasn't it" after toggling through a few variants.
