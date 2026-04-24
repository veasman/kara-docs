---
title: Install on Arch / Artix (AUR)
description: The one-liner, what it pulls in, and how to log in.
---

The recommended install on Arch, Artix, and Arch-derivatives (Manjaro, EndeavourOS, CachyOS, …) is the AUR package.

## Install

```sh
yay -S kara-desktop-git
```

Or, with `paru`:

```sh
paru -S kara-desktop-git
```

That's it. The `-git` package builds from the `master` branch of [github.com/veasman/kara](https://github.com/veasman/kara), compiles every crate in release mode, and installs everything into `/usr`.

## What it pulls in

kara has a serious runtime dep list — the point of a desktop environment is that every piece is wired up on day one, so the PKGBUILD pins hard deps for the things that would otherwise silently no-op:

| Dep | Why |
|-----|-----|
| `libxkbcommon`, `wayland`, `mesa`, `libinput`, `seatd` | Core Wayland / input / graphics |
| `fontconfig` | Font lookup |
| `dbus` | Session D-Bus (kara wraps the session in `dbus-run-session` for OpenRC/runit users) |
| `xdg-desktop-portal`, `xdg-desktop-portal-gtk` | Portal routing — color scheme, settings |
| `xdg-desktop-portal-termfilechooser-hunkyburrito-git` *(AUR)* | TUI file chooser — makes browser file pickers open yazi |
| `yazi` | File manager, surfaced by `mod+e`, `xdg-open` on directories, and every file picker |
| `xdg-utils` | `xdg-mime` / `xdg-open` bindings |
| `pam` | kara-veil authenticates against local PAM at runtime via `libpam.so` |
| `gstreamer`, `gst-plugins-{base,good,bad}`, `gst-libav` | Video wallpaper decoding (kara-gate + kara-summon thumbnails) |
| `playerctl` | The bar's `media` module shells out to `playerctl` every tick |

## Optional but recommended

These are listed as `optdepends` on the PKGBUILD — the features tied to them are nice to have but don't fail loudly if missing.

| Dep | Why |
|-----|-----|
| `wireplumber` | Volume module (`wpctl`) and keybinds |
| `brightnessctl` | Screen-brightness keybinds |
| `wl-clipboard` | Copy screenshots to clipboard |
| `bibata-cursor-theme` | Default cursor pack |
| `gruvbox-plus-icon-theme` | Icon theme the `default` theme is tuned for |

## Log in

After install, log out of your current session. At your display manager (GDM, SDDM, greetd, ly, tuigreet, …) pick **kara** from the session list and log in.

No display manager? Run `kara` from a TTY:

```sh
# switch to TTY2 (Ctrl+Alt+F2), log in, then:
kara
```

The `/usr/bin/kara` launcher script `dbus-run-session`s `kara-gate` so a user bus is always present, even on OpenRC / runit / Dinit systems.

## Upgrading

```sh
yay -S kara-desktop-git
```

`-git` packages always rebuild from the latest `master`. Config and theme files under `~/.config/kara` and `~/.local/share/kara` are never touched on upgrade.

## Uninstall

```sh
yay -Rns kara-desktop-git
```
