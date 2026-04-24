---
title: Autostart
description: One-shot commands at session start, optionally gated on which monitors are plugged in.
---

The `autostart { }` block declares commands that run **once** at kara-gate startup. They do **not** re-run on config reload — hot-reload is explicitly session-preserving.

## Basic form

```conf
autostart {
    run "kara-whisper"
    run "kara-beautify daemon"
    run "kara-toe --server"
}
```

Every daemon that should live for the session goes here. The shipped config puts the notifications daemon, the beautify daemon, and the terminal server in every autostart.

## Routing a window to a workspace / monitor

You can route autostarted windows to a specific workspace and monitor at map time:

```conf
autostart {
    run "kara-toe-client --app-id=kara-toe-client" app_id "kara-toe-client" monitor 1 workspace 1
    run "slack"                                   app_id "Slack"      monitor 2 workspace 1
    run "thunderbird"                             app_id "thunderbird" monitor 3 workspace 1
}
```

`monitor` and `workspace` are 1-indexed; they require an `app_id` because routing happens at map time by matching the new toplevel's `app_id` against the queued entry.

### The `app_id` gotcha

The `app_id "X"` value is the **Wayland app_id the window reports**, not the command you type. Common traps:

- `footclient` by default creates a window with `app_id = "foot"`. Pass `--app-id=footclient` (or any name) and use the same name on the `app_id "…"` line.
- Electron apps often capitalize: `"Slack"`, not `"slack"`.
- Mozilla apps use lowercase brand names: `firefox`, `floorp`, `thunderbird`.
- Qt/GTK apps may use their executable name or an explicit class. Run them once and check the `kara-gate` logs, or use `wayland-info`.

Queued autostart routes **expire after 5 seconds** so a stale queue entry doesn't trap a later hand-launched window with the same `app_id`.

## Profile gating: `when monitor` / `when not monitor`

You often want different autostart behavior when a dock is attached vs when you're on the laptop alone. Nest `when`/`when not monitor` blocks inside `autostart { }` to do that:

```conf
autostart {
    # Always run regardless of hardware profile
    run "kara-whisper"
    run "kara-beautify daemon"
    run "kara-toe --server"

    # Only when the dock's DVI-I-1 is plugged in
    when monitor "DVI-I-1" {
        run "kara-toe-client --app-id=kara-toe-client" app_id "kara-toe-client" monitor 1 workspace 1
        run "slack"      app_id "Slack"      monitor 2 workspace 1
        run "thunderbird" app_id "thunderbird" monitor 3 workspace 1
    }

    # Only when the dock is NOT plugged in
    when not monitor "DVI-I-1" {
        run "kara-toe-client"
    }
}
```

- `when monitor "NAME"` runs its contents only if that monitor is connected at startup.
- `when not monitor "NAME"` runs its contents only if that monitor is **not** connected.
- Any entries outside a `when` block run unconditionally.
- Monitor names match the connector name (`DP-1`, `HDMI-A-1`, `eDP-1`, `DVI-I-1`, …), not the manufacturer / model.

This lets one config cover both your dock workflow and your laptop-alone workflow with zero comment-toggling.
