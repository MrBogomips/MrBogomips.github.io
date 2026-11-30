# mrbogomips.github.io

The personal site of MrBogomips, built with the MrBogomips web harness (Astro).
The previous Jekyll site is kept at the tag `jekyll-final`.

The pages and the content are prepared in the `prototype/blog` folder of the private web-platform
repository and copied here when they are published. `redirects.json` keeps the addresses that moved.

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
