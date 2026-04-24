---
title: Install from source
description: Clone, build, install. No surprises.
---

kara is a Cargo workspace plus a meson project (for `kara-toe`, the terminal fork). The top-level `Makefile` glues them together so you only need to know one entry point.

## Prerequisites

You need these before building. On Arch / Artix:

```sh
doas pacman -S --needed \
    rustup pkgconf base-devel git \
    libxkbcommon wayland mesa libinput seatd \
    fontconfig meson ninja pixman fcft \
    wayland-protocols scdoc tllist utf8proc
```

Then set up a Rust toolchain if you don't have one:

```sh
rustup default stable
```

The `meson`/`ninja`/`scdoc`/`fcft`/`pixman`/`tllist`/`utf8proc` chunk is for `kara-toe`. If you don't plan to build the terminal, you can skip those (but the rest of the desktop will try to spawn `kara-toe-client` by default — you'll want to edit `$terminal` in `kara-gate.conf` to point at something else).

`make deps-check` will tell you if any core build deps are missing.

## Build

```sh
git clone https://github.com/veasman/kara.git
cd kara
make
```

`make` is the single entry point. It builds the Cargo workspace in release mode *and* the meson project under `crates/kara-toe`. Both are produced by one command.

Individual targets are also available:

| Target | Effect |
|--------|--------|
| `make` / `make build` | Full release build (cargo + kara-toe) |
| `make debug` | Cargo debug build |
| `make check` | `cargo check` — fast type-check, no codegen |
| `make test` | `cargo test` — runs every test in the workspace |
| `make clippy` | Lint the whole workspace |
| `make fmt` | `cargo fmt --all` |
| `make run` | Run `kara-gate` in the winit dev backend (no DRM, good for dev) |
| `make toe` | Build just `kara-toe` |
| `make clean` | Clean cargo + kara-toe build artifacts |

## Install

```sh
sudo make PREFIX=/usr install
```

This installs:

- Every binary into `/usr/bin/` — `kara-gate`, `kara-summon`, `kara-whisper`, `kara-beautify`, `kara-glimpse`, `kara-veil`, `kara-toe`, `kara-toe-client`
- The `kara` session launcher script into `/usr/bin/kara`
- The wayland session file into `/usr/share/wayland-sessions/kara.desktop` (your display manager will see this automatically)
- The xdg-desktop-portal routing into `/usr/share/xdg-desktop-portal/kara-portals.conf`
- The LICENSE into `/usr/share/licenses/kara/LICENSE`
- Every theme manifest (`themes/*/theme.toml`) into `/usr/share/kara/themes/`
- The example configs into `/usr/share/kara/`
- Your user config at `~/.config/kara/kara-gate.conf` (if it doesn't already exist — never overwrites)
- A symlink `x-terminal-emulator` → `kara-toe` so system-wide "open a terminal" integrations resolve

If you prefer `/usr/local`, just drop the `PREFIX=/usr` — that's the default:

```sh
sudo make install
```

## Log in

After install, log out and pick **kara** from your display manager's session list.

Or from a TTY:

```sh
kara
```

## Build an Arch package locally

If you'd rather not pollute `/usr` with a direct `make install`, build a proper pacman package:

```sh
make pkg        # calls makepkg -fs in-tree using the shipped PKGBUILD
```

This produces a `.pkg.tar.zst` you can `pacman -U`. For the canonical Arch user install, [the AUR package](/kara-docs/install/aur/) is still easier.

## Updating

```sh
git pull
make
sudo make PREFIX=/usr install
```

Reload the running compositor without restarting:

```sh
kara-gate --reload            # (if supported) or:
pkill -USR1 kara-gate         # send SIGUSR1, which the bundled reload keybind does too
```

Or press `mod+Shift+r` inside the session.
