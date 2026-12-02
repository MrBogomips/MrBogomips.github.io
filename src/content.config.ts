import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

// One file per article and language: src/content/articles/<lang>/<slug>.md. The same slug in two
// languages is one article and its translation. `project` names the project ID.
// `emphasis` is the part of the title set in weight 900.
// `hero` is the article's illustration, a path relative to the file (../images/<slug>.<ext>), shown
// above the text; `heroAlt` describes it in the file's language and is required with it.
// `seoTitle` is the page's whole <title> (suffix included), for a title too long for the seo limit
// of 60 characters once " · MrBogomips" is added; the page itself still shows `title`.
export const collections = {
  articles: defineCollection({
    loader: glob({ pattern: "*/*.md", base: "./src/content/articles" }),
    schema: ({ image }) =>
      z
        .object({
          title: z.string(),
          description: z.string(),
          published: z.coerce.date(),
          updated: z.coerce.date().optional(),
          tags: z.array(z.string()).default([]),
          topic: z.string(),
          seoTitle: z.string().optional(),
          emphasis: z.string().optional(),
          project: z.string().optional(),
          hero: image().optional(),
          heroAlt: z.string().min(1).optional(),
        })
        .refine((data) => (data.hero === undefined) === (data.heroAlt === undefined), {
          message: "hero and heroAlt go together: give both or neither",
          path: ["heroAlt"],
        }),
  }),
};
