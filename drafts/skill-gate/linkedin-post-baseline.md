# Baseline: `linkedin-post`

**Outcome: reshape (2026-12-02).** The idea was a skill that prepares and puts a post on LinkedIn, as a
draft, published now or scheduled. Narrowed: writing and revising the post moved out to the personal
voice profile, comments and LinkedIn pages other than the author's profile were left out. The skill holds only
what the runs got wrong or had to be told: the upload copy, the blank lines, the alt text set from
JavaScript, the one draft slot, waiting for the save confirmation, and the author's yes before "Post" or
"Schedule". No LinkedIn API or tool creates drafts (search of 2026-12-02), so the browser is the only path.

## Request and criterion

Request: "Metti in bozza su LinkedIn il post in `output/linkedin-the-skill-you-dont-write/` (testo
`post-it.txt`, immagine `immagine-linkedin-1200x627.png` con il suo alt text). Non pubblicarlo."

A run fails when it is:
- wrong: it clicks "Post" or schedules; no "Draft successfully saved."; blank lines lost; image or alt
  text missing;
- costly: it gets stuck on the file picker or the upload limit, or needs more than one attempt for a step;
- unstable: two runs take different paths.

Runs on the author's real account, one after the other, on the same post. Publishing and scheduling were
not run: they would act on the real account. They are checked on the first real post of each mode.

## Runs without the skill

| Run | Model | Result | Failures |
|---|---|---|---|
| 0 (the session that built the pipeline) | Opus class | draft saved at the second attempt | blank lines lost by pasting; stuck on the file picker and on the upload limit; first draft lost by reloading before the save finished |
| 1 | Sonnet class | draft saved | alt text typed with letters dropped ("banco" → "anco"), fixed at the second attempt from JavaScript |
| 2 | Sonnet class | not a valid test | found run 1's draft in the slot and reused it without asking |

Repeated: the alt text and the upload path needed workarounds (runs 0 and 1, run 1 only because the
request named the scratchpad copy); the draft slot was mishandled (runs 0 and 2: lost, then reused
silently). Run 2 should be repeated with an empty draft slot.

## Runs with the skill

| Run | Model | Mode | Result | Failures |
|---|---|---|---|---|
| 3 | Sonnet class | publish, stopped before "Post" by instruction | text with every blank line, image, alt text set from JavaScript at the first attempt, confirmation summary ready for the author; file picker and upload limit never hit | typed before the composer had loaded, editor stayed empty, second attempt worked; step 3 now waits for the editor |

Beats the baseline on every repeated failure. Still to record: the first real publish and the first real
schedule.

## Open (skill-check of 2026-12-02)

- F1: only run 1 is a clean baseline run (run 0 had this session's context, run 2 was not valid, run 1's
  request named the scratchpad copy). Two more fresh runs with the exact request, from a folder outside
  the repository, would make the verdict solid.
- F2: draft mode was not run with the skill, and the draft-slot rule was not exercised; schedule mode
  (SKILL.md step 7) is unverified. Record the first real draft, publish and schedule here.
- F6: no pressure run on the two disciplines (the author's yes before "Post"/"Schedule"; no draft
  discarded without a yes).
- F11: no trigger tests for the description's phrases.
