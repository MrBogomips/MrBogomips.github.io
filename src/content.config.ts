import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

// One file per article and language: src/content/articles/<lang>/<slug>.md. The same slug in two
// languages is one article and its translation. `product` names the registry entry of the product the
// article is about; `emphasis` is the part of the title set in weight 900.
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
      product: z.string().optional(),
    }),
  }),
  // The docs fixture's features page, built here too: one Markdown source, two kinds of site.
  features: defineCollection({
    loader: glob({ pattern: ["features.md", "it/features.md"], base: "./src/content/features" }),
    schema: z.object({ title: z.string(), description: z.string(), published: z.coerce.date() }),
  }),
};
