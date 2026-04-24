---
title: Custom wallpapers
description: How to add your own wallpaper files to a theme.
---

Wallpapers live **inside the theme directory**, under `wallpapers/`. Each variant references a bare filename that's resolved against that directory at apply time.

## Directory layout

```
~/.local/share/kara/themes/moonlight/
  theme.toml
  wallpapers/
    calm.mp4
    deep.mp4
    frost.mp4
    alt-night.png
```

## Reference from a variant

```toml
[variants.calm]
wallpaper = "calm.mp4"
```

## Supported formats

- **Images**: PNG, JPEG, WebP — anything the `image` crate decodes.
- **Video**: anything gstreamer can decode. The PKGBUILD pulls in `gstreamer`, `gst-plugins-{base,good,bad}`, and `gst-libav`, so H.264, HEVC, AV1, VP9, MP4, MKV, WebM all work.

Video wallpapers **are** real-time decoded and composited every frame — they're fine on modern hardware, but they'll cost some GPU time and battery. For laptops on battery, prefer images.

## Not shipped with `make install`

The `make install` target **does not** copy wallpaper binaries out of the repo. Binary blobs are gitignored to keep the repo small, and the theme-fetch flow for the system install is separate (and not yet shipped). In practice:

- **User-authored themes** live in `~/.local/share/kara/themes/<name>/wallpapers/` — drop files in by hand.
- **System themes** (`default`, `moonlight`, `fantasy` under `/usr/share/kara/themes/`) ship their `theme.toml` but not wallpaper assets. You can drop wallpaper files into a *user-side* `~/.local/share/kara/themes/<name>/wallpapers/` directory for a system theme and the beautify search path prefers `$XDG_DATA_HOME`, so per-user wallpapers Just Work alongside the system manifest.

## Fallback chain

When kara-beautify goes to paint a wallpaper, it looks up `wallpaper = "<file>"` in the following order:

1. `~/.local/share/kara/themes/<name>/wallpapers/<file>`
2. `/usr/share/kara/themes/<name>/wallpapers/<file>` (if present)
3. The variant's top-level `[wallpaper]` fallback.

Missing a wallpaper file doesn't crash — the compositor draws a solid color from the palette (`$bg`) instead, with a warning in the log.

## Selecting a wallpaper without editing the theme

There's a dedicated sub-CLI for variant-free wallpaper management:

```sh
kara-beautify wallpaper <theme> list              # list the wallpapers for a theme
kara-beautify wallpaper <theme> list --json       # machine-readable
kara-beautify wallpaper <theme> current           # which is set right now
kara-beautify wallpaper <theme> set <file>        # set to an explicit file
kara-beautify wallpaper <theme> random            # pick a random one
kara-beautify wallpaper <theme> next              # cycle forward
kara-beautify wallpaper <theme> prev              # cycle back
```

This bypasses the variant mechanism — useful if you just want to rotate wallpapers without changing palette.

## Derive a palette from an image

kara-beautify can also extract a palette from an image and write a new theme from it:

```sh
kara-beautify derive-image ~/Pictures/screenshot.png --name my-image-theme --mode dark
kara-beautify derive-image ~/Pictures/screenshot.png --name my-image-theme --json
```

The new theme lands in `~/.local/share/kara/themes/my-image-theme/`, ready to `apply`.
