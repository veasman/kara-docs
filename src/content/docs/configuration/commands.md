---
title: Commands
description: Named commands you reference from keybinds via `spawn`.
---

The `commands { }` block defines reusable, named commands. Each entry is `name "command"`. The command is parsed into argv — **no shell expansion**, no quoting pitfalls, no `$VAR` expansion at call time.

## Form

```conf
commands {
    terminal "$terminal"
    file-explorer "$terminal --app-id=yazi yazi"

    vol-up   "wpctl set-volume -l 1.5 @DEFAULT_AUDIO_SINK@ 5%+"
    vol-down "wpctl set-volume @DEFAULT_AUDIO_SINK@ 5%-"
    vol-mute "wpctl set-mute @DEFAULT_AUDIO_SINK@ toggle"

    bright-up   "brightnessctl set +10%"
    bright-down "brightnessctl set 10%-"

    media-play "playerctl play-pause"
    media-next "playerctl next"
    media-prev "playerctl previous"
}
```

`$terminal` is a config-level [variable](/kara-docs/configuration/variables/) — expanded at parse time.

## Use from a bind

```conf
binds {
    "mod+Return"            spawn "terminal"
    "mod+e"                 spawn "file-explorer"
    "XF86AudioRaiseVolume"  spawn "vol-up"
    "XF86AudioLowerVolume"  spawn "vol-down"
    "XF86AudioMute"         spawn "vol-mute"
}
```

## `spawn` vs `exec`

- `spawn "name"` → lookup named command, argv split, direct exec. No shell.
- `exec "raw command"` → `/bin/sh -c "raw command"`. Shell pipes, `&&`, `$VAR` all work.

Put reusable invocations in `commands { }`, reference them with `spawn`. Use `exec` for one-liners and anything that actually wants the shell.

## Argv splitting

Commands are tokenized by whitespace with quoting respected:

```conf
commands {
    # three argv entries: ["kara-toe-client", "--app-id=notes", "nvim"]
    notes "kara-toe-client --app-id=notes nvim"

    # with spaces inside a single arg — use double quotes
    greet 'sh -c "echo hello world | wl-copy"'
}
```

For anything you'd need complex shell pipes in, drop into `exec`.
