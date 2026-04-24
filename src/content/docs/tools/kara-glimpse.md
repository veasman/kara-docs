---
title: kara-glimpse
description: Screenshots — interactive region / window / fullscreen.
---

`kara-glimpse` is the screenshot tool. It supports a quick whole-screen capture and an interactive mode for region / window selection.

## Quick mode

```sh
kara-glimpse --quick
```

Captures the **focused output** and drops a PNG at:

```
$XDG_PICTURES_DIR/kara-screenshot-<epoch>-<nanos>-<seq>.png
```

(Falls back to `~/Pictures/` then `/tmp/` if `$XDG_PICTURES_DIR` isn't set.)

If `wl-copy` is installed, the image is also copied to the clipboard.

## Interactive mode

```sh
kara-glimpse
```

Drops you into a dim, keyboard-aware overlay on the focused monitor:

| Input | What it does |
|-------|--------------|
| Move mouse over a window | Window highlights — click to capture it |
| Click + drag | Draw a region — release to capture |
| `Esc` | Cancel |

The captured region / window is saved to the same path as `--quick` and copied to the clipboard if `wl-copy` is available.

The overlay covers the **focused output only** — multi-monitor interactive capture would require another round of UX decisions, so today interactive mode scopes to the monitor kara-gate reports as focused when the tool starts.

## Defaults

| Default | Value |
|---------|-------|
| Output directory | `$XDG_PICTURES_DIR` → `~/Pictures` → `/tmp` |
| Filename format | `kara-screenshot-<epoch>-<nanos>-<seq>.png` |
| Clipboard | via `wl-copy` if present |
| File format | PNG |

Filenames carry a unix-epoch + nanoseconds + sequence number so rapid multi-output captures and quick successive calls don't collide on the same path.

## Default keybinds

```conf
binds {
    "Print"        exec "kara-glimpse --quick"
    "mod+Shift+s"  exec "kara-glimpse"
}
```

## Auto-prune

On each run, glimpse prunes `kara-screenshot-*.png` files older than a week from `/tmp` and the pictures directory. At 500 KB – 1 MB each, hundreds of captures add up fast — this keeps it from piling into gigabytes unnoticed.

## IPC dependency

`kara-glimpse` talks to `kara-gate` over the session socket to get output geometries, window geometries, and to request the actual capture (the compositor does the pixel read; the client does the UX). The relevant messages: `GetOutputInfo`, `GetWindowGeometries`, `Screenshot`, `ScreenshotRegion`.

## Source

<https://github.com/veasman/kara/tree/master/crates/kara-glimpse>
