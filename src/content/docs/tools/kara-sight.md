---
title: kara-sight
description: The status bar, rendered inside the compositor.
---

`kara-sight` is the bar — a **library**, not a process. It's compiled into `kara-gate` and rendered every frame alongside the tiled windows. This matters because the bar blurs, fades, and re-themes at compositor-frame rate; a separate process over IPC couldn't keep up.

For the full module / appearance reference, see [Configuration → Bar](/kara-docs/configuration/bar/).

## Architecture

```
kara-gate (binary)
  ↳ kara-sight (lib) — paints the bar into a texture every frame
    ↳ kara-config (lib) — parses bar { } block
    ↳ kara-ui (lib) — glyph shaping via cosmic-text, rasterization via tiny-skia
```

## Module internals

Each module is a small Rust type that knows how to:

1. Fetch its data (reading `/sys/class/power_supply` for battery, shelling out to `wpctl` for volume, etc.).
2. Emit a span of glyphs with optional icon prefix.
3. Expose a "needs repaint" flag so only modules whose state changed cause a redraw.

Modules with external command dependencies:

| Module | Dependency | Failure mode |
|--------|-----------|--------------|
| `volume` | `wpctl` (wireplumber) | Module stays blank |
| `media` | `playerctl` | Module stays blank |
| `brightness` | `/sys/class/backlight/*` | Module stays blank |
| `weather` | `KARA_WEATHER_CMD` env var | Module stays blank |
| `claude` / `cc` | `claude-usage` binary on `$PATH` | Module stays blank |
| `script:<name>` | `KARA_<NAME>_CMD` env var | Module stays blank |
| `custom <cmd>` | the command | Module stays blank |

All of them tick on an internal cadence (1–5 s depending on module) and cache the result between ticks — the bar isn't shelling out 60 times per second.

## Pills and groups

A group is a named band of adjacent modules in the same section — they collapse into one pill, sharing the pill background. See [Bar → Groups](/kara-docs/configuration/bar/#groups).

## Themes can swap layout

A `theme.toml`'s `[bar]` block with a `modules = [...]` array replaces the user's layout at parse time. This is how `fantasy` swaps to hexagonal workspace medallions in the bar center without you editing `kara-gate.conf`.

## Source

<https://github.com/veasman/kara/tree/master/crates/kara-sight>
