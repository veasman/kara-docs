---
title: Renderers
description: How beautify pushes a palette into each target app.
---

`kara-beautify apply <name>` is one command that writes output files for **nine renderers** and sends reload signals to each one that supports it. This page is the per-target rundown.

## `kara-gate`

- **Output**: `~/.local/state/kara/generated/kara-gate-theme.conf` — a kara-config block that sets every `theme { }` field plus any structured slots (border SVG paths, bar overrides).
- **Hook-up**: your `~/.config/kara/kara-gate.conf` `include`s it:

  ```conf
  include "~/.local/state/kara/generated/kara-gate-theme.conf"
  ```

- **Reload**: the daemon sends `SIGUSR1` to `kara-gate` on apply. The running session picks up the new palette without restarting.

## `kara-toe` (and upstream foot)

- **Mechanism**: kara-beautify **patches `~/.config/foot/foot.ini` in place**. Only the color keys inside `[colors-dark]` / `[colors-light]` are touched (alpha, foreground, background, selection-*, urls, `regular0-7`, `bright0-7`). Every other key in your `foot.ini` is preserved.
- **Preview**: a human-readable copy also lands at `~/.local/state/kara/generated/foot-theme.ini`.
- **Live reload caveat**: foot has no config reload. Its SIGUSR1/SIGUSR2 only toggle between `[colors]` and `[colors2]` that were cached at server startup — the file is **not** re-read on signal. Running `foot --server` sessions keep showing their startup palette until you restart the server (`pkill foot && foot --server &`). kara-toe [narrows this gap](/kara-docs/tools/kara-toe/) by re-reading additional fields on SIGUSR1.

## kitty

- **Output**: `~/.local/state/kara/generated/kitty-theme.conf`.
- **Hook-up**: your `kitty.conf` includes it:

  ```
  include ~/.local/state/kara/generated/kitty-theme.conf
  ```

- **Reload**: `kitty @` remote control broadcasts a `set-colors -a` across all running kitty windows. Requires `allow_remote_control yes` in `kitty.conf`.

## Neovim

- **Output**: `~/.local/state/kara/generated/nvim-theme.lua` — a Lua table of resolved colors + the `preset` name from `theme.toml`'s `[nvim]` section.
- **Hook-up**: the `kara.nvim` plugin (`oracle.core.kara_theme` in Charlton's dotfiles reference impl) consumes it on apply.
- **Reload**: kara-beautify sends OSC to every running Neovim instance via their per-nvim socket.

## tmux

- **Output**: `~/.local/state/kara/generated/tmux-theme.conf`.
- **Hook-up**: your `tmux.conf` sources it:

  ```
  source-file ~/.local/state/kara/generated/tmux-theme.conf
  ```

- **Reload**: `tmux source-file` is broadcast to every tmux server on apply.

## fzf

- **Output**: `~/.local/state/kara/generated/fzf-theme.sh` — exports `FZF_DEFAULT_OPTS` with the palette baked in.
- **Hook-up**: your shell rc sources it:

  ```sh
  [ -f ~/.local/state/kara/generated/fzf-theme.sh ] && source ~/.local/state/kara/generated/fzf-theme.sh
  ```

- **Reload**: picked up the next shell.

## Session env

- **Output**: `~/.local/state/kara/generated/session-theme.sh` — a sourceable env file with color variables that shell-driven tools (starship, prompts, bat, etc.) can reference.
- **Hook-up**: source from `~/.profile` or your shell rc.

## GTK 3 / GTK 4

- **Mechanism**: kara-beautify **patches `~/.config/gtk-3.0/settings.ini` and `~/.config/gtk-4.0/settings.ini` in place**. Only five theming keys (`gtk-theme-name`, `gtk-icon-theme-name`, `gtk-cursor-theme-name`, `gtk-font-name`, `gtk-application-prefer-dark-theme`) are touched. Any other custom keys you have — button order, font hinting, etc. — are preserved.
- `gsettings` is also called on apply so the GNOME-stack runtime picks up the change without a relog.
- **Opt out**: set `gtk = false` in `~/.config/kara/kara-beautify.toml` if you'd rather own `settings.ini` yourself.

## Floorp / Firefox

- **Output**: `user.js` additions in the detected Floorp profile directory.
- **Hook-up**: the profile is auto-detected from `~/.floorp/profiles.ini` (or `~/.mozilla/firefox/` for upstream Firefox).
- **What lands**: color scheme prefs (`ui.systemUsesDarkTheme`, `layout.css.prefers-color-scheme.content-override`) plus `widget.use-xdg-desktop-portal.file-picker = 2` so Floorp uses the portal file chooser (termfilechooser → yazi).
- **Reload**: requires a browser restart for the full picture; the `prefers-color-scheme` media query does flip live via the xdg-desktop-portal Settings interface, so sites that react to that switch immediately.

## Opt-outs

All nine are configurable via `~/.config/kara/kara-beautify.toml`. This is the primary way to coordinate kara-beautify with an existing dotfiles repo — flip a consumer to `false` and beautify stops writing the output AND stops sending reload signals:

```toml
[consumers]
# kara_gate = true
# kitty     = true
# foot      = true
# nvim      = true
# tmux      = true
# fzf       = true
# session   = true
# gtk       = true
```

All default to `true`.
