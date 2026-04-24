---
title: The config file
description: Format, location, and how reload works.
---

kara's configuration lives at:

```
~/.config/kara/kara-gate.conf
```

It's a custom block-based format — no TOML, no JSON, no YAML — built around three primitives:

- **Blocks**: `name { ... }`
- **`$variables`**: `$terminal = kitty`
- **`include` directives**: pull in other files

The format is authored in the `kara-config` crate, with 19 tests pinning semantics. Its one goal is to keep the config file the same kind of artifact as an i3 or sway or dwm config — one flat text file you read top-to-bottom and understand.

## The smallest possible config

```conf
$terminal = kara-toe-client

general {
    border_px 2
    gap_px 8
}

binds {
    "mod+Return" spawn "terminal"
    "mod+q" kill_client
}

commands {
    terminal "$terminal"
}
```

## Comments

`#` to end of line.

```conf
# Global font
general {
    font "FiraCode Nerd Font"   # inline too
}
```

## Variables

`$name = value`, then `$name` anywhere below. See [Variables](/kara-docs/configuration/variables/).

## Includes

```conf
include "~/.config/kara/bindings.conf"
include "~/.local/state/kara/generated/kara-gate-theme.conf"
```

- Paths are resolved relative to the including file, or absolute, or with `~` for `$HOME`.
- Max include depth: 16.
- Missing files produce a warning and are skipped — so `kara-beautify apply <theme>` can lay its output file in place at any time and your config won't break in between.

## Block reference

Every top-level block the parser understands:

| Block | Purpose |
|-------|---------|
| [`general`](/kara-docs/configuration/overview/) | Borders, gaps, default master ratio, fonts, cursor |
| `theme` | Inline palette (`bg`, `accent`, `text`, …) — overridden by `kara-beautify` when enabled |
| [`environment`](/kara-docs/configuration/environment/) | `env KEY "value"` exported before clients start |
| `input` | libinput per-device settings |
| [`monitors`](/kara-docs/configuration/monitors/) | Resolution / position / rotation / scale overrides |
| `animations` | `preset swoosh` / `duration N` |
| [`bar`](/kara-docs/configuration/bar/) | Status bar — size, pills, modules |
| [`scratchpad "name"`](/kara-docs/configuration/scratchpads/) | One or more named scratchpad overlays |
| [`rules`](/kara-docs/configuration/rules/) | Float / workspace / monitor routing by app_id |
| [`autostart`](/kara-docs/configuration/autostart/) | One-shot commands at startup, optionally gated by monitor |
| [`commands`](/kara-docs/configuration/commands/) | Named commands referenced by `spawn "name"` |
| [`binds`](/kara-docs/configuration/keybinds/) | Keybinds — range expansion, actions, exec / spawn |

## Reload

`mod+Shift+r` or:

```sh
pkill -USR1 kara-gate
```

Both trigger a **hot reload**: the compositor re-parses the config and applies every change in place. No restart, no lost windows.

A handful of settings only take effect on next launch (or on the next cursor change, next window map, etc.) — those are noted in the individual reference pages.

## The example config

The heavily-commented example ships at `/usr/share/kara/kara-gate.conf.example` (installed from source) or is copied into your home directory on first install. It's the canonical reference — every page in this section follows the same structure. Source of truth:

<https://github.com/veasman/kara/blob/master/example/kara-gate.conf>
