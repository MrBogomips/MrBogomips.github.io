import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

// One file per article and language: src/content/articles/<lang>/<slug>.md, or .mdx when it holds a drawn diagram. The same slug in the two languages is one
// article and its translation. `topic` gives the article its room (src/data/topics.ts), `project` names a project of the
// catalog. `seoTitle` is the page's whole <title>, suffix included, for a title over the seo limit of 60 characters once
// " · MrBogomips" is added; the page itself still shows `title`. The picture of the article is the `:::engraving` block
// of its text (src/lib/engraving.ts).
export const collections = {
  articles: defineCollection({
    loader: glob({ pattern: "*/*.{md,mdx}", base: "./src/content/articles" }),
    schema: z.strictObject({
      title: z.string(),
      seoTitle: z.string().optional(),
      description: z.string(),
      published: z.coerce.date(),
      updated: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      topic: z.string(),
      project: z.string().optional(),
    }),
  }),
};
