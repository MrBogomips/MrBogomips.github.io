// Page descriptions shared by the fixture's routes.
import { site } from "virtual:mrbogomips-seo/config";
import { createUrls, countWords, type Alternate, type PageMeta } from "@mrbogomips/seo";
import { getCollection, type CollectionEntry } from "astro:content";

export { site };
export const urls = createUrls(site);

export type Article = CollectionEntry<"articles">;

export const langOf = (article: Article): string => article.id.split("/")[0]!;
export const slugOf = (article: Article): string => article.id.split("/")[1]!;

export const articlePath = (lang: string, slug: string): string => urls.localized(lang, `articles/${slug}/`);

export async function articles(lang: string): Promise<Article[]> {
  const all = await getCollection("articles", (a) => langOf(a) === lang);
  return all.sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}

/** The rows of the home and project pages: every article of a language. */
export async function articleSummaries(lang: string) {
  return (await articles(lang)).map((a) => ({
    href: site.basePath + articlePath(lang, slugOf(a)),
    title: a.data.title,
    summary: a.data.description,
    date: a.data.published,
    topic: a.data.topic,
    product: a.data.product,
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
