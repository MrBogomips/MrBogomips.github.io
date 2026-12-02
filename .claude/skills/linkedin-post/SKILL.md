---
name: linkedin-post
description: >-
  Puts a ready LinkedIn post (a plain-text file, an image and its alt text) into the author's LinkedIn
  account through Chrome, in one of three modes: saved as a draft, published now, or scheduled for a
  date and time. Use when the author asks to put a post on LinkedIn: "mettilo in bozza su LinkedIn",
  "pubblicalo su LinkedIn", "programmalo su LinkedIn per <data>", "save it as a LinkedIn draft",
  "post it on LinkedIn", "schedule it on LinkedIn". Not for writing or revising the post text (the
  personal voice profile does that), not for comments or messages, and not for LinkedIn pages other
  than the author's own profile.
metadata:
  minimum-model: Sonnet class or above
---

# LinkedIn post

Needs a model of Sonnet class or above, the Chrome automation tools (`mcp__claude-in-chrome__*`) and the
author logged in to LinkedIn **in Chrome**: the automation does not reach Edge. On a less capable model,
or without them, say so and stop.

The input is the post folder, such as `../output/linkedin-<slug>/`: the text file (the post as plain
text), the image, and the alt text in the language of the post. The mode is `draft` unless the author says publish or
schedule; a schedule needs a date and a time from the author.

## Rules that hold in every mode

- **Publishing and scheduling are the author's call, every time.** Before clicking "Post" or
  "Schedule", show the author the mode, the first line of the text, the image file name and, for a
  schedule, the date and time, and wait for a yes in the chat. A yes for one post never covers another.
- **One draft slot.** LinkedIn keeps one draft, shown as "Draft: …" in the "Start a post" box. If it
  holds another post, stop and ask: open it, replace it, or stop. If it holds this post, open it and
  check its text, image and alt text against the post folder (steps 3 to 6) instead of typing it again;
  ask before replacing it. Never discard a draft without a yes.
- **Never open the native file picker**: nothing can drive it, and it blocks the session.

## Steps

1. **Upload copy.** Copy the image into this session's scratchpad: the upload tool accepts only files
   the session may read, and the post folder is not one of them.
2. **Open the composer.** In a new tab, go to `https://www.linkedin.com/feed/`, check the draft slot
   (rule above), then click "Start a post".
3. **Text.** Wait until the composer has loaded (its editor shows the placeholder), click the editor
   and enter the text with the `type` action, which keeps the blank lines; a paste collapses empty
   paragraphs. Then compare the editor's paragraphs (the children of `div.ProseMirror`) with the lines
   of the text file; restore a missing blank line by placing the caret at the end
   of the paragraph before it and pressing Return. Check again until they match.
4. **Image.** Click the media icon in the composer's toolbar: it opens the image editor. Find the file
   input (`find`, after the image editor has loaded) and give it the scratchpad copy with `file_upload`. If no
   file input appears, override `HTMLInputElement.prototype.click` from JavaScript so that a file input
   is attached to the page instead of opening the picker, click the media icon again, and use that input.
5. **Alt text.** Click "ALT", then set the textarea's value from JavaScript (the native `value` setter
   followed by an `input` event): the `type` action drops letters in this field. Read the field back and
   compare it with the source; if they differ, set the value again and read it back. Click "Add" only
   when they match, then "Next".
6. **Check the composer**: the paragraphs still match the text file and the image is attached. If
   something does not match, go back to step 3, 4 or 5 for it, then check again.
7. **Finish, by mode.**
   - `draft`: close the composer with its X and click "Save as draft". Wait until LinkedIn shows "Draft
     successfully saved." before any navigation or reload: leaving earlier loses the draft.
   - `publish`: after the author's yes, click "Post" and wait for the published post; give the author its
     address.
   - `schedule`: click the clock icon, set the date and time in the fields as LinkedIn shows them, and
     click "Confirm"; the "Post" button becomes "Schedule". After the author's yes, click "Schedule", then
     check that the "Scheduled" count in the clock panel went up by one.
8. **Report**: the mode and what LinkedIn confirmed (quote it). For a published or scheduled post,
   remind the author to add the first comment with the article link once the post is live; the skill
   does not post comments.
