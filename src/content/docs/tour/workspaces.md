---
title: Workspaces & windows
description: How tiling, workspaces, and multi-monitor behavior work in kara.
---

## Tiling

kara uses a classic **master / stack** layout. The focused workspace has one master window on the left and a vertical stack of the rest on the right. Ratio is `default_mfact` (0.5 by default — half and half). Adjust it live with `mod+[` / `mod+]`.

`mod+Shift+Return` swaps the focused window into the master slot.

### Monocle

`mod+f` toggles **monocle** — one window fills the whole workarea, others are hidden until focused. Think "tabbed" without the tabs.

### Fullscreen

`mod+Shift+f` toggles true fullscreen. Fullscreen is **workspace-scoped**: it covers the bar on the monitor the fullscreen window lives on, but doesn't affect other monitors. Leaving the workspace stashes the fullscreen state; returning restores it.

### Float

`mod+t` toggles floating on the focused window. Floating windows can also be pinned in the config — see [Rules](/kara-docs/configuration/rules/).

## Workspaces

Nine numbered workspaces, `1`–`9`. Switch with `mod+<n>`, move the focused window with `mod+Shift+<n>`.

### Sync

By default, every monitor shares the same workspace number — swapping `mod+2` on one screen swaps `mod+2` on every screen. This is the `sync_workspaces true` behavior.

Toggle live with `mod+s`, or set `sync_workspaces false` in `general { }` for **per-output workspaces** (each monitor has its own 1-9).

## Multi-monitor

Monitors are detected automatically. Every connected output is lit up unless you `enabled false` it.

`mod+h` / `mod+l` cycle focus between monitors — spatially, left to right by the position you gave them in the `monitors { }` block. `mod+Shift+h` / `mod+Shift+l` send the focused window across.

See [Configuration → Monitors](/kara-docs/configuration/monitors/) for placement, rotation, and the laptop + dock fallback rule.

## Borders

Windows show a thin border. Focused window = `$accent` from the theme; unfocused = `$border`. Width is `border_px` in `general { }`. Themes can also plug in an **SVG tile** that tiles across the border rect — `fantasy` does this with a gothic stone pattern.

## Gaps

`gap_px` in `general { }` sets the pixel gap between tiled windows. 0 gives you dwm-style seamless tiling; 8 (the default) gives a bit of breathing room.
