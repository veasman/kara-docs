---
title: Concept
description: How kara thinks about themes.
---

A **kara theme** is a directory that contains:

```
<theme-dir>/
  theme.toml           # required — the theme spec
  wallpapers/          # optional — drop any image / video here
    <filename>.png
    <filename>.mp4
  borders/             # optional — SVG tiles for window borders
    <name>.svg
  bar/                 # optional — SVG overlays for the bar
    <name>.svg
```

Themes are loaded from two places, in order of preference:

1. **`~/.local/share/kara/themes/<name>/`** — user-authored themes. Writable, survives upgrades.
2. **`/usr/share/kara/themes/<name>/`** — system-installed themes from the `kara-desktop-git` package or `make install`.

User themes win over system themes of the same name — so you can fork a system theme into your user directory without touching `/usr`.

## The three shipped themes

| Theme | Variants | Aesthetic |
|-------|----------|-----------|
| `default` | `vague` (default), `gruvbox`, `nord` | Palette-neutral, preset-driven. Safe starting point. |
| `moonlight` | `calm` (default), `deep`, `frost` | Cool, nocturnal — pale blue / silver / midnight |
| `fantasy` | `blood` (default), `venom`, `wraith` | Gothic / high-contrast, structured decoration slots for v2 renderers |

All three ship with `kara-desktop-git` and live at `/usr/share/kara/themes/`.

## What a theme covers

`kara-beautify` translates a single `theme.toml` into **every consumer's native config format**:

- `kara-gate` — colors for borders, bar, workspace indicators
- `kara-toe` / foot — terminal palette (ANSI 16 + special colors, alpha)
- kitty — theme include file
- nvim — `kara.nvim` theme lookup
- tmux — status bar colors
- gtk — 3.x and 4.x settings.ini + gsettings
- Floorp / Firefox — `user.js` color-scheme prefs
- fzf, shell session env — palette-aware exports

One `kara-beautify apply <name>` writes every output and triggers reload signals where the target supports them.

## Opt-out per consumer

You can disable any renderer with `~/.config/kara/kara-beautify.toml`:

```toml
[consumers]
# Every flag defaults to true. Set to false to opt out.
# kitty    = true
foot     = false   # I manage foot.ini myself
nvim     = false   # I use a different nvim theme story
# gtk    = true
```

This is the primary tool for coordinating kara-beautify with an existing dotfiles repo — flip a consumer off and beautify stops writing and stops signaling for reload.

## How it propagates

`kara-beautify apply <name>` writes its output files under:

```
~/.local/state/kara/generated/
  kara-gate-theme.conf
  kitty-theme.conf
  nvim-theme.lua
  tmux-theme.conf
  fzf-theme.sh
  session-theme.sh
  foot-theme.ini              # preview/debug — foot.ini is patched in place
```

Your `~/.config/kara/kara-gate.conf` (and `kitty.conf`, `tmux.conf`, shell rc, …) `include`s / `source`s the corresponding file. Reload signals go out to each running target.

See [Renderers](/kara-docs/theming/renderers/) for the per-target reload story.

## Where to start

- [`theme.toml` reference](/kara-docs/theming/theme-toml/) — every field explained.
- [Color system](/kara-docs/theming/colors/) — semantic names and the 16 ANSI slots.
- [Tutorial: Build your own theme](/kara-docs/theming/tutorial/) — walk-through from zero.
