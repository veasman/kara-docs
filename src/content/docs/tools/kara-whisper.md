---
title: kara-whisper
description: The notification daemon. Implements the freedesktop D-Bus spec.
---

`kara-whisper` is a standalone Wayland client that implements the `org.freedesktop.Notifications` D-Bus interface. It receives notifications from anything on the session bus (`notify-send`, Firefox, Thunderbird, GNOME-stack apps) and paints them as layer-shell popovers on your monitors.

## Run it

The shipped autostart runs it on session start:

```conf
autostart {
    run "kara-whisper"
}
```

Or manually:

```sh
kara-whisper
```

It registers on the session D-Bus under `org.freedesktop.Notifications` — one instance only; the bus handles the activation / conflict contract.

## Test it

```sh
notify-send "Hello" "This is a test"
notify-send -u critical "Alert" "Something important"
notify-send -u low "FYI" "Something minor"
```

## Urgency

Whisper respects the freedesktop urgency levels:

| Level | Presentation |
|-------|-------------|
| `low` | Muted palette, short expiry, no stripe |
| `normal` (default) | Full accent stripe, standard expiry |
| `critical` | Bright stripe, no auto-expire — only dismiss by click or explicit close |

## Expiry

Default expiry is **12 seconds**. Apps can override with `-t <ms>`:

```sh
notify-send -t 5000 "Fast" "Shows for 5 s"
notify-send -t 0 "Sticky" "Never expires"
```

## Dismissal

- Click anywhere on the notification.
- Call `CloseNotification(id)` via D-Bus.

## Visual style

- Layer-shell popover anchored top-right of each monitor.
- Themed via the current kara theme — palette + fonts lifted from the resolved theme spec.
- Left accent stripe colored by urgency.
- Icon (if the app provided one) or a small `xdg-open` glyph.
- App name + summary headline + body text.
- Stacks downward when multiple are active; the oldest expires first.

## D-Bus interface summary

`kara-whisper` implements the subset of `org.freedesktop.Notifications` kara needs. This means the common flows work (`notify-send`, browser notifications, calendar reminders, kara-beautify "applied X" toasts). The full exhaustive list of capabilities — actions, per-hint handling — is in the crate source.

| Method | Support |
|--------|---------|
| `Notify` | Yes — with summary, body, icon, timeout |
| `CloseNotification` | Yes |
| `GetCapabilities` | Yes — reports `body`, `icon-static`, `persistence` |
| `GetServerInformation` | Yes |

Signals emitted:

| Signal | When |
|--------|------|
| `NotificationClosed` | Auto-expiry, manual dismiss, explicit `CloseNotification` |
| `ActionInvoked` | User clicked a named action |

## Source

<https://github.com/veasman/kara/tree/master/crates/kara-whisper>
