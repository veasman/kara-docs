---
title: FAQ & troubleshooting
description: The questions that come up most.
---

## The default config didn't take effect

Check that your config actually lives at `~/.config/kara/kara-gate.conf`:

```sh
ls -l ~/.config/kara/kara-gate.conf
```

If the file is missing, copy the example:

```sh
mkdir -p ~/.config/kara
cp /usr/share/kara/kara-gate.conf.example ~/.config/kara/kara-gate.conf
```

Then reload:

```sh
pkill -USR1 kara-gate     # or press mod+Shift+r
```

## A theme applied but some app didn't switch

Check the [beautify consumer opt-outs](/kara-docs/theming/renderers/#opt-outs). If `kara_gate = false` (or any specific renderer), beautify is intentionally skipping that target.

```sh
cat ~/.config/kara/kara-beautify.toml       # (may not exist — that's fine)
kara-beautify doctor                         # end-to-end health check
```

Next, check that the target's config actually `include`s the generated file:

```sh
grep include ~/.config/kitty/kitty.conf
grep include ~/.config/kara/kara-gate.conf
grep source-file ~/.config/tmux/tmux.conf
```

## foot / kara-toe kept the old palette

Foot has no real reload mechanism — SIGUSR1/SIGUSR2 only toggle between two color sections cached at server startup. Running `foot --server` (or `kara-toe --server`) sessions will keep their startup palette until restarted.

```sh
pkill kara-toe && kara-toe --server &
```

New `kara-toe-client` windows will pick up the new palette. See [kara-toe → Live-reload caveat](/kara-docs/tools/kara-toe/#live-reload-caveat).

## Does kara support XWayland?

**No.** kara is pure Wayland. Apps that require X11 don't run. Practical workaround: keep one X session around for the occasional X11-only tool, log back into kara for everything else.

## Does fractional scaling work?

Protocol-level: yes. Polish on mixed-DPI multi-monitor setups may have gaps — fractional scaling is one of the active friction areas in Wayland generally. Integer scales (1×, 2×) are the most tested path.

## DisplayLink / evdi — does it work?

Yes. Tested on multi-monitor setups where one output is on a DisplayLink dock via the `evdi` kernel module.

One known wrinkle on **OpenRC**: the AUR DisplayLink service script lacks a `retry=` line, so `DisplayLinkManager` ignores SIGTERM and stop/restart hangs. If you see that, there's a patched script in the kara issue tracker — the one-line fix is adding `retry=TERM/25/KILL/5` to the `supervise-daemon-args` block in the init script.

General advice:

- After **re-plugging** the dock, `kara-toe --server` may need a restart (`pkill kara-toe && kara-toe --server &`) because the session D-Bus addresses it cached at spawn-time aren't always reachable on the new dock.
- rotate + scale combinations work, including portrait-mode DisplayLink outputs.

## mod+Shift+s selection doesn't cover all my monitors

By design — interactive screenshot mode scopes to the **focused output** only. Multi-monitor interactive capture would need another round of UX decisions; for whole-multi-monitor captures, use `mod+Print` / `kara-glimpse --quick` separately on each screen.

## My browser's file picker doesn't open yazi

Make sure the portal backend packages are installed. On the AUR package, these are hard deps:

- `xdg-desktop-portal-gtk`
- `xdg-desktop-portal-termfilechooser-hunkyburrito-git` (AUR)
- `yazi`
- `xdg-utils`

And check that `XDG_CURRENT_DESKTOP=kara` is set in your [environment block](/kara-docs/configuration/environment/). The portal routing file at `/usr/share/xdg-desktop-portal/kara-portals.conf` is the one that maps the `FileChooser` interface to termfilechooser — that file is only consulted when the portal framework sees `kara` as the current desktop.

For Floorp specifically, the `user.js` beautify writes sets `widget.use-xdg-desktop-portal.file-picker = 2` so the browser prefers the portal picker over its GTK default. Restart the browser after a theme apply to pick it up.

## My keybind doesn't fire

Check that the key name matches what xkbcommon calls it:

```sh
wev                      # or `xev` in a nested X session
```

…and press the key you're trying to bind. The name in the output is what you put in `binds`.

Common surprises: punctuation keys use names like `bracketleft`, `apostrophe`, `semicolon`, `comma`, `slash`, not the character. Media keys have `XF86` prefixes.

Range expansion is strict about syntax — `{1-9}` works, `{1..9}` doesn't.

## The bar's volume / media / brightness module is blank

Each of those modules shells out to an external command. If the command isn't installed, the module stays blank (no loud error):

- `volume` → `wpctl` (install `wireplumber`)
- `media` → `playerctl` (install `playerctl` — now a hard dep on the AUR package)
- `brightness` → reads `/sys/class/backlight/*` (needs a backlight device + `brightnessctl` to actually modify it via the keybind)

## I use a different terminal

Set `$terminal` at the top of your config:

```conf
$terminal = kitty

commands {
    terminal "$terminal"
}
```

And either disable `kara-toe --server` from autostart, or ignore that it's running in the background (it's small).

## Where do I ask questions?

Open an issue on [github.com/veasman/kara/issues](https://github.com/veasman/kara/issues). Documentation gaps are particularly welcome — the "cold read" perspective is hard to recover after you've written the docs yourself.
