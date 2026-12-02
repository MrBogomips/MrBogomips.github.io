// Page descriptions shared by the site's routes.
import { site } from "virtual:mrbogomips-seo/config";
import { createUrls, countWords, type Alternate, type PageMeta } from "@mrbogomips/seo";
import { getCollection, type CollectionEntry } from "astro:content";
import { PROJECTS } from "../data/projects";
import { TAGS, type Tag } from "../data/tags";
import { assertArticleTags, assertEnglishArticles, byTagNewestFirst, mixTagged, tagCounts, type ArticleSummaryWithTags } from "@mrbogomips/theme/catalog";

export { site };
export const urls = createUrls(site);

export type Article = CollectionEntry<"articles">;

export const langOf = (article: Article): string => article.id.split("/")[0]!;
export const slugOf = (article: Article): string => article.id.split("/")[1]!;

export const articlePath = (lang: string, slug: string): string => urls.localized(lang, `articles/${slug}/`);

async function publishedArticles() {
  const all = await getCollection("articles");
  assertEnglishArticles(all.map(({ id }) => id));
  assertArticleTags(all.map(({ id, data }) => ({ id, tags: data.tags })), TAGS);
  return all;
}

async function articlesInLanguage(lang: string) {
  return (await publishedArticles()).filter((article) => langOf(article) === lang);
}

export async function articles(lang: string): Promise<Article[]> {
  const all = await articlesInLanguage(lang);
  return all.sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}

/** Articles in the requested language with this tag, newest first. */
export async function articlesTagged(lang: "en" | "it", tag: Tag): Promise<Article[]> {
  const all = await articlesInLanguage(lang);
  const summaries = all.map((article) => ({ article, tags: article.data.tags, date: article.data.published }));
  return byTagNewestFirst(summaries, tag).map(({ article }) => article);
}

/** The rows of the home page: every article of a language. */
export async function articleSummaries(lang: string) {
  return (await articles(lang)).map((a) => ({
    href: site.basePath + articlePath(lang, slugOf(a)),
    title: a.data.title,
    summary: a.data.description,
    date: a.data.published,
    topic: a.data.topic,
    project: a.data.project,
  }));
}

/** The published source entries and their real URLs, before picking a language for a listing. */
export async function articleSummariesWithTags(): Promise<ArticleSummaryWithTags[]> {
  return (await publishedArticles()).flatMap((article) => {
    const lang = langOf(article);
    if (lang !== "en" && lang !== "it") return [];
    const slug = slugOf(article);
    const { data } = article;
    return [{
      slug,
      lang,
      href: site.basePath + articlePath(lang, slug),
      title: data.title,
      summary: data.description,
      date: data.published,
      tags: data.tags,
      project: data.project,
    }];
  });
}

export async function tagPaths(lang: "en" | "it") {
  const summaries = await articleSummariesWithTags();
  return Array.from(tagCounts(summaries, PROJECTS).keys(), (tag) => ({
    params: { tag },
    props: { tag, items: mixTagged(summaries, PROJECTS, tag, lang, site) },
  }));
}

/** Reading time in minutes, at 220 words a minute. */
export const readingMinutes = (article: Article): number => Math.max(1, Math.round(countWords(article.body ?? "") / 220));

/** The languages an article exists in, as alternates. */
export async function translationsOf(slug: string): Promise<Alternate[]> {
  const all = await getCollection("articles", (a) => slugOf(a) === slug);
  return all.map((a) => ({ lang: langOf(a), path: articlePath(langOf(a), slug) }));
}

/** The page of an article served in `lang`; a fallback when the article is not in that language. */
export async function articlePage(article: Article, lang: string): Promise<PageMeta> {
  const fallback = langOf(article) !== lang;
  return {
    path: articlePath(lang, slugOf(article)),
    lang,
    contentLang: langOf(article),
    kind: "article",
    title: article.data.title,
    seoTitle: article.data.seoTitle,
    description: article.data.description,
    fallback,
    alternates: fallback ? [] : await translationsOf(slugOf(article)),
    article: {
      published: article.data.published,
      modified: article.data.updated ?? article.data.published,
      tags: article.data.tags,
      wordCount: countWords(article.body ?? ""),
    },
  };
}

/** The page of a static route; `contentLang` is the language its text is written in. */
export function staticPage(pathname: string, contentLang: string, meta: Omit<PageMeta, "path" | "lang" | "contentLang" | "fallback">): PageMeta {
  const path = urls.pathOf(pathname);
  const { lang } = urls.localeOf(path);
  const fallback = lang !== contentLang;
  return { ...meta, path, lang, contentLang, fallback, alternates: fallback ? [] : meta.alternates };
}
