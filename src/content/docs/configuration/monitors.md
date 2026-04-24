---
title: Monitors
description: Resolution, position, rotation, scale, primary — and the undock fallback.
---

Every connected output is lit up by default. The `monitors { }` block is for **overrides**, not a gate.

## Connector names

Monitor names must match the connector name kara sees. kara uses the Wayland/DRM canonical form: `<iface>-<id>`.

| Example | Connector |
|---------|-----------|
| `DP-1`, `DP-2` | DisplayPort |
| `HDMI-A-1` | HDMI |
| `eDP-1` | Embedded laptop display |
| `DVI-I-1`, `DVI-I-2` | DVI. **Note:** X11/xrandr may show these as `DVI-I-1-1` because of reverse-PRIME provider numbering. kara uses the bare kernel name. |

`wayland-info` or `kara-gate`'s startup log will list the exact names your system exposes.

## Terse one-liner form

Best for simple setups:

```conf
monitors {
    "DP-2"     resolution 2560x1440 refresh 144 position 0,0 primary
    "HDMI-A-1" resolution 1920x1080 position 2560,0
}
```

## Full-block form

When you have more per-monitor settings:

```conf
monitors {
    "DVI-I-1" {
        resolution 1920x1080
        position 0,0
        rotate right             # normal | left | right | flipped
    }
    "DP-2" {
        resolution 1920x1080
        refresh 60
        position 1080,0
        primary                   # receives initial focus at startup
    }
    "DVI-I-2" {
        resolution 1920x1080
        position 3000,0
    }
    "eDP-1" {
        enabled false             # disable the laptop lid while docked
    }
}
```

## Fields

| Field | Values | Notes |
|-------|--------|-------|
| `resolution WxH` | e.g. `1920x1080` | kara picks the closest mode the EDID advertises |
| `refresh N` | e.g. `60`, `144` | Hz |
| `position X,Y` | e.g. `0,0`, `1920,0` | Logical pixels. Ordering for keybinds uses the smallest `x` as monitor 1 |
| `rotate DIR` | `normal`, `left`, `right`, `flipped` | — |
| `scale N` | e.g. `1`, `1.5`, `2` | Fractional supported, polish varies |
| `primary` | bare token | This monitor gets initial focus |
| `enabled false` | bare token | Explicitly disable a connected output |

## Ordering for keybinds + autostart

`focus_monitor_next`/`prev`, `send_monitor_next`/`prev`, and `monitor N` routing in [autostart](/kara-docs/configuration/autostart/) / [rules](/kara-docs/configuration/rules/) all use the monitors' **spatial left-to-right order** — whichever monitor has the smallest `position x` is "monitor 1," and so on. Reshuffling the lines in the `monitors` block doesn't change keybind behavior; only changing `position` does.

## Undock fallback

If every connected output would be disabled by your config — e.g. you have `monitor "eDP-1" { enabled false }` for when the dock is plugged in, and right now only eDP-1 is connected because the dock is unplugged — kara **notices before enumeration** and ignores every `enabled false` for that session. A WARN log line surfaces the fallback.

This lets the same config cover both the docked and laptop-alone profiles with no editing required.

## Monitor blocks are additive

Monitor entries whose connector isn't plugged in right now are silently ignored. You can leave your full work-laptop config in place and unplug the dock without comment-toggling anything.
