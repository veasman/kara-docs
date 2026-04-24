---
title: Repo structure
description: The crate map and where things live.
---

kara is a single monorepo at [github.com/veasman/kara](https://github.com/veasman/kara). One Cargo workspace, one meson project.

```
kara/
  Cargo.toml            # workspace manifest
  Makefile              # the entry point for build + install
  PKGBUILD              # AUR package source (kara-desktop-git)
  LICENSE               # MIT
  example/
    kara-gate.conf      # the commented example config — canonical reference
    kara-beautify.toml  # consumer opt-out example
  themes/
    default/            # built-in: vague / gruvbox / nord
    moonlight/          # built-in: calm / deep / frost
    fantasy/            # built-in: blood / venom / wraith
  session/
    kara                # session launcher script (dbus-run-session + kara-gate)
    kara.desktop        # wayland-session file
    kara-portals.conf   # xdg-desktop-portal routing
  crates/
    kara-gate/          # compositor binary
    kara-sight/         # status bar (library, in compositor)
    kara-beautify/      # appearance daemon binary
    kara-summon/        # launcher / theme picker binary
    kara-whisper/       # notifications binary
    kara-glimpse/       # screenshots binary
    kara-veil/          # screen lock binary
    kara-toe/           # terminal (meson/ninja, vendored foot fork)
    kara-config/        # config parser library
    kara-theme/         # theme spec + renderers library
    kara-ui/            # shared rendering library
    kara-color/         # color math library
    kara-ipc/           # IPC protocol library
```

## Crate dependency graph

```
kara-color      (standalone)
kara-config     (standalone)
kara-ipc        -> serde, serde_json
kara-theme      -> kara-color
kara-ui         -> tiny-skia, cosmic-text
kara-sight      -> kara-config
kara-gate       -> kara-config, kara-sight, smithay
kara-beautify   -> kara-color, kara-theme, kara-ipc
kara-summon     -> kara-ipc, kara-ui
kara-whisper    -> kara-ipc, kara-ui
kara-glimpse    -> kara-ipc
kara-veil       -> kara-ui, (dlopen libpam)
```

## Key modules in `kara-gate`

| Module | Role |
|--------|------|
| `main.rs` | Entry point, event loop, winit / udev backend, render loop |
| `state.rs` | `Gate` struct, smithay handler impls, `apply_layout()`, `apply_focus()` |
| `input.rs` | Input event dispatch, keybind matching |
| `workspace.rs` | `Workspace` struct, focus tracking, sync |
| `layout.rs` | Tile and monocle layouts |
| `actions.rs` | `Action` enum, `dispatch_action()` |

## The example config is canonical

The commented `example/kara-gate.conf` is where new config fields are documented first. The docs on this site pull from it; if the doc and the example disagree, the example is right. Source:

<https://github.com/veasman/kara/blob/master/example/kara-gate.conf>
