---
title: Rules
description: Route windows by app_id — float them, fullscreen them, pin them to workspaces.
---

Window rules live in the `rules { }` block. Each rule is matched against new toplevels at map time.

## Float

Force a window to float instead of tile:

```conf
rules {
    float app_id "pavucontrol"
    float app_id "mpv"
    float app_id "qalculate-gtk"
}
```

## Pin to a workspace

```conf
rules {
    workspace 8 app_id "thunderbird"
    workspace 9 app_id "Slack"
}
```

The window opens on workspace 8 (or 9), focused output, every time it maps — no matter which workspace you happen to be on.

## Pin to a workspace on a specific monitor

```conf
rules {
    workspace 3 app_id "firefox" monitor 1
}
```

Firefox goes to workspace 3 on monitor 1 (leftmost), regardless of where you are when it spawns. Monitors are 1-indexed, left-to-right by their `position x,y` in the [monitors block](/kara-docs/configuration/monitors/).

## Matching by app_id

Same rules as [autostart routing](/kara-docs/configuration/autostart/#the-app_id-gotcha):

- Wayland toplevels report their own `app_id`.
- Electron apps often use a capitalized string: `"Slack"`, `"Discord"`.
- Mozilla apps use the lowercase brand.
- `footclient` needs `--app-id=...` to give you something stable to match on.

If your rule isn't firing, `kara-gate` logs the reported `app_id` every time a window maps — check `journalctl --user -xeu kara` or wherever your session logs land.

## Order

Rules are evaluated top-to-bottom. The first match wins. If nothing matches, the window tiles on the focused workspace of the focused monitor.
