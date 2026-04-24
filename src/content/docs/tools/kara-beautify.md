---
title: kara-beautify
description: The appearance daemon — palette, wallpaper, cursor, fonts, decorations.
---

`kara-beautify` is the appearance manager. One theme → every consumer. It has a CLI frontend for scripting, and an optional long-lived daemon on `$XDG_RUNTIME_DIR/kara-beautify.sock` for hot-path operations.

## Subcommands

| Subcommand | What it does |
|------------|--------------|
| `apply <theme>` | Apply a theme — write every renderer's output and send reload signals |
| `preview <theme>` | Same as apply, but remembered as "preview" so `revert` can undo it |
| `revert` | Cancel a preview and restore the previously applied theme |
| `list` | List every theme found in the system + user theme dirs |
| `list-variants <theme>` | List variants for a theme |
| `resolve <theme>` | Print the fully-resolved palette (every semantic + ANSI slot) |
| `validate [theme]` | Static check — flag missing fields / bad refs. No args = validate every theme |
| `debug [theme]` | Human-readable debug print. Pair with `--json` for machine-readable |
| `render <theme> <target>` | Print one renderer's output to stdout (for inspection) |
| `status` | Print the current theme + variant + wallpaper |
| `doctor` | End-to-end health check — every consumer's reachable? |
| `derive-image <path>` | Extract a palette from an image and write a new theme |
| `wallpaper <theme> <subcmd>` | Per-theme wallpaper CRUD — `list`, `set`, `current`, `random`, `next`, `prev` |
| `toggle [--direction]` | Cycle to next/prev variant of the current theme |
| `undo` / `redo` | Move through the daemon's history ring-buffer |
| `daemon` | Start the long-lived daemon |

## Common flags

Most of the theme-ish subcommands share a handful:

- `--variant <name>` — pick a variant other than `meta.default_variant`
- `--no-reload` — write the files but skip reload signals (useful with `--dry-run` or test runs)
- `--dry-run` — print what would be written, don't touch disk
- `--json` — machine-readable output for `resolve`, `debug`, `wallpaper list`, `wallpaper current`, `derive-image`
- `--repo-root <path>` — look up themes relative to this path (mostly for cargo-run dev workflows)

## Everyday invocations

```sh
# Apply a theme
kara-beautify apply moonlight
kara-beautify apply moonlight --variant frost

# Try it on for size, back out if you don't like it
kara-beautify preview fantasy --variant venom
kara-beautify revert

# Cycle through variants
kara-beautify toggle
kara-beautify toggle --direction prev

# Undo the last apply (requires daemon running)
kara-beautify undo

# What am I running right now?
kara-beautify status

# Is everything wired up?
kara-beautify doctor
```

## Wallpaper subcommands

```sh
kara-beautify wallpaper moonlight list
kara-beautify wallpaper moonlight current
kara-beautify wallpaper moonlight set calm.mp4
kara-beautify wallpaper moonlight random
kara-beautify wallpaper moonlight next
kara-beautify wallpaper moonlight prev
```

See [Theming → Custom wallpapers](/kara-docs/theming/wallpapers/) for the drop-files-in-directory story.

## Render one target

```sh
kara-beautify render moonlight foot
kara-beautify render moonlight kitty
kara-beautify render moonlight kara-gate
```

Valid targets: `gtk`, `kitty`, `foot`, `nvim`, `tmux`, `kara-gate`, `fzf`, `session`, `floorp`. Output goes to stdout — useful for debugging a specific consumer's generated file.

## Derive a palette from an image

```sh
kara-beautify derive-image ~/Pictures/seascape.jpg --name seascape --mode dark
```

Writes `~/.local/share/kara/themes/seascape/theme.toml` with a palette extracted from the image. `--mode` is optional: `dark` | `light` | `auto`.

## The daemon

```sh
kara-beautify daemon
```

The daemon is **additive** — every CLI subcommand works without it. It does two things:

1. **Hot-path speedup** for `toggle`, `undo`, `redo`, and the theme picker's navigation. Cold-loading a theme + walking every consumer takes a noticeable moment; the daemon caches parsed `ThemeSpec`s.
2. **History state**. `undo` / `redo` require the daemon because the history ring-buffer is in-memory.

The default autostart block runs `kara-beautify daemon` on session start, so it's always up under a normal kara session.

## Config file (optional)

`~/.config/kara/kara-beautify.toml`. If absent, every consumer is on. See [the example](https://github.com/veasman/kara/blob/master/example/kara-beautify.toml) — the only thing this file does today is flip individual consumers off.

## Default keybinds

| Keybind | Action |
|---------|--------|
| `mod+Shift+t` | Open the theme picker (`kara-summon --mode themes`) |

## Source

<https://github.com/veasman/kara/tree/master/crates/kara-beautify>
