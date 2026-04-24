---
title: First launch
description: What to expect the first time you log into kara.
---

## Log in

From your display manager: pick **kara** from the session list, enter your password, log in.

From a TTY: run `kara`.

## What you'll see

- A dark desktop with a wallpaper if a theme has been applied — otherwise a solid color from the inline `theme { }` block in your config.
- A thin status bar at the top of every monitor: workspace indicators on the left, focused-window title in the center, system status (CPU, memory, network, volume, clock) on the right.
- On the first autostart pass, `kara-whisper` (notifications), `kara-beautify daemon` (appearance hot-path), and `kara-toe --server` (terminal server) start in the background.

## The first three keybinds to learn

| Keybind | Action |
|---------|--------|
| `mod+Return` | Open a terminal |
| `mod+d` | Open the [`kara-summon`](/kara-docs/tools/kara-summon/) launcher |
| `mod+slash` (`mod+/`) | Show the keybind overlay — the rest is in there |

`mod` defaults to **Super** (the Windows / Command key).

## Where your config lives

```
~/.config/kara/kara-gate.conf
```

If you installed from source with `make install`, a fully-commented example was copied there for you on first install (and never overwritten on upgrade). If you installed via the AUR package, the example is at `/usr/share/kara/kara-gate.conf.example` — copy it into place:

```sh
mkdir -p ~/.config/kara
cp /usr/share/kara/kara-gate.conf.example ~/.config/kara/kara-gate.conf
```

## Reload after editing

```
mod+Shift+r
```

Or, from any shell:

```sh
pkill -USR1 kara-gate
```

No restart needed. Most fields hot-reload cleanly; a handful (like `cursor_theme`) will pick up on the next cursor change.

## Applying your first theme

Three themes ship with kara out of the box: `default`, `moonlight`, `fantasy`. Apply one:

```sh
kara-beautify apply moonlight
# or pick a variant:
kara-beautify apply moonlight --variant frost
```

Or open the picker visually:

```
mod+Shift+t
```

This launches `kara-summon --mode themes`, a browsable theme + variant picker.

See the full [theming guide](/kara-docs/theming/concept/) for building your own.

## Where state lives

| Path | Purpose |
|------|---------|
| `~/.config/kara/kara-gate.conf` | Compositor config (user-authored) |
| `~/.config/kara/kara-beautify.toml` | Optional beautify consumer opt-outs |
| `~/.local/share/kara/themes/` | User-authored themes |
| `/usr/share/kara/themes/` | System-installed themes (read-only for non-root) |
| `~/.local/state/kara/generated/` | Files kara-beautify writes — include these from kitty.conf, tmux.conf, etc. |

## Verify everything is wired up

Run the beautify doctor:

```sh
kara-beautify doctor
```

It checks that every consumer (kitty, foot, nvim, tmux, gtk, floorp, session, fzf, kara-gate) can be found and that the generated include files are reachable.
