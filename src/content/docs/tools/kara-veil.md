---
title: kara-veil
description: The screen lock. Uses ext-session-lock-v1 for real crash-resilient locking.
---

`kara-veil` is the screen lock client. It uses the [`ext-session-lock-v1`](https://wayland.app/protocols/ext-session-lock-v1) Wayland protocol.

## Why ext-session-lock-v1

ext-session-lock-v1 is the real lock protocol, not a layer-shell imitation:

- The compositor **stops rendering every normal surface** while the lock is up — no windows, no bar, no wallpaper visible.
- **All input is contained** to the lock's surfaces.
- **If `kara-veil` crashes, the session stays locked.** The compositor keeps rendering black frames until another lock client takes over.

This is the security posture you actually want for a screen lock — not "oh no, my lock screen just segfaulted and now my desktop is unlocked."

## Launch

From a keybind:

```conf
binds {
    "mod+Shift+x" lock
}
```

`lock` is a first-class kara-gate action — it requests the lock through the protocol, then spawns `kara-veil` to paint the UI on each output.

You can also run it directly:

```sh
kara-veil
```

(…but the `lock` action is preferred because it goes through the compositor's permission gate.)

## Authentication

`kara-veil` authenticates against **local PAM** at runtime — it `dlopen`s `libpam.so` and runs the same PAM stack `login` / `sudo` use. Username is picked up from `$USER` / `getlogin()`.

The password buffer is zeroed (via the `zeroize` crate) immediately after the PAM call returns, so it doesn't linger in process memory.

## Multi-monitor

`kara-veil` paints **one lock surface per output**. All of them lock; typing is picked up from whichever you're focused on. All outputs show the themed lock UI and a password entry.

## Theming

The lock UI uses the resolved kara theme — palette, fonts, wallpaper (if any). If the kara-beautify daemon isn't running, it falls back to a dark default palette.

## Cancellation

`Esc` clears the password field. There's no "cancel the lock" — once it's up, it stays until PAM authenticates.

## Source

<https://github.com/veasman/kara/tree/master/crates/kara-veil>
