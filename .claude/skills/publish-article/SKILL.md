---
name: publish-article
description: >-
  Takes a new article from inbox/ to a pull request on this blog: reads what the inbox holds, turns the
  draft into the English and Italian article files, prepares the prompt of its engraving and lets the author
  choose how the picture is made, places the finished picture, opens the static preview in Edge for the
  author's review and, after the author's approval, publishes through a pull request. Use when the
  author asks to publish the article in inbox: "pubblica l'articolo in inbox", "in inbox c'è un nuovo
  articolo da pubblicare", "publish the inbox article". Not for revising an article already published,
  not for the LinkedIn post (linkedin-post), and not for drawing pictures on its own initiative.
disable-model-invocation: true
metadata:
  minimum-model: Sonnet class or above
---

# Publish an article from inbox

Needs a model of Sonnet class or above; on a less capable one, say so before going on. `AGENTS.md`
(articles, editorial rules, working documents) and `DoD.md` hold; these steps add only what runs got
wrong without them. Speak to the author in the author's language.

## 1. Inbox

List `inbox/` and say what is there: the draft (its language, title, front matter), images, notes. Never
delete or move the inbox material before the merge: it is gitignored, so it is the only copy of the
author's original. Create `feature/<working-slug>` from `origin/master`, not from the branch you are on,
and run `pnpm install`.

## 2. Editorial review and the author's notes

Only when the author asks for it, through `bogostudio:editorial-review` with the copy and the notes in
`drafts/`. Diff the reviewed copy against the inbox original (links, numbers, code names, headings,
bold) before using it, and relay the editor's queries. Later notes from the author are applied to both
languages as the author worded them; a passage you had to write yourself from a note is pointed out
for rereading.

## 3. The article files

- Convert the draft's front matter to the schema of `src/content.config.ts`: `date` becomes
  `published`, the draft's `slug` key goes, tags map to `src/data/tags.ts`, `topic` reuses one in use,
  `project` is an id from `src/data/projects.ts`. A new topic needs the hue of its room in `src/data/topics.ts`, the author's
  choice.
- The body starts with the text, like the other articles: drop the H1, and drop an italic subtitle and
  the horizontal rule under it (the page shows `description` under the title: the subtitle usually belongs there).
- The slug is English, at most five words, taken from the final English title, and confirmed by the
  author before the first commit; a title change before then renames the slug, the files and the image.
- Translate from the revised text, never from the original. Offer the author three options when the
  English title is not a plain fit, each within the length limit.
- Link every product, project, plugin or skill of the author the text names (docsite first), mark the
  key and critical sentences and add the margin notes, as `AGENTS.md` says, in both languages, before the preview; list for the author
  the names that have no page.
- Run `pnpm check:articles` as soon as both files exist. A title or description outside its limits is
  the author's call (shorter text, the author's subtitle, or `seoTitle`): propose, do not trim silently.

## 4. The engraving: the author chooses how

1. Run `site-kit:ds-images` step 2 (identity) with the hue of the article's topic, and fill its engraving prompt. Save the
   prompt in the session scratchpad and show it whole in the reply, in a code block the author can paste.
2. Ask how to make it: the author generates it by hand (and says where the file is), or names a
   backend of `bogostudio:image-gen`. Never pick a backend yourself: each one can be misconfigured, out of
   credit or out of capacity, and some bill the author's key.
3. On a failed or blocked generation, report the error and stop; no retries the author did not ask
   for. A content-filter block usually comes from a reference image with a face or from restraint words
   (straps, cage, held): reword the scene, keep the palette.
4. When the author wants options, produce distinct compositions in one go and let the author pick.

## 5. Place the picture

Finish it as `site-kit:ds-images` section 3 says, into `src/content/articles/images/<slug>.png`, then look at the result.
Put it in the text of both files as an `:::engraving` block, with the centre of the yellow thing from the report, and
write its text alternative and its caption in each language from what the picture shows.

## 6. Local review

`pnpm check:articles`, `pnpm build`, `pnpm exec mrbogomips-seo check:links dist --site blog`. Start
`pnpm preview` in the background, read the port it printed (4321 may be taken), check both
`/articles/<slug>/` and `/it/articles/<slug>/` answer 200, and open them in Microsoft Edge. After every
change, rebuild: the preview serves `dist/`.

End the turn with the open decisions in one list (slug, title and description choices, editor queries,
the picture) and the question whether the preview is approved.

## 7. Publish, after the author's approval

Only on an explicit approval of the preview: commit (conventional message, no AI attribution), push,
open the pull request, then follow `DoD.md` to the end. Do not merge unless the author asks.
