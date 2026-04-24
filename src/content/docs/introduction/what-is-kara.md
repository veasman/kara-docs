---
title: What is kara
description: The elevator pitch and the design stance.
---

**kara** is a Wayland desktop environment written in Rust. Compositor, status bar, theme engine, launcher, notifications, screenshots, screen lock, terminal — all first-party, all in one monorepo, all speaking the same internal IPC. No XWayland, no X11 glue, no borrowed components from other desktops.

The design stance, plainly:

- **Tiling-first**, with floating rules when you need them.
- **One source of truth** for theming — write a `theme.toml` once, kara pushes the palette to the compositor, the bar, the terminal, Neovim, tmux, GTK apps, Firefox/Floorp, and foot.
- **Config is a flat text file** with `$variables` and `{1-9}` range expansion. No DSL you need to learn, no TOML indirection for bindings, no JSON.
- **Every tool stands alone**. `kara-summon`, `kara-whisper`, `kara-glimpse`, `kara-veil`, and `kara-toe` are standalone Wayland clients — each is launchable from any compositor, not just `kara-gate`. They integrate more deeply with kara-gate (via IPC) but don't require it.
- **Arch/Artix primary.** Every other distro is untested — kara will likely work, but the runtime dep list is pinned to Arch repo + AUR package names.

## Why this exists

Nothing on the Wayland side matched the shape Charlton wanted: dwm-style tiling, first-party bar, live theme reload across every app at once, and a scratchpad overlay that actually belongs to the compositor. GNOME and KDE solve different problems. Sway, river, and Hyprland ship the compositor but leave everything else to a grab-bag of third-party daemons with inconsistent theming. kara is the opposite bet — one author, one style, one monorepo, one config format — trading breadth of ecosystem for coherence end-to-end.

## Screenshots

{/* TODO: drop hero screenshots into /public/screenshots/ and reference them here.
    Ideal set: 1) full desktop with bar + tiled foot + theme picker popover,
    2) scratchpad terminal overlay, 3) kara-whisper notification stack,
    4) kara-glimpse selection overlay, 5) kara-veil lock screen. */}

*Screenshots coming soon.*

## Components at a glance

| Name | Role |
|------|------|
| [kara-gate](/kara-docs/tools/kara-gate/) | Wayland compositor (smithay) |
| [kara-sight](/kara-docs/tools/kara-sight/) | Status bar (in-compositor) |
| [kara-beautify](/kara-docs/tools/kara-beautify/) | Appearance / theme daemon |
| [kara-summon](/kara-docs/tools/kara-summon/) | App launcher + theme picker |
| [kara-whisper](/kara-docs/tools/kara-whisper/) | Notification daemon (freedesktop D-Bus) |
| [kara-glimpse](/kara-docs/tools/kara-glimpse/) | Screenshot tool |
| [kara-veil](/kara-docs/tools/kara-veil/) | Screen lock |
| [kara-toe](/kara-docs/tools/kara-toe/) | Terminal (fork of foot) |
| kara-config | Config parser (shared lib) |
| kara-theme | Theme spec + renderers (shared lib) |
| kara-color, kara-ui, kara-ipc | Shared libraries |

## Where to go next

- Follow the [AUR install](/kara-docs/install/aur/) or the [source build](/kara-docs/install/from-source/).
- Learn the [default keybinds](/kara-docs/tour/keybinds/).
- Read the full [configuration reference](/kara-docs/configuration/overview/).
- Build your own [theme](/kara-docs/theming/tutorial/).
