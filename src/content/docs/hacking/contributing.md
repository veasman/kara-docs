---
title: Contributing
description: How to help.
---

kara is currently one person's project. Contributions are welcome, but the bar is pragmatic rather than formal.

## The short version

1. **Open an issue** or a draft PR early for anything non-trivial. I'd rather catch a design concern before you've spent a weekend on it.
2. **Keep tests green.** `make test` before pushing. Add tests for parser / theme / config surfaces — those are the places regressions hurt most.
3. **Match the existing code style.** Small modules, composable types, structured logging via `tracing`. Avoid `unwrap()` on anything that can plausibly fail in production.
4. **Smaller PRs are easier to merge** than large ones. One concern per PR.

## Where to dig in

- **Config parser** (`kara-config`) is the most contained surface — self-hosted tests, no smithay entanglement, easy to add a feature and pin it with a unit test.
- **Theme renderers** (`kara-theme/src/render/*.rs`) — each target renderer is about 100–200 lines. Easy to port kara's palette to a new tool (add a `hyprland.rs` target, a `dunst.rs` target, etc.) if kara grows new consumers.
- **Bar modules** (`kara-sight`) — adding a module is a focused change: new type, a tick frequency, a render pass. A nearly-mechanical template follows existing modules like `cpu.rs`, `memory.rs`.
- **Tools** — `kara-summon`, `kara-whisper`, `kara-glimpse`, `kara-veil` are each standalone binaries with their own `main.rs`. Self-contained enough to iterate on without touching the compositor.

## Style

- Module-per-concern. Prefer `src/foo.rs` + `src/bar.rs` to a 3000-line `lib.rs`.
- `tracing::info!` / `debug!` / `warn!` — not `println!`. The session journal picks them up via the usual routes.
- `anyhow::Result` at binary boundaries; `thiserror` for typed errors in libraries.
- No public macro DSLs that aren't load-bearing. Plain Rust is fine.

## Commit messages

Conventional-ish:

```
feat(gate): per-output workspace sync
fix(beautify): preserve foot transparency across OSC theme broadcasts
docs(config): clarify when-not-monitor precedence
```

Scope is the crate name (without `kara-` prefix). No need to go overboard, but something matching the spirit of recent commits. `git log --oneline` is the reference.

## Licensing

All contributions land under the monorepo's MIT license. By opening a PR, you're saying you're OK with that.

## Where to send things

- **Pull requests**: <https://github.com/veasman/kara/pulls>
- **Issues**: <https://github.com/veasman/kara/issues>
- **Documentation (this site)**: <https://github.com/veasman/kara-docs>

Documentation bugs / gaps are particularly welcome — new-user-path fit is hard to catch from inside.
