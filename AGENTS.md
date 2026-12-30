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
pnpm check:catalog    # every plugin of the marketplace and every single skill has its place (scripts/check-catalog.mjs; needs the network)
pnpm exec mrbogomips-seo check:links dist --site blog
pnpm exec mrbogomips-seo check:previews dist --site blog
pnpm exec mrbogomips-seo check:performance dist --site blog   # alone: nothing else running
pnpm exec mrbogomips-seo check:browser dist --site blog   # accessibility in light and dark (Playwright)
pnpm exec mrbogomips-seo site-kit check                   # is the site-kit plugin installed?
```

The site's id in the governed-site registry is `blog` (`astro.config.mjs`).

## The line design

The blog has the line design of the harness: one drawn line runs through the pages, and each project and each article is a
room with a colour of its own, in light and in dark. The pages are the theme's (`@mrbogomips/theme/line/*.astro`); this
repository gives them their content, and changes nothing of the look.

| File | What it holds |
|---|---|
| `src/lib/content.ts` | What every page and the search read: articles, projects, stages (option `content`) |
| `src/lib/home.ts`, `src/lib/ai.ts`, `src/lib/about.ts` | The words of the home, of the AI page and of the About page |
| `src/data/projects.ts` | The catalog: hue, kind, tags, stages, repository, documentation, description |
| `src/data/skills.ts` | The skills of `bogoskills` and `bogostudio`, by plugin and stage |
| `src/data/stages.ts`, `purposes.ts`, `tags.ts`, `topics.ts` | The way of working, what each project is for, the tags, the hue of each topic |
| `src/lib/figures.ts`, `turns.ts` | The drawing of each project, and how it acts out its idea |
| `src/lib/openings.ts` | The drawing at the top of an article, by slug |
| `src/data/documentation.json` | The pages of the docs sites, for the search. A build rewrites it from their `llms.txt`: commit it |

- A project has a hue no other project uses (the registry's, when it has a docs site of its own), the `owner/name` of its
  repository, its docsite when there is one, a figure and turns. `signature` belongs to Monads only.
- Every product that has to do with AI is classified: a new plugin of the marketplace enters the catalog in the same change
  that announces it, with its stages, its purpose and its description in both languages. A stage is where the product is
  used, never where one of its details points; the first one is its home. `pnpm check:catalog` finds what is missing; what
  the author keeps out for now is listed there with the reason.
- The skills of `bogoskills` and `bogostudio` stand one by one at their stages: `bogoskills` is a method that runs through
  the whole cycle, and most of its skills can also be installed alone; those of `bogostudio` do separate jobs. Of the
  other plugins only the plugin is in the catalog, and its description says that its skills work together.
- The home and the AI page speak as the author's YouTube channel does (`https://www.youtube.com/@MrBogomips`): simple and
  modest, no promotion. The title of the AI page says "costruire"; "sviluppo software" is fine in a text.
- The home, the AI and Projects pages, the descriptions of the projects and the summaries of the articles are impersonal:
  no "I", and in Italian no "tu". The articles and the About page speak in the first person.

## Articles

- One Markdown file per article and language: `src/content/articles/<lang>/<slug>.md` (`.mdx` with a drawn diagram), `<lang>` in
  `en`, `it`. The same file name in both folders is one article and its translation.
- **Every article has both files**: the build stops when one language is missing.
- The slug is English, kebab-case, shared by both languages, and never changes after publication (a
  change needs an entry in `redirects.json`). Take it from the English title, at most five words, and
  have the author confirm it before the first commit.
- Front matter: the schema in `src/content.config.ts` is the contract (`title`, `seoTitle`, `description`,
  `published`, `updated`, `tags`, `topic`, `project`). No `# H1` in the body: the page renders `title`,
  and `description` under it.
- The seo checks of the build limit the page `<title>` (`title` + ` · MrBogomips`) to 30–60 characters
  and `description` to 70–160; `pnpm check:articles` checks both early. When the author's title is longer,
  the author chooses between a shorter title and a `seoTitle` (the whole `<title>`, suffix included).
- `topic` is a short English label, the same in both languages; reuse one already in use when it fits. It gives the article
  the hue of its room: a new topic needs one in `src/data/topics.ts`, chosen by the author.
- `tags` come from `src/data/tags.ts`; add a new tag there in the same change. `project` is an id from
  `src/data/projects.ts`, whose page then lists the article.
- Picture: one steel engraving per article, 16:9, in `src/content/articles/images/<slug>.<ext>`, shared by both languages,
  drawn with the `site-kit:ds-images` skill in the colours of the article's room, with one yellow thing. It stands in the
  text, never in the opening, as an `:::engraving{yellow="x,y"}` block with its text alternative and a caption in the
  file's language; the lists take the picture from there. `yellow` is the centre of the yellow thing, as shares of the
  width and the height. Photographs and pictures in other styles are redrawn, not published as they are.
- Opening: an article may open on a drawing of its argument made with the line (`src/lib/openings.ts`, 1440×330 and
  600×330); without one it opens on a line that wanders.
- Diagrams in the text are made with `site-kit:ds-diagrams`, in Mermaid first, with the labels in the file's language. One
  that cannot be read on a phone is drawn: a component in `src/components/` on the theme's `line/Diagram.astro`, with a wide
  and a tall drawing and the labels of both languages, and the article's two files are `.mdx` to import it.
- The author's own products, projects, plugins and skills named in an article are linked, in each
  language, at their first mention and in one format: the code name as a linked code span
  (`` [`bogoskills`](…) ``), even when the text abbreviates it (`ops-` becomes `ops-skills`). The link
  points straight to its docsite, in the article's language: the plugin's own site
  (`https://mrbogomips.github.io/<repo>/[it/]`) or its page on the skills site
  (`https://mrbogomips.github.io/skills/[it/]plugins/<plugin>/[<skill>/]`). Only when no docsite exists
  does it point to the GitHub repository (`https://github.com/MrBogomips/<repo>`, the names in the
  `claude-plugins` marketplace). Each link is checked to answer 200. What has neither stays unlinked and is listed for the author.
- Margin notes (`:::sidenote`, in the margin beside the text) distil a quick memo where a strong concept first
  appears, and gather quick links where the text first names sources or the author's projects: one or
  two lines each, before the paragraph they accompany, the same notes in both languages.
- The sentences that carry the thesis or a critical warning are highlighted with `<mark>…</mark>`, the
  same ones in both languages, about one per section.
- Publishing an article is done when every item of `DoD.md` holds; nothing is pushed or merged before
  the author approves the local preview.
- A LinkedIn post that launches an article is prepared in `../output/linkedin-<slug>/` (text, image
  1200×627 cropped from the engraving, alt text, and two comments, one link each: `Full article: <en url>`
  and `Versione italiana: <it url>`) and put on LinkedIn as a draft, published or scheduled with the
  project skill `linkedin-post`. The reference for the shape of the post is the one the author
  published: `../output/linkedin-harness-engineering-managing-the-genie/` (hook, thesis, the
  `In the article:` list with `- ` items, the line pointing to the comments, a closing question,
  hashtags).

### Writing an article together

The order of the work when the author asks to write an article together. Each step waits for the author's approval, and the
questions are numbered so that the author can answer by number.

1. **Start.** The author types `/bogostudio:ghost-writer` at the start of a message: an agent cannot start that skill. Before the
   first questions, gather the facts: the product's documentation site, README and changelog, its video, the articles
   already published.
2. **Brief, material, outline**, one at a time, as the skill says. When the article is about a product of the author, read its
   documentation and link the pages that go deeper from the text; propose a closing section with the links to it.
3. **Italian draft** in `drafts/<slug>/it.md`, on the branch `feature/<slug>-article`, a few sections at a time, with
   the author's voice profile (`personal-voice:voice-write`). List what was filled in on the author's behalf and have it
   confirmed. No figures or claims on cost that were not measured; confidential cases carry no names and no screenshots.
4. **Reader test** on the accepted Italian text, by an agent that sees the text alone, until nothing stops the reader.
5. **Editorial review** of the Italian with `bogostudio:editorial-review` through `claude`, when the author asks for it: show the
   changes with a recommendation, apply what the author approves, delete the reviewed copy and the notes.
6. **English translation** of the approved Italian, with the same structure, highlights and notes, and the links to the
   English pages. Move both files to `src/content/articles/<lang>/<slug>.md` and take the draft out of `drafts/`.
7. **Engraving**: propose two scenes in words, each with its yellow thing; the author chooses one. Every engraving is made
   with the same model, so that they keep the same hand: `bogostudio:image-gen` with
   `--backend api --model gemini-nano-banana-2.1`. Each take is billed to the author's Gemini key: get the author's ok before
   the first one, three takes at most.
8. **Checks and preview**: the checks of `DoD.md`, then `pnpm build` and `pnpm preview` with both pages open in Microsoft
   Edge. The author sets the publication date and approves the preview before any push.

## Project skills

New project skills go in `.claude/skills/<name>/` and pass the `bogoskills:skill-new` gate first; the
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
  review, when asked, goes through `bogostudio:editorial-review`.
- Italian texts are dry, professional and simple: short sentences, common words, no slogans and no added jokes. The irony
  already in the author's text stays.
- "Costruire", never "sviluppare"; the noun "sviluppo software" is fine.
- A large headline is short and striking; the line under it explains.
- These rules go to the second editor in every review.
- The reviewed copy and the editor's notes go to `drafts/`, never next to the article: the collection
  loads every `*/*.md` and `*/*.mdx` under `src/content/articles/`, so a copy there is built as a page. Delete them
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
provides `ds-images` and `ds-diagrams`. Each checkout installs it once with `pnpm exec mrbogomips-seo site-kit install`,
then restarts the session.
