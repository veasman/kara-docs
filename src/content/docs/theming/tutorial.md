---
title: Build your own theme
description: A guided walk from "I want my own palette" to a shipped theme.
---

This tutorial walks through forking the `default` theme, tweaking it, and applying it live. Rough target: 10 minutes, zero Rust.

## 1. Fork the default theme

```sh
mkdir -p ~/.local/share/kara/themes
cp -r /usr/share/kara/themes/default ~/.local/share/kara/themes/mytheme
```

(If you installed from source to `/usr/local`, swap in `/usr/local/share/kara/themes/default`.)

Now you have a writable copy at `~/.local/share/kara/themes/mytheme/theme.toml`. Open it in your editor of choice.

## 2. Set your theme's name

At the top:

```toml
[meta]
name = "mytheme"
author = "you"
mode = "dark"
default_variant = "cyberpunk"
```

The `name` must match the directory name. `mode` stays `"dark"` or `"light"`. `default_variant` you'll set in step 4.

## 3. Rip out the existing variants

Delete the `[variants.vague]`, `[variants.gruvbox]`, `[variants.nord]` blocks — we're starting fresh.

## 4. Write your variant

Pick a primary color. Anything works — hex string, color picker, sampled from a favorite piece of art. Say we go with a hot pink.

```toml
[variants.cyberpunk]
[variants.cyberpunk.palette]
primary = "#ff0080"
accent_strategy = "complement"
contrast = "high"
```

- `primary` — the anchor. Everything else derives from this.
- `accent_strategy` — `"balanced"` (default), `"complement"` (opposite side of the color wheel), or `"analogous"` (adjacent). Complement is the most dramatic; balanced is the most readable.
- `contrast` — `"low"`, `"medium"`, `"high"`. Controls how far bg and fg spread from mid-gray.

## 5. Add a wallpaper (optional)

```sh
mkdir -p ~/.local/share/kara/themes/mytheme/wallpapers
cp ~/Pictures/neon-street.jpg ~/.local/share/kara/themes/mytheme/wallpapers/
```

```toml
[variants.cyberpunk]
wallpaper = "neon-street.jpg"
```

## 6. Preview before applying

Preview is exactly like apply, but reversible — `kara-beautify revert` puts things back.

```sh
kara-beautify preview mytheme --variant cyberpunk
```

Poke around your session. If the accent is too loud, change `accent_strategy`. If `bg` / `fg` feel washed out, bump `contrast` to `"high"`. Re-run `preview` after each edit.

When you're happy:

```sh
kara-beautify revert           # cancel preview
kara-beautify apply mytheme    # commit
```

## 7. See the resolved palette

```sh
kara-beautify resolve mytheme --variant cyberpunk --json
```

Every semantic slot (`$bg`, `$accent`, `$fg`, …) and every ANSI slot (0-15) is in the output. Useful for poking at where a color landed and double-checking contrast.

## 8. Add more variants

A theme can carry as many variants as you want. Mood dials within one aesthetic:

```toml
[variants.cyberpunk]
wallpaper = "neon-street.jpg"
[variants.cyberpunk.palette]
primary = "#ff0080"
accent_strategy = "complement"
contrast = "high"

[variants.cyberchill]
wallpaper = "calm-neon.jpg"
[variants.cyberchill.palette]
primary = "#4f9bff"
accent_strategy = "balanced"
contrast = "medium"

[variants.blacklight]
wallpaper = "blacklight.jpg"
[variants.blacklight.palette]
primary = "#9c4fff"
accent_strategy = "balanced"
contrast = "high"
```

Toggle between them at runtime:

```sh
kara-beautify toggle              # → next variant
kara-beautify toggle --direction prev
```

Or launch the visual picker with `mod+Shift+t` and browse.

## 9. Add decoration (optional)

Want textured window borders or SVG overlays? See [SVG borders](/kara-docs/theming/svg-borders/). Drop your SVGs into `~/.local/share/kara/themes/mytheme/borders/` and reference them in `[window_border.svg_tile]`.

## 10. Share it

Your theme is self-contained — everything lives under `~/.local/share/kara/themes/mytheme/`. Tar it up, put it on GitHub, share it with anyone running kara. A theme-installer CLI is on the roadmap; for now, users drop it into their own `~/.local/share/kara/themes/`.

## Validation

```sh
kara-beautify validate mytheme     # static check — flags missing fields, bad refs
kara-beautify doctor               # end-to-end — checks every consumer's reachable
```

If `validate` complains, fix and re-run. If `doctor` complains about a consumer, check that the corresponding include file is sourced from the target's config.
