---
title: Bar
description: Size, position, pills, and every module.
---

kara's status bar is rendered inside the compositor (`kara-sight` is a library, not a separate process) so it can composite at frame rate.

## The block

```conf
bar {
    enabled true
    position top                    # top | bottom
    height 28

    background true
    background_alpha 220             # 0-255
    rounded 0
    border_px 0
    blur false

    pill false                       # all modules in/out of pill mode together
    module_alpha 255
    module_rounded 8
    module_border_px 0
    module_blur false

    icons true
    colors true
    minimal false

    edge_padding_x 14
    edge_padding_y 2
    module_gap 18
    module_padding_x 12
    module_padding_y 6

    modules {
        left monitor group:nav
        left workspaces group:nav

        center title

        right cpu group:system
        right memory group:system
        right network group:system
        right volume med
        right clock "%a %d %b %H:%M"
    }
}
```

## Bar vs modules — the split

The bar and its modules are two separate concerns. Each has its own set of appearance knobs:

- **Bar surface**: `background`, `background_alpha`, `rounded`, `border_px`, `border_color`, `blur`.
- **Modules** (shared by all when `pill = true`): `module_alpha`, `module_rounded`, `module_border_px`, `module_blur`.
- The `pill` toggle is global — all modules render pill-style together or not at all. Per-module shape / color isn't a thing; if you want differences, use module **groups** (see below).

## Layout

Outside-in:

1. Bar surface (full width × `height`, rounded/bordered/transparent).
2. `edge_padding_x` / `edge_padding_y` inset to first/last module.
3. Modules separated by `module_gap`.
4. Each module has `module_padding_x` / `module_padding_y` inside the pill.

## Module reference

Each module line is `<section> <module-name> [positional-args]`. Sections: `left`, `center`, `right`.

| Module | Positional args | Notes |
|--------|-----------------|-------|
| `workspaces` | — | 9-workspace indicator row |
| `monitor` | — | Current monitor + sync indicator |
| `title` | — | Focused window title (truncated ~60 chars) |
| `status` | — | Arbitrary text via IPC (future) |
| `clock` | `[strftime]` | Default `"%a %b %d • %H:%M"`. Example: `right clock "%H:%M"` |
| `volume` | `[size]` | `small \| med \| large \| none` — size of the inline bar graph next to the percentage. `none` hides the graph. Default `med` |
| `network` (alias `wifi`) | — | SSID + signal %, `eth`, or `offline` |
| `battery` | — | Percentage + charge state |
| `brightness` | — | From `/sys/class/backlight` |
| `media` | — | Via `playerctl` — title + play/pause/stop state |
| `memory` (alias `ram`) | — | RAM use % |
| `cpu` | — | CPU use % |
| `claude` (alias `cc`) | — | Claude Code 5-hour session usage via `claude-usage` helper. Turns accent at ≥80% |
| `weather` | — | Runs `KARA_WEATHER_CMD` |
| `custom <command>` | shell command | Runs arbitrary shell, displays stdout |
| `script:<name>` | — | Runs `KARA_<NAME>_CMD` env var. E.g. `right script:weather` runs `$KARA_WEATHER_CMD` |

## Groups

Adjacent modules that share a `group:<name>` id collapse into one continuous pill:

```conf
modules {
    # left-side nav pill: monitor + workspaces
    left monitor group:nav
    left workspaces group:nav

    center title

    # right-side system pill: cpu + memory + network
    right cpu group:system
    right memory group:system
    right network group:system

    # standalone pills
    right volume med
    right clock "%H:%M"
}
```

Rules:

- Only **adjacent** modules in the **same section** merge.
- `left group:nav` and `right group:nav` stay separate, even with the same group id.
- Modules without `group:` are each their own pill.

## Themes can override modules

[`theme.toml`](/kara-docs/theming/theme-toml/) may ship a `[bar]` block with a `modules = [...]` array. When present, it replaces the user's `modules { }` at parse time — this is how the `fantasy` theme swaps to hexagonal workspace medallions. Themes without `modules` leave the user's layout untouched.

## Fonts and icon size

The bar inherits `general.font` / `general.font_size` by default. Themes can override `font_family`, `font_size`, and `icon_size` via `[bar]` in `theme.toml`. `icon_size` is a separate knob because some nerd fonts render PUA icon glyphs noticeably smaller than text.
