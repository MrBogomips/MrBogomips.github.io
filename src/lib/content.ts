// What the blog gives the theme (option `content`): its articles from the collection, its projects and stages from
// src/data/. Every page and the search read the same ones.
import { assertArticleTags } from "@mrbogomips/theme/catalog";
import type { LineArticle, LineContent } from "@mrbogomips/theme/line";
import { getCollection, render, type CollectionEntry } from "astro:content";
import { PROJECTS } from "../data/projects";
import { purposesIn } from "../data/purposes";
import { skillsAt } from "../data/skills";
import { STAGES } from "../data/stages";
import { TAGS } from "../data/tags";
import { TOPIC_HUES } from "../data/topics";
import { AI } from "./ai";
import { engravingOf } from "./engraving";
import { drawingOf } from "./figures";
import { asLang, LANGS, type Lang } from "./languages";
import { openingOf } from "./openings";

export type ArticleEntry = CollectionEntry<"articles">;

export const slugOf = ({ id }: ArticleEntry): string => id.slice(id.indexOf("/") + 1);

/** The theme gives every article an address in each language: both files must be there. */
function assertTranslated(entries: readonly ArticleEntry[]): void {
  const ids = new Set(entries.map(({ id }) => id));
  const missing = entries.flatMap((entry) => LANGS.map((lang) => `${lang}/${slugOf(entry)}`)).filter((id) => !ids.has(id));
  if (missing.length > 0) throw new Error(`Articles without a file in one language: ${[...new Set(missing)].join(", ")}`);
}

/** The articles of a language, the newest first. */
export async function articleEntries(lang: Lang): Promise<readonly ArticleEntry[]> {
  const all = await getCollection("articles");
  assertTranslated(all);
  assertArticleTags(all.map(({ id, data }) => ({ id, tags: data.tags })), TAGS);
  return all.filter(({ id }) => id.startsWith(`${lang}/`)).sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}

async function articleOf(entry: ArticleEntry, lang: Lang): Promise<LineArticle> {
  const { id, data, body = "" } = entry;
  const hue = TOPIC_HUES[data.topic];
  if (hue === undefined) throw new Error(`${id}: the topic "${data.topic}" has no hue in src/data/topics.ts`);
  if (data.project !== undefined && !PROJECTS.some((project) => project.id === data.project)) throw new Error(`${id}: unknown project "${data.project}"`);
  const { headings } = await render(entry);
  const slug = slugOf(entry);
  return {
    slug, hue, body,
    title: data.title, seoTitle: data.seoTitle, description: data.description, date: data.published, updated: data.updated, topic: data.topic, tags: data.tags, project: data.project,
    picture: engravingOf(id, body), opening: openingOf(slug, lang), headings: headings.map(({ text }) => text),
  };
}

async function contentIn(lang: Lang): Promise<LineContent> {
  const entries = await articleEntries(lang);
  return {
    articles: await Promise.all(entries.map((entry) => articleOf(entry, lang))),
    projects: PROJECTS.map((project) => ({ ...project, description: project.description[lang], drawing: drawingOf(project.id) })),
    tags: TAGS,
    purposes: purposesIn(lang),
    ai: AI[lang],
    stages: STAGES.map(({ id, scene, words }) => ({ id, scene, ...words[lang], skills: skillsAt(id, lang) })),
  };
}

export default (lang: string): Promise<LineContent> => contentIn(asLang(lang));
