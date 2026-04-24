---
title: kara-summon
description: The app launcher. Also the theme picker.
---

`kara-summon` is a standalone Wayland client that opens a small, centered picker. It has two modes.

## Modes

### Launcher (default)

```sh
kara-summon
# or:
kara-summon --mode launcher
```

Browses `.desktop` files from the usual XDG paths and filters as you type. Enter launches. Arrow keys navigate. Vim keys also work — `Ctrl+n`/`Ctrl+j` next, `Ctrl+p`/`Ctrl+k` prev.

### Theme picker

```sh
kara-summon --mode themes
```

Lists every theme found, with variant + wallpaper thumbnails. Selection applies via the beautify IPC socket (hot-path — no cold-load).

## Keybinds inside the picker

| Key | Action |
|-----|--------|
| Type | Filter |
| `Enter` | Launch (launcher) / apply theme (themes) |
| `Ctrl+n`, `Ctrl+j`, `Down` | Next |
| `Ctrl+p`, `Ctrl+k`, `Up` | Previous |
| `Esc` | Close |
| Click outside | Close |

## How it launches by default

The shipped config binds:

```conf
binds {
    "mod+d" exec "kara-summon"
    "mod+Shift+t" exec "kara-summon --mode themes"
}
```

## Surface

A 600×420 centered wlr-layer-shell surface. Keyboard-exclusive while open. Dismisses on Esc or click-outside.

## Item sources

- **Launcher mode**: `$XDG_DATA_DIRS`'s `applications/` directories, plus `~/.local/share/applications`. Standard `.desktop` parsing — `NoDisplay=true` entries are skipped, `TryExec=` is checked.
- **Themes mode**: the same directories `kara-beautify list` looks at — `~/.local/share/kara/themes/` and `/usr/share/kara/themes/`.

## Source

<https://github.com/veasman/kara/tree/master/crates/kara-summon>
