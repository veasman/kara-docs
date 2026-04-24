---
title: Status & compatibility
description: What's shipped, what's stable, what to expect.
---

kara is **pre-1.0**. It is the daily driver for its one developer on a multi-monitor Artix Linux workstation; that is the environment it has been most tested against. Everything else is best-effort.

## Milestone status

| Milestone | Status |
|-----------|--------|
| M1 — Skeleton (smithay, winit dev backend) | done |
| M2 — Tiling (master/stack, monocle, keybinds) | done |
| M3 — Config parser (custom block format, 19 tests) | done |
| M4 — Status bar (in-compositor) | done |
| M5 — Single-monitor daily driver | done |
| M6 — Multi-monitor (per-output workspaces, monitor actions) | done |
| M7 — Production backend (udev/DRM, libinput, libseat, xdg-decoration) | done |
| M8 — First-party tools (launcher, notifications, screenshots, lock, terminal) | in progress |

## Platform support

- **Arch / Artix Linux** — primary development and test platform. The [AUR package `kara-desktop-git`](/kara-docs/install/aur/) pins exact runtime deps against Arch repo + AUR.
- **Other Arch derivatives** (Manjaro, EndeavourOS) — should work with the same AUR package, untested.
- **Other distros** — kara will likely build and run (it's pure Rust + a little C for the terminal fork), but you will need to figure out the equivalent of every runtime dep in the PKGBUILD for yourself. Not officially supported.
- **BSD, macOS, Windows** — no.

## Hardware tested

- Intel iGPU + AMD GPU combinations
- Multi-monitor setups up to 3 outputs, including rotation (`rotate left|right|flipped`)
- DisplayLink / evdi dongles — works. See the [FAQ](/kara-docs/faq/) if you hit the DisplayLink OpenRC restart quirk.
- Laptop + dock profiles — kara has a first-class `when monitor "NAME"` gate in autostart so one config covers both states.
- Trackpads and Bluetooth mice via libinput — per-device overrides in the `input { }` block.

## What does **not** work (yet)

- **No XWayland.** Apps that require X11 (a shrinking pool) will not run under kara. Pragmatic workaround: keep one X session around for the occasional X11-only tool.
- **No HiDRoid fractional scaling polish.** Fractional scaling surfaces at the protocol level; visual polish on mixed-DPI setups may reveal gaps.
- **Blur** is configured but not yet rendered — GL shaders for per-surface blur are queued for a near-term milestone.
- **IME / input methods** (fcitx5, ibus) — untested. The protocol plumbing is there via smithay; no focused test.

## Where "stable" stops

Config format and IPC message names are not stable yet. Breaking changes land on `main` with a commit-level changelog; nothing ships in a versioned crate. Until 1.0, assume things will move. Theme `theme.toml` is the most stable surface — new renderer slots are added additively, never removed.
