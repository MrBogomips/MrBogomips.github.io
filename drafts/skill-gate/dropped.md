# Dropped skill ideas

One line per idea that the value gate dropped: the idea, the date, the models it was measured on, the
reason. A drop holds for those models; a new model or a new failure reopens it.

- `publish-article` (inbox draft → bilingual article, hero, checks, preview, PR) — 2026-12-02 — Sonnet
  class (2 runs), Opus class (1 run) — with `AGENTS.md` and `DoD.md` alone every run published in both
  languages, kept the author's text, refused to publish a photo as it was and stopped before the preview
  and the merge. The one repeated failure (title and description over the seo limits, caught only at the
  end of the build) went into `pnpm check:articles`; slug, topic and hero ratio, which varied, went into
  `AGENTS.md` as rules.
  Reopened 2026-12-08: written as `publish-article` at the author's request without the gate, after a
  session that failed on hero generation (backend picked without asking, retries) and on the draft's
  subtitle and horizontal rule; no baseline recorded.
- `editorial-quality` (tone rules, second editor, before and after, the author's approval) — 2026-12-26 — Opus class (2 runs),
  Sonnet class (1 run), asked to review the Italian of the About page — with `AGENTS.md` and `skills:editorial-review` every
  run called the second editor, kept facts, irony and first person, showed a before/after table with open questions, and
  waited for approval. Only the author's tone was unknown to them: it went into `AGENTS.md` as rules.
