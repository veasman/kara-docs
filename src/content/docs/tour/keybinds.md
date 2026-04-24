---
title: Default keybinds
description: Every keybind the shipped config sets up.
---

These are the bindings from the example config at `/home/oracle/repos/kara/example/kara-gate.conf`. `mod` is **Super** (Windows / Command) by default. Every binding is redefinable — see [Configuration → Keybinds](/kara-docs/configuration/keybinds/).

## Launching

| Keybind | Action |
|---------|--------|
| `mod+Return` | Open a terminal (`kara-toe-client`) |
| `mod+e` | Open the file manager (`yazi` in a terminal tab) |
| `mod+d` | Open the [`kara-summon`](/kara-docs/tools/kara-summon/) app launcher |
| `mod+Shift+t` | Open the theme picker (`kara-summon --mode themes`) |
| `Print` | Quick screenshot of the focused output |
| `mod+Shift+s` | Interactive screenshot — region / window selection |

## Focus

| Keybind | Action |
|---------|--------|
| `mod+j` | Focus next tiled window |
| `mod+k` | Focus previous tiled window |
| `mod+h` | Focus previous monitor |
| `mod+l` | Focus next monitor |
| `mod+Shift+h` | Send focused window to previous monitor |
| `mod+Shift+l` | Send focused window to next monitor |

## Layout

| Keybind | Action |
|---------|--------|
| `mod+bracketleft` (`mod+[`) | Decrease master ratio |
| `mod+bracketright` (`mod+]`) | Increase master ratio |
| `mod+Shift+Return` | Zoom focused window into the master slot |
| `mod+f` | Toggle monocle layout (one window fills the workarea) |
| `mod+Shift+f` | Toggle true fullscreen (workspace-scoped) |
| `mod+t` | Toggle float on the focused window |
| `mod+s` | Toggle workspace sync across monitors |

## Workspaces

| Keybind | Action |
|---------|--------|
| `mod+1` … `mod+9` | View workspace 1-9 |
| `mod+Shift+1` … `mod+Shift+9` | Send focused window to workspace 1-9 |

Range expansion — the config spells that as:

```conf
"mod+{1-9}"        view_ws {1-9}
"mod+Shift+{1-9}"  send_ws {1-9}
```

## Scratchpad

| Keybind | Action |
|---------|--------|
| `mod+apostrophe` (`mod+'`) | Toggle the `main` scratchpad |

See [Scratchpad](/kara-docs/tour/scratchpad/) for what it does.

## Windows & session

| Keybind | Action |
|---------|--------|
| `mod+q` | Close focused window |
| `mod+Shift+r` | Reload config (same as `pkill -USR1 kara-gate`) |
| `mod+Shift+q` | Quit kara-gate — logs you out |
| `mod+Shift+x` | Lock the screen ([`kara-veil`](/kara-docs/tools/kara-veil/)) |
| `mod+slash` (`mod+/`) | Show / hide the keybind overlay |

## Media & hardware keys

| Keybind | Action |
|---------|--------|
| `XF86AudioRaiseVolume` | Volume +5% |
| `XF86AudioLowerVolume` | Volume −5% |
| `XF86AudioMute` | Toggle mute |
| `XF86MonBrightnessUp` | Brightness +10% |
| `XF86MonBrightnessDown` | Brightness −10% |
| `XF86AudioPlay` | Media play/pause |
| `XF86AudioNext` | Media next |
| `XF86AudioPrev` | Media previous |

Volume keys use `wpctl` (WirePlumber / PipeWire); brightness uses `brightnessctl`; media uses `playerctl`. All three are listed as dependencies on the AUR package.
