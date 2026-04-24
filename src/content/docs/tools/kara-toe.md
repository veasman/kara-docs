---
title: kara-toe
description: The terminal — a fork of foot with extended live-reload coverage.
---

`kara-toe` is kara's terminal emulator. It is a vendored fork of [**foot**](https://codeberg.org/dnkl/foot), Daniel Eklöf's fast, minimal Wayland terminal.

## Why fork

Charlton daily-drove foot for a long time and wanted to keep it basically exactly as-is. The problem: foot's `SIGUSR1` reload has gaps — font size, padding, and a handful of other fields don't re-read on live reload, which forced terminal restarts on every `kara-beautify apply`.

Closing those gaps is a focused patch against foot's `config.c` / `render.c` / `wayland.c`. A from-scratch rewrite in Rust would cost months for functionality foot already nails. So: vendor foot, carry a small patch set, stay close to upstream.

## What's different from upstream foot

See `crates/kara-toe/KARA_PATCHES.md` in the repo for the running list. The big categories:

- **Binary rename**: `foot` → `kara-toe`, `footclient` → `kara-toe-client`.
- **Config file rename**: `foot.ini` → `kara-toe.ini`.
- **Meson project name** bump.
- **Expanded SIGUSR1 reload coverage** — additional config fields are re-read on signal, so more of what kara-beautify writes takes effect without a terminal restart.

The config file format, command-line flags, escape-sequence handling, and keybindings are **all identical to upstream foot** — the patches are surgical.

## Upstream sync

The fork tracks a specific upstream commit:

```
6183d1b767480b0a96db967e0e1e268317966ce6
keymap: no reason keypad keys shouldn't map shift
(2026-04-17 13:34:17 +0200)
```

Upstream bugfixes are cherry-picked or manually applied into the vendored tree and `FORK_INFO.md` is updated. Not a git submodule deliberately — keeps kara self-contained and `make install` ships everything as one tree.

## Client / server

Just like foot:

- `kara-toe --server` runs the terminal server in the background (low-memory, fast new-window spawn).
- `kara-toe-client` spawns a new window attached to the running server.

The shipped autostart runs the server:

```conf
autostart {
    run "kara-toe --server"
}

commands {
    terminal "kara-toe-client"
}
```

## Live-reload caveat

Even with the patched reload coverage, **kara-toe's `--server` keeps its palette until restarted**. SIGUSR1 / SIGUSR2 in upstream foot only toggle between `[colors]` and `[colors2]` that were cached at server startup — the file is not re-read on signal. The kara-toe patches extend the *set of fields re-read* on `apply`, but the initial palette swap on theme change still needs a server restart to land.

Practical workflow:

```sh
pkill kara-toe && kara-toe --server &
```

A `[consumers.foot.reload_strategy] = "restart"` opt-in is planned in `kara-beautify.toml` once session persistence lands so a restart can auto-reattach tmux sessions.

## Default terminal

On install, kara symlinks `x-terminal-emulator` → `kara-toe` so the Debian-standard "the terminal" indirection points here; also used by `xdg-terminal-exec` wrappers.

## Config

Your config goes at `~/.config/kara-toe/kara-toe.ini` (or the migration-friendly `~/.config/foot/foot.ini` — kara-toe reads that too). Format is identical to foot — [foot's documentation](https://codeberg.org/dnkl/foot/src/branch/master/doc/foot.ini.5.scd) applies verbatim.

## Source

<https://github.com/veasman/kara/tree/master/crates/kara-toe>
Upstream: <https://codeberg.org/dnkl/foot>
