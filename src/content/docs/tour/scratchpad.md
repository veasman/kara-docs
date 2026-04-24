---
title: Scratchpad
description: A floating overlay workspace you toggle on demand.
---

The **scratchpad** is a named overlay: a floating window (or stack of windows) that lives outside the normal tiled workspaces and appears over whatever you're doing when you press its keybind.

## Default: `mod+'`

Out of the box, one scratchpad is configured, named `main`. Pressing `mod+apostrophe` toggles it. First time you toggle it, if the scratchpad is empty, kara runs its `autostart` command — by default, spawning a terminal (`$terminal`). The terminal appears centered over your workarea with a dim backdrop. Press `mod+'` again to hide it; press again to bring it back with the same terminal still open.

## How it looks

- **Centered** on the focused monitor, inset by `gap_px` on all sides.
- **Dimmed backdrop** — the rest of the desktop darkens to `dim_alpha` (0–255, default 120).
- **Blur** is a planned option once the GL shader path ships.
- Only one scratchpad is visible at a time — toggling a second one hides the first.

## The config

```conf
scratchpad "main" {
    gap_px 30
    dim_alpha 120
    blur false
    autostart "$terminal"
}
```

| Key | Meaning |
|-----|---------|
| `gap_px` | Inset from workarea edge on all four sides |
| `dim_alpha` | Backdrop dim opacity, 0 (none) to 255 (opaque black) |
| `blur` | Blur the backdrop (not yet rendered) |
| `autostart` | Command to spawn on first toggle if the scratchpad is empty |
| `capture app_id "X"` | Auto-capture windows with this app_id into this scratchpad on map |

## More than one

You can define any number of named scratchpads, each on its own keybind. The example config ships a commented-out `mixer` and `music`:

```conf
scratchpad "mixer" {
    gap_px 200
    dim_alpha 128
    autostart "pavucontrol"
    capture app_id "pavucontrol"
}

scratchpad "music" {
    gap_px 160
    dim_alpha 96
    autostart "spotify"
    capture app_id "spotify"
}

binds {
    "mod+m" scratchpad "mixer"
    "mod+n" scratchpad "music"
}
```

`capture app_id "X"` is the routing rule: any window that appears with that app_id is swallowed into the named scratchpad instead of tiling normally. So launching pavucontrol from anywhere — dmenu, keybind, another script — automatically ends up in the mixer scratchpad.
