import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

// One file per article and language: src/content/articles/<lang>/<slug>.md. The same slug in two
// languages is one article and its translation. `project` names the project ID.
// `emphasis` is the part of the title set in weight 900.
export const collections = {
  articles: defineCollection({
    loader: glob({ pattern: "*/*.md", base: "./src/content/articles" }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      published: z.coerce.date(),
      updated: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      topic: z.string(),
      emphasis: z.string().optional(),
      project: z.string().optional(),
    }),
  }),
};
