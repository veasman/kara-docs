---
title: Color system
description: Semantic colors, the 16-color ANSI palette, and how they're derived.
---

kara's theming is **palette-first**: you pick a primary color plus a few style dials, and every semantic slot and every ANSI color is derived.

## Semantic colors

These are the roles every renderer consumes:

| Placeholder | Role |
|-------------|------|
| `$bg` | Primary background |
| `$bg2` / `$surface` | Secondary background — bar, menus, cards |
| `$fg` | Primary text |
| `$fg_muted` | Dimmed text — captions, inactive tabs |
| `$accent` | Primary accent — focused borders, active pill |
| `$accent_soft` | Muted accent — hover, soft emphasis |
| `$border` | Unfocused / neutral border |
| `$selection_bg` | Selection background |
| `$selection_fg` | Selection foreground |
| `$danger` | Errors, destructive actions |
| `$warning` | Warnings, unsaved state |
| `$ok` | Success, healthy status |

Use them anywhere a color is expected in `theme.toml` — the template strings are resolved per variant.

## The 16-color ANSI palette

kara also produces a full 16-color ANSI palette for terminal and terminal-flavored consumers (kara-toe, foot, kitty, tmux, fzf, Floorp Dev Tools …):

| Index | Role | Bright index |
|-------|------|--------------|
| 0 | black | 8 |
| 1 | red | 9 |
| 2 | green | 10 |
| 3 | yellow | 11 |
| 4 | blue | 12 |
| 5 | magenta | 13 |
| 6 | cyan | 14 |
| 7 | white | 15 |

These are not stored explicitly — they're derived from the palette using an ANSI-mapping pass in `kara-theme`. Tuning `primary` + `accent_strategy` + `contrast` moves the whole palette coherently.

## How derivation works

Inputs from `[palette]`:

- **`primary`** — anchor hex. Everything else is built relative to this.
- **`accent_strategy`** — `"balanced" | "complement" | "analogous"`. Controls where the accent sits relative to primary on the color wheel.
- **`contrast`** — `"low" | "medium" | "high"`. Controls how far `bg` and `fg` spread from mid-gray.

Inputs from `[style]`:

- **`surface_style`** — `"flat" | "soft"`. Affects the lightness delta between `bg` and `bg2`.

Inputs from `[meta]`:

- **`mode`** — `"dark" | "light"`. Decides whether the palette is pulled into dark-mode or light-mode ranges.

The derived palette is then mapped to the ANSI slots using `kara-theme`'s renderer — hand-tuned enough that the derived set reads well in a terminal without you needing to touch individual colors.

## Presets

When you don't want to hand-tune a palette, pick a preset on a variant:

```toml
[variants.gruvbox]
preset = "gruvbox"

[variants.nord]
preset = "nord"

[variants.vague]
preset = "vague"
```

Presets are exact hand-tuned color lookups in `kara-theme/src/derive.rs`. You can mix-and-match: reference a preset and still override individual palette fields inline.

## Debugging a palette

```sh
kara-beautify resolve <theme> --variant <variant> --json
```

This prints the fully resolved palette — every semantic slot, every ANSI slot — as JSON. Use it to see exactly what a variant lands on before applying.

```sh
kara-beautify debug <theme>
```

Similar, but human-readable. Use `--json` for machine-readable output.
