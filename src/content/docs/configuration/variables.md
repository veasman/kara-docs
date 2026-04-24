---
title: Variables
description: $name expansion in kara-gate.conf.
---

Top-level variables are one-line assignments of the form:

```conf
$name = value
```

They can appear anywhere at the top level (outside a block). Once declared, `$name` expands anywhere in the rest of the file — inside strings, as block values, inside `commands { }` argv, inside `binds { }` action args, everywhere.

## Example

```conf
$terminal = kara-toe-client
$browser  = floorp
$ws_main  = 1
$ws_chat  = 8

commands {
    terminal "$terminal"
    browser  "$browser"
}

rules {
    workspace $ws_chat app_id "Slack"
}

binds {
    "mod+Return" spawn "terminal"
    "mod+b"      spawn "browser"
}
```

## Rules

- Variables are **textual substitution**, done at parse time. There are no types — `$ws_main` above expands to `1` whether it's used as a number or inside a string.
- Variables must be declared before the first point they're used. Forward references aren't resolved.
- Redefining a variable later in the file shadows the earlier value for everything below that point.
- Values may themselves reference earlier variables:

```conf
$user = charlton
$home = /home/$user
```

## Environment variables

`$NAME` in a config value is **not** a shell variable lookup — it's a kara-config variable. If you want the environment, explicitly pick it up via `commands`:

```conf
commands {
    # shell-expanded at spawn time
    open-notes "sh -c 'kara-toe-client nvim $HOME/notes.md'"
}
```

Or set what you need in the [`environment { }`](/kara-docs/configuration/environment/) block first.
