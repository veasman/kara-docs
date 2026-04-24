---
title: Scratchpads
description: Declaring named scratchpad overlays and binding them to keys.
---

See [Quick tour → Scratchpad](/kara-docs/tour/scratchpad/) for the conceptual overview. This page is the config reference.

## One scratchpad

```conf
scratchpad "main" {
    gap_px 30
    dim_alpha 120
    blur false
    autostart "$terminal"
}
```

| Key | Default | Meaning |
|-----|---------|---------|
| `gap_px` | 30 | Inset from the workarea edge on all four sides |
| `dim_alpha` | 120 | Backdrop dim opacity, 0 (none) to 255 (opaque black) |
| `blur` | false | Blur the backdrop (not yet rendered) |
| `autostart "cmd"` | — | Command to spawn on first toggle if the scratchpad is empty |
| `capture app_id "X"` | — | Auto-capture windows with this app_id into this scratchpad instead of tiling |

## Multiple named scratchpads

Each `scratchpad "name" { }` block is independent. Toggle each one with its own keybind:

```conf
scratchpad "main" {
    gap_px 30
    autostart "$terminal"
}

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
    "mod+apostrophe" scratchpad "main"
    "mod+m"          scratchpad "mixer"
    "mod+n"          scratchpad "music"
}
```

Only one scratchpad is visible at a time — toggling any scratchpad while another one is shown hides the other first.

## Capture routing

`capture app_id "X"` tells kara "any window that maps with `app_id = X` goes into this scratchpad instead of tiling." Launch pavucontrol from anywhere — the app menu, a keybind, a script — and it ends up in the `mixer` scratchpad automatically.

This is different from the [`rules` block](/kara-docs/configuration/rules/) `float app_id` — a floated window still participates in the current workspace. A captured window lives in the scratchpad namespace and only appears when the scratchpad is toggled.
