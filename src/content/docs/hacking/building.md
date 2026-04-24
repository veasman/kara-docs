---
title: Building & testing
description: Cargo + meson + the Makefile that ties them together.
---

kara is a Cargo workspace **plus** a meson/ninja project for `kara-toe`. The top-level `Makefile` is the one entry point — it invokes both.

## Dependencies

On Arch / Artix:

```sh
doas pacman -S --needed \
    rustup pkgconf base-devel git \
    libxkbcommon wayland mesa libinput seatd \
    fontconfig meson ninja pixman fcft \
    wayland-protocols scdoc tllist utf8proc
```

Then, if you don't have a rust toolchain:

```sh
rustup default stable
```

`make deps-check` will tell you if any of the critical build deps are missing.

## Build

```sh
make             # release: cargo --release + kara-toe via meson
make debug       # cargo debug
make check       # cargo check (fast type-check)
make clippy      # cargo clippy --all-targets
make fmt         # cargo fmt --all
```

## Run in dev

```sh
make run         # cargo run -p kara-gate (winit backend, nests in your current session)
```

The winit backend renders kara-gate into a window under your current compositor — perfect for iteration without kicking yourself out of your session. DRM backend needs a TTY and takes over the display.

## Test

```sh
make test        # cargo test across the whole workspace
cargo test -p kara-config   # one crate
```

Current count: 19 tests, all passing at the last milestone check.

## Build just the terminal

```sh
make toe             # configure meson (first run) + ninja build
make toe-install     # needs DESTDIR/PREFIX — see the install target
make toe-clean       # blows away crates/kara-toe/build/
```

## Install locally

```sh
sudo make install                # installs to /usr/local
sudo make PREFIX=/usr install    # installs to /usr (matches the AUR package)
```

What gets installed, see [Install → From source](/kara-docs/install/from-source/#install).

## Pacman package

```sh
make pkg         # makepkg -fs — produces a .pkg.tar.zst in-tree
make srcinfo     # regenerate .SRCINFO for AUR submissions
```

## Reload a running session

```sh
make reload      # pkill -USR1 kara-gate
```

Or, from inside the session: `mod+Shift+r`.
