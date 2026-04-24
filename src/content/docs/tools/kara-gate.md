---
title: kara-gate
description: The Wayland compositor.
---

`kara-gate` is the compositor. It owns the Wayland server, input routing, tiling, workspaces, the status bar (via `kara-sight`), scratchpads, multi-monitor, session lifecycle, and IPC.

Built on [smithay](https://github.com/Smithay/smithay) 0.7.

## Invocation

Normally you don't invoke it directly — you start a kara session. Under the hood, `/usr/bin/kara` does roughly:

```sh
dbus-run-session -- kara-gate
```

so a user session D-Bus is always present, even on OpenRC / runit / Dinit systems.

You can run it directly in development with the winit backend:

```sh
cargo run -p kara-gate         # winit dev backend — nests in another compositor
make run                       # same thing
```

## Backends

| Backend | When |
|---------|------|
| **udev/DRM + libinput + libseat** | Production. What `kara` launches you into from a TTY or display manager. |
| **winit** | Development. Renders inside another compositor's window. |

The backend is picked at startup based on whether `$WAYLAND_DISPLAY` / `$DISPLAY` already exist.

## Signals

| Signal | Effect |
|--------|--------|
| `SIGUSR1` | Reload config — same as `mod+Shift+r` |
| `SIGTERM` | Clean shutdown |

```sh
pkill -USR1 kara-gate
```

## Most configuration lives in `kara-gate.conf`

This page is the short version. For the full picture:

- [The config file](/kara-docs/configuration/overview/) — format, includes, reload
- [Keybinds](/kara-docs/configuration/keybinds/) — modifier syntax, actions, range expansion
- [Autostart](/kara-docs/configuration/autostart/) — one-shot commands, monitor-gated profiles
- [Rules](/kara-docs/configuration/rules/) — float / workspace / monitor routing
- [Bar](/kara-docs/configuration/bar/) — modules, groups, pills
- [Monitors](/kara-docs/configuration/monitors/) — resolution, position, rotation, undock fallback
- [Scratchpads](/kara-docs/configuration/scratchpads/) — overlays
- [Environment](/kara-docs/configuration/environment/) — exported env vars

## Default keybinds that launch kara-gate actions

See the [quick tour](/kara-docs/tour/keybinds/) for the full table. The compositor-internal ones:

| Keybind | Action |
|---------|--------|
| `mod+Shift+r` | reload config |
| `mod+Shift+q` | quit kara-gate (logs out) |
| `mod+slash` | show keybind overlay |
| `mod+Shift+x` | invoke `kara-veil` |
| `mod+j` / `mod+k` | cycle tiled focus |
| `mod+h` / `mod+l` | focus prev / next monitor |
| `mod+Shift+h` / `mod+Shift+l` | send to prev / next monitor |
| `mod+{1-9}` | view workspace |
| `mod+Shift+{1-9}` | send to workspace |
| `mod+f` | monocle |
| `mod+Shift+f` | fullscreen |
| `mod+t` | toggle float |
| `mod+s` | toggle workspace sync |
| `mod+q` | kill focused client |

## IPC

kara-gate hosts the session's Unix-socket IPC at `$XDG_RUNTIME_DIR/kara.sock`. Length-prefixed JSON messages. First-party tools connect to it per-request (`IpcClient` is stateless — reconnect each call). The wire format is in the `kara-ipc` crate.

Currently used messages include: get output info, get window geometries, screenshot (full/region/window), set bar status text.

## Source

<https://github.com/veasman/kara/tree/master/crates/kara-gate>
