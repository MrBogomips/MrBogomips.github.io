# mrbogomips.github.io

The personal blog of MrBogomips (`https://mrbogomips.github.io/`): an Astro site on the @mrbogomips web
harness packages (`@mrbogomips/theme`, `@mrbogomips/seo`, `@mrbogomips/components`). **This repository is
the source of the blog's content and pages.** The `prototype/blog` folder of the private `web-platform`
repository only seeded it: never copy content from there, and never treat it as more recent than this one.

- Session context: MRB-BLOG

## Commands

Run from the repository root.

```bash
pnpm install
pnpm build    # astro build; the seo integration runs the static checks and fails the build on them
pnpm dev      # development server, http://localhost:4321/, opened in Microsoft Edge
pnpm preview  # serves dist/ locally: the preview the author approves before every publication
pnpm check:articles   # article conventions the schema cannot express (scripts/check-articles.mjs)
pnpm exec mrbogomips-seo check:links dist --site blog
pnpm exec mrbogomips-seo check:browser dist --site blog   # accessibility in the four themes (Playwright)
pnpm exec mrbogomips-seo site-kit check                   # is the site-kit plugin installed?
```

The site's id in the governed-site registry is `blog` (`astro.config.mjs`).

## Articles

- One Markdown file per article and language: `src/content/articles/<lang>/<slug>.md`, with `<lang>` in
  `en`, `it`. The same file name in both folders is one article and its translation.
- **Every article has an English file.** The Italian pages are generated from the English list
  (`src/pages/it/articles/[slug].astro`): an Italian file without its English twin gets no page.
- The slug is English, kebab-case, shared by both languages, and never changes after publication (a
  change needs an entry in `redirects.json`). Take it from the English title, at most five words, and
  have the author confirm it before the first commit.
- Front matter: the schema in `src/content.config.ts` is the contract (`title`, `description`,
  `published`, `updated`, `tags`, `topic`, `emphasis`, `project`, `hero`, `heroAlt`). No `# H1` in the
  body: the layout renders `title`, with `emphasis` (a substring of the title) set in weight 900.
- The seo checks of the build limit the page `<title>` (`title` + ` · MrBogomips`) to 30–60 characters
  and `description` to 70–160; `pnpm check:articles` checks both early. When the author's title is longer,
  the author chooses between a shorter title and a `seoTitle` (the whole `<title>`, suffix included).
- `topic` is a short English label, the same in both languages; reuse one already in use when it fits.
- `tags` come from `src/data/tags.ts`; add a new tag there in the same change. `project` is an id from
  `src/data/projects.ts`. An article page never shows a project's mark: `src/components/ArticlePage.astro`
  does not pass the project to the layout, and must not start to.
- Hero image: one picture per article in `src/content/articles/images/<slug>.<ext>`, shared by both
  languages, referenced as `hero: ../images/<slug>.<ext>`, with `heroAlt` written in each file's language.
  Ratio 21:9, 1600 pixels wide, like `the-token-cartel.png` (`finish.mjs … --ratio 21:9 --width 1600`).
  It is drawn in the house style (comics, flat colour, the site's palette, dark ground) with the
  `site-kit:ds-images` skill; photographs and pictures in other styles are redrawn, not published as
  they are. Diagrams in the text are Mermaid, as that skill says.
- The author's own products, projects, plugins and skills named in an article are linked, in each
  language, at their first mention and in one format: the code name as a linked code span
  (`` [`skill-maker`](…) ``), even when the text abbreviates it (`ops-` becomes `ops-skills`). The link
  points straight to its docsite, in the article's language: the plugin's own site
  (`https://mrbogomips.github.io/<repo>/[it/]`) or its page on the skills site
  (`https://mrbogomips.github.io/skills/[it/]plugins/<plugin>/[<skill>/]`). Only when no docsite exists
  does it point to the GitHub repository (`https://github.com/MrBogomips/<repo>`, the names in the
  `claude-plugins` marketplace). Each link is checked to answer 200. What has neither stays unlinked and is listed for the author.
- Margin notes (`:::sidenote`, in the left margin) distil a quick memo where a strong concept first
  appears, and gather quick links where the text first names sources or the author's projects: one or
  two lines each, before the paragraph they accompany, the same notes in both languages.
- The sentences that carry the thesis or a critical warning are highlighted with `<mark>…</mark>`, the
  same ones in both languages, about one per section.
- Publishing an article is done when every item of `DoD.md` holds; nothing is pushed or merged before
  the author approves the local preview.
- A LinkedIn post that launches an article is prepared in `../output/linkedin-<slug>/` (text, image
  1200×627 cropped from the hero, alt text, and two comments, one link each: `Full article: <en url>`
  and `Versione italiana: <it url>`) and put on LinkedIn as a draft, published or scheduled with the
  project skill `linkedin-post`. The reference for the shape of the post is the one the author
  published: `../output/linkedin-harness-engineering-managing-the-genie/` (hook, thesis, the
  `In the article:` list with `- ` items, the line pointing to the comments, a closing question,
  hashtags).

## Project skills

New project skills go in `.claude/skills/<name>/` and pass the `skill-maker:skill-new` gate first; the
baseline of each goes in `drafts/skill-gate/<name>-baseline.md`, and dropped ideas in
`drafts/skill-gate/dropped.md`.

## Working documents

Layout for a documentation project:

| Location | Role | Git |
|---|---|---|
| `inbox/` | Incoming material (drafts, images) until it is evaluated; emptied once an article is published | gitignored |
| `drafts/` | Articles and pictures in progress that must survive the session | committed |
| `src/content/articles/` | **Authoritative**: the published articles and their images | committed |
| `docs/` | **Authoritative**: documentation about the site, if any is needed | committed |

There is no `outbox/`: an article is published when its pull request is merged on `master`. Generator
takes, prompts and other scratch go to the session scratchpad, never into the repository.

## Editorial rules

- The author's text is final unless the author asks for a revision: do not rewrite it. An editorial
  review, when asked, goes through `skills:editorial-review`.
- The reviewed copy and the editor's notes go to `drafts/`, never next to the article: the collection
  loads every `*/*.md` under `src/content/articles/`, so a copy there is built as a page. Delete them
  once the revision is applied to the article.
- Translations keep the author's register, irony and structure (headings, quotes, lists, emphasis).
  Code names (`skill-new`) and product names stay as they are.
- No AI attribution anywhere: articles, alt text, commits, pull requests.

## Git / PR Working Policy

- Worktree usage: disabled (topic branches in the main checkout)
- Worktree location: n/a
- Base branch: master
- Recorded on: 2026-12-02

Branches are `feature/<slug>` for articles and features, `fix/<slug>`, `chore/<slug>`. Merging on
`master` runs the `Site` workflow, which builds and deploys to GitHub Pages.

## The site-kit plugin

The `site-kit` Claude Code plugin (from the `web-platform` marketplace, declared in `.claude/settings.json`)
provides `ds-images`. Each checkout installs it once with `pnpm exec mrbogomips-seo site-kit install`,
then restarts the session.
