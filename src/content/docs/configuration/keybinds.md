---
title: Keybinds
description: Modifier syntax, range expansion, every built-in action.
---

Keybinds live in the `binds { }` block. Format:

```conf
"modifier+key" action [arg]
```

## Modifiers

| Token | Key |
|-------|-----|
| `mod` | Super (Windows / Command) |
| `Shift` | Shift |
| `Ctrl` | Control |
| `Alt` | Alt |

Combine with `+`. Order is free:

```conf
"mod+Shift+r"    reload
"Ctrl+Alt+t"     exec "kara-toe-client"
```

## Key names

Keys use **xkbcommon symbol names**. A few common ones:

- Letters and digits — just the character: `a`, `1`, `semicolon`, `apostrophe`, `bracketleft`, `bracketright`
- Named keys: `Return`, `Escape`, `space`, `Tab`, `BackSpace`, `Delete`, `Home`, `End`, `Page_Up`, `Page_Down`, `Up`, `Down`, `Left`, `Right`
- Function keys: `F1`, `F2`, … `F24`
- Media keys: `XF86AudioRaiseVolume`, `XF86AudioLowerVolume`, `XF86AudioMute`, `XF86AudioPlay`, `XF86AudioNext`, `XF86AudioPrev`, `XF86MonBrightnessUp`, `XF86MonBrightnessDown`

Unsure what a key is called? `xev` or `wev` will tell you.

## Range expansion

`{1-9}` expands to nine bindings in one line. The same marker can appear on both sides and the values line up:

```conf
"mod+{1-9}"        view_ws {1-9}
"mod+Shift+{1-9}"  send_ws {1-9}
```

That's equivalent to 18 explicit `view_ws 1`, `view_ws 2`, … bindings. Ranges can be any inclusive integer span, e.g. `{0-5}`.

## Actions

Every built-in action the parser understands:

| Action | Arg | Effect |
|--------|-----|--------|
| `spawn "name"` | command name from `commands { }` | Run a named command (argv-split, no shell) |
| `exec "cmd"` | raw shell command | Run a raw command via `/bin/sh -c` |
| `scratchpad` | — | Toggle the first scratchpad |
| `scratchpad "name"` | scratchpad name | Toggle a named scratchpad |
| `focus_next` / `focus_prev` | — | Cycle focus through tiled windows |
| `focus_monitor_next` / `focus_monitor_prev` | — | Move focus between monitors |
| `send_monitor_next` / `send_monitor_prev` | — | Send focused window to another monitor |
| `decrease_mfact` / `increase_mfact` | — | Adjust master ratio |
| `zoom_master` | — | Swap the focused window into master |
| `monocle` | — | Toggle monocle (one window per screen) |
| `fullscreen` | — | Toggle workspace-scoped fullscreen |
| `toggle_sync` | — | Toggle workspace sync across monitors |
| `toggle_float` / `float` | — | Toggle floating on focused window |
| `kill_client` | — | Close focused window |
| `show_keybinds` | — | Toggle the keybind overlay |
| `reload` | — | Reload the config (same as `SIGUSR1`) |
| `quit` | — | Exit kara-gate |
| `lock` | — | Lock the session via `kara-veil` |
| `view_ws N` | 1-9 | Switch to workspace N |
| `send_ws N` | 1-9 | Send focused window to workspace N |

## `exec` vs `spawn`

Both run commands. The difference:

- **`spawn "name"`** looks up `name` in the `commands { }` block and uses its argv directly. No shell involved, no expansion.
- **`exec "command"`** passes the string to `/bin/sh -c`. Shell features work: quoting, pipes, `&&`, `$VAR`.

Prefer `spawn` for reusable named commands (volume, brightness, terminal). Use `exec` for one-offs.

## The full default binds

See the [quick tour](/kara-docs/tour/keybinds/) for an at-a-glance table; the example config has the real source.
