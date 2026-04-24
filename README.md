# kara-docs

Documentation site for [**kara**](https://github.com/veasman/kara) — a Wayland desktop environment in Rust.

Live site: <https://veasman.github.io/kara-docs/>

Built with [Astro](https://astro.build/) + [Starlight](https://starlight.astro.build/), deployed to GitHub Pages on every push to `main`.

## Local dev

```sh
npm install
npm run dev        # localhost:4321
```

## Build

```sh
npm run build
npm run preview
```

Output goes to `./dist/`. The deploy workflow picks up `dist/` as the Pages artifact.

## Structure

```
src/
  content/
    docs/
      index.mdx                # landing page
      introduction/
      install/
      tour/
      configuration/
      theming/
      tools/
      hacking/
      faq.md
  styles/
    custom.css                 # palette, hero, cards, typography
public/
  favicon.svg
.github/workflows/
  deploy.yml                   # build + deploy to Pages
astro.config.mjs               # Starlight config + sidebar
```

## Content is sourced from the kara repo

The docs mirror the canonical source in the kara monorepo:

- `example/kara-gate.conf` — config reference (fields, comments)
- `example/kara-beautify.toml` — theme consumer opt-outs
- `themes/*/theme.toml` — built-in themes
- `crates/kara-toe/FORK_INFO.md` — terminal fork background
- Crate `main.rs` files — CLI flags for each tool

If you update a field in kara itself, update the corresponding page here.

## License

MIT, same as kara.
