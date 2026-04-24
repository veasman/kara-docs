---
title: Environment
description: Variables and source files applied before clients start.
---

The `environment { }` block exports variables into the session before any client is spawned. Useful for opting into Wayland backends on Qt, Mozilla, Electron, etc.

## Form

```conf
environment {
    env XDG_CURRENT_DESKTOP "kara"
    env XDG_SESSION_TYPE "wayland"
    env QT_QPA_PLATFORM "wayland"
    env MOZ_ENABLE_WAYLAND "1"
    env _JAVA_AWT_WM_NONREPARENTING "1"
    env ELECTRON_OZONE_PLATFORM_HINT "wayland"
}
```

Entries are processed **in order** — later entries can reference earlier ones.

## What to set

The example config ships the useful defaults. A few worth understanding:

| Variable | Why |
|----------|-----|
| `XDG_CURRENT_DESKTOP=kara` | Portals use this to pick the right backend. `/usr/share/xdg-desktop-portal/kara-portals.conf` (shipped by the install) routes the Settings interface to GTK and the FileChooser interface to termfilechooser — this env var is how the portal framework finds that file. |
| `XDG_SESSION_TYPE=wayland` | Standard freedesktop marker — apps that treat Wayland and X11 differently use this to pick. |
| `QT_QPA_PLATFORM=wayland` | Force Qt apps onto the Wayland backend. |
| `MOZ_ENABLE_WAYLAND=1` | Firefox / Thunderbird / Floorp use their native Wayland path. |
| `_JAVA_AWT_WM_NONREPARENTING=1` | Swing / AWT apps render correctly under non-reparenting WMs. |
| `ELECTRON_OZONE_PLATFORM_HINT=wayland` | Chromium-derived Electron apps (Slack, Discord, VS Code) prefer Wayland over XWayland. |

## Setting your own

```conf
environment {
    env EDITOR "nvim"
    env MANPAGER "less -R --use-color -Dd+r -Du+b"
    env GTK_IM_MODULE "fcitx"
    env QT_IM_MODULE "fcitx"
}
```

## No command substitution

Values are plain strings — no shell expansion, no backticks, no `$(...)`. If you need the result of a command, put it in a wrapper script and source that from your shell's rc.
