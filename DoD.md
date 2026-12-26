# Definition of Done

## Requirements

- [ ] Article conventions hold (both languages, slug, tags, topic, no H1, engraving with its text alternative and caption, title and description lengths): `pnpm check:articles`
- [ ] Every plugin and every single skill is classified: `pnpm check:catalog`
- [ ] The site builds and its static checks pass: `pnpm build`
- [ ] Links in the build resolve: `pnpm exec mrbogomips-seo check:links dist --site blog`
- [ ] When an article is added or changed:
  - [ ] the English and Italian files are both present and say the same thing
  - [ ] the author's text is unchanged, unless the author asked for a revision
  - [ ] the author's products, projects, plugins and skills named in the text are linked (`AGENTS.md`)
  - [ ] the key and critical sentences are highlighted, the same in both languages (`AGENTS.md`)
  - [ ] margin notes distil the strong concepts and gather quick links, the same in both languages (`AGENTS.md`)
  - [ ] `published` is the publication date, and `updated` is set when a published article changed in substance
  - [ ] `description` reads well as a search result and a social preview in its language
  - [ ] the engraving is drawn with `site-kit:ds-images` in the colours of the article's room, with one yellow thing where `yellow` says
  - [ ] its text alternative and its caption fit the final picture, in each file's language
  - [ ] local preview of the static build (`pnpm build`, then `pnpm preview`) opened in Microsoft Edge on `/articles/<slug>/` and `/it/articles/<slug>/`
  - [ ] the author approved that local preview before the merge into `master`
  - [ ] the material of the article is gone from `inbox/`
- [ ] When pages, components or styles changed:
  - [ ] accessibility passes in light and dark: `pnpm exec mrbogomips-seo check:browser dist --site blog`
  - [ ] every kind of page looked at on a phone, a tablet and a desktop, in both themes and languages
- [ ] No AI attribution in articles, alt text, commits or the pull request
- [ ] Pull request merged into `master`
- [ ] The `Site` workflow of the merge commit is green, so the change is live

## On Done

- Remove from `inbox/` the draft and the images of the published article; leave the rest of `inbox/` alone.
- Merge approved pull requests: no
