# mrbogomips.github.io

The personal site of MrBogomips, built with the MrBogomips web harness (Astro).
The previous Jekyll site is kept at the tag `jekyll-final`.

This repository is the source of the blog's pages and articles: the `prototype/blog` folder of the
private web-platform repository only seeded it. `redirects.json` keeps the addresses that moved.

## Publishing an article

An article is one Markdown file per language in `src/content/articles/<lang>/<slug>.md` (English and
Italian, same slug), with its hero image in `src/content/articles/images/`. The conventions are in
`AGENTS.md`, the checklist every publication meets is `DoD.md`. Before the merge on `master`:

```bash
pnpm check:articles   # conventions the content schema cannot express
pnpm build            # build and static checks
pnpm preview          # local preview of the static build
```

Merging on `master` deploys the site to GitHub Pages.

## The site-kit plugin

The repository requires the `site-kit` Claude Code plugin (it draws the site's images). The declaration is
committed in `.claude/settings.json` at the repository root: the `web-platform` marketplace, the plugin enabled,
and a SessionStart hook that checks it is installed. `check:static` fails with the rule `site-kit-declaration`
while the declaration is incomplete. Each checkout installs the plugin once, from the repository root, then
restarts the session:

```bash
pnpm exec mrbogomips-seo site-kit install   # reads github.com/MrBogomips/web-platform
pnpm exec mrbogomips-seo site-kit setup     # writes or completes the declaration; a repeat run changes nothing
```
