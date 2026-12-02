#!/usr/bin/env node
// Checks the article conventions of AGENTS.md that the content schema (src/content.config.ts) cannot
// express, because they span files: every article has an English file, slugs are kebab-case, tags exist
// in src/data/tags.ts, `emphasis` is part of the title, there is no H1 in the body, and a hero is the
// same image in both languages, exists on disk and has its alt text, and the page <title> and the
// description fit the seo package's limits, which otherwise fail the build only at its very end.
// Exits 1 and lists every problem.
// Usage: node scripts/check-articles.mjs   (from the repository root)
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const ARTICLES = "src/content/articles";
const LANGS = ["en", "it"];
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
// From @mrbogomips/seo (checks/rules/metadata.js): the page <title> is "<title> · MrBogomips".
const TITLE_SUFFIX = " · MrBogomips";
const TITLE_LENGTH = { min: 30, max: 60 };
const DESCRIPTION_LENGTH = { min: 70, max: 160 };

// The front matter is flat YAML: `key: value`, with quoted strings and inline [a, b] lists.
function frontMatter(text, file) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) throw new Error(`${file}: no front matter`);
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([A-Za-z]+):\s*(.*)$/);
    if (field) data[field[1]] = parseValue(field[2].trim());
  }
  return { data, body: text.slice(match[0].length) };
}

function parseValue(raw) {
  if (raw.startsWith("[") && raw.endsWith("]")) {
    return raw.slice(1, -1).split(",").map((item) => unquote(item.trim())).filter(Boolean);
  }
  return unquote(raw);
}

function unquote(raw) {
  const quoted = raw.match(/^(['"])([\s\S]*)\1$/);
  if (!quoted) return raw;
  return quoted[1] === "'" ? quoted[2].replace(/''/g, "'") : quoted[2].replace(/\\"/g, '"');
}

function knownTags() {
  const source = readFileSync("src/data/tags.ts", "utf8");
  const list = source.match(/TAGS\s*=\s*\[([\s\S]*?)\]/);
  if (!list) throw new Error("src/data/tags.ts: TAGS list not found");
  return new Set([...list[1].matchAll(/"([^"]+)"/g)].map((tag) => tag[1]));
}

function loadArticles() {
  const articles = new Map();
  for (const lang of LANGS) {
    const folder = join(ARTICLES, lang);
    if (!existsSync(folder)) continue;
    for (const name of readdirSync(folder).filter((file) => file.endsWith(".md"))) {
      const file = join(folder, name);
      const slug = name.slice(0, -3);
      const entry = articles.get(slug) ?? {};
      entry[lang] = { file, ...frontMatter(readFileSync(file, "utf8"), file) };
      articles.set(slug, entry);
    }
  }
  return articles;
}

function checkFile(article, tags, problems) {
  const { file, data, body } = article;
  for (const key of ["title", "description", "published", "topic"]) {
    if (!data[key]) problems.push(`${file}: missing ${key}`);
  }
  for (const tag of Array.isArray(data.tags) ? data.tags : []) {
    if (!tags.has(tag)) problems.push(`${file}: tag "${tag}" is not in src/data/tags.ts`);
  }
  const pageTitle = data.seoTitle ?? (data.title ? data.title + TITLE_SUFFIX : "");
  checkLength(file, data.seoTitle ? "seoTitle" : "page <title> (title + suffix)", pageTitle, TITLE_LENGTH, problems);
  checkLength(file, "description", data.description ?? "", DESCRIPTION_LENGTH, problems);
  if (data.emphasis && data.title && !data.title.includes(data.emphasis)) {
    problems.push(`${file}: emphasis "${data.emphasis}" is not part of the title`);
  }
  if (/^#\s/m.test(body.replace(/```[\s\S]*?```/g, ""))) {
    problems.push(`${file}: H1 in the body (the layout renders the title)`);
  }
  if (data.hero) {
    if (!data.heroAlt) problems.push(`${file}: hero without heroAlt`);
    if (!existsSync(resolve(dirname(file), data.hero))) problems.push(`${file}: hero ${data.hero} not found`);
  }
}

function checkLength(file, what, text, { min, max }, problems) {
  const length = [...text].length;
  if (text && (length < min || length > max)) {
    problems.push(`${file}: ${what} is ${length} characters, outside ${min}-${max}`);
  }
}

function checkArticle(slug, entry, tags, problems) {
  if (!SLUG.test(slug)) problems.push(`${slug}: the slug is not kebab-case`);
  if (!entry.en) problems.push(`${entry.it.file}: no English file, so no page is built (AGENTS.md)`);
  for (const lang of LANGS) if (entry[lang]) checkFile(entry[lang], tags, problems);
  if (entry.en && entry.it && entry.en.data.hero !== entry.it.data.hero) {
    problems.push(`${slug}: the hero differs between languages (${entry.en.data.hero} / ${entry.it.data.hero})`);
  }
}

function main() {
  const problems = [];
  const tags = knownTags();
  const articles = loadArticles();
  for (const [slug, entry] of articles) checkArticle(slug, entry, tags, problems);
  if (problems.length > 0) {
    console.error(problems.map((problem) => `✗ ${problem}`).join("\n"));
    console.error(`check-articles: ${problems.length} problem(s)`);
    process.exit(1);
  }
  console.log(`check-articles: ${articles.size} article(s) passed`);
}

try {
  main();
} catch (error) {
  console.error(`check-articles: ${error.message}`);
  process.exit(1);
}
