#!/usr/bin/env node
// Compares the catalog with what is published: every plugin of the marketplace is a project of src/data/projects.ts with at
// least one stage, and every skill of the plugins of src/data/skills.ts stands at one stage there. It also finds the
// plugins and skills of the blog that are no longer published. Exits 1 and lists every problem.
// Usage: node scripts/check-catalog.mjs   (from the repository root; reads GitHub)
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const MARKETPLACE = "https://raw.githubusercontent.com/MrBogomips/claude-plugins/HEAD/.claude-plugin/marketplace.json";
const CONTENTS = "https://api.github.com/repos/MrBogomips/skills/contents/";
/** The plugins whose skills are shown one by one, and the folder of each. */
const SKILL_FOLDERS = { bogoskills: "skills", bogostudio: "bogostudio/skills" };
/** What the author keeps out of the catalog for now, with the reason. */
const LEFT_OUT = new Map([["filierai", "in early development (2026-12-26)"]]);

async function readJson(url) {
  const response = await fetch(url, { headers: { "user-agent": "check-catalog" }, signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.json();
}

const load = (file) => import(pathToFileURL(resolve(file)).href);

export function catalogProblems({ published, skills, projects, stages, skillsByStage }) {
  const plugins = projects.filter(({ install }) => install?.endsWith("@mrbogomips")).map(({ id }) => id);
  const wanted = published.filter((name) => !LEFT_OUT.has(name));
  return [
    ...wanted.filter((name) => !projects.some(({ id }) => id === name)).map((name) => `plugin "${name}" is in the marketplace and not in src/data/projects.ts`),
    ...projects.filter(({ id, stages: at }) => wanted.includes(id) && at.length === 0).map(({ id }) => `plugin "${id}" has no stage`),
    ...plugins.filter((id) => id !== "claude-plugins" && !published.includes(id)).map((id) => `plugin "${id}" is in the catalog and not in the marketplace`),
    ...Object.keys(skillsByStage).filter((plugin) => !(plugin in skills)).map((plugin) => `src/data/skills.ts names the plugin "${plugin}", which has no folder in scripts/check-catalog.mjs`),
    ...Object.entries(skills).flatMap(([plugin, names]) => skillProblems(plugin, names, skillsByStage[plugin] ?? {}, stages)),
  ];
}

function skillProblems(plugin, published, byStage, stages) {
  const placed = Object.values(byStage).flat();
  return [
    ...published.filter((name) => !placed.includes(name)).map((name) => `skill "${plugin}:${name}" has no stage in src/data/skills.ts`),
    ...placed.filter((name) => !published.includes(name)).map((name) => `skill "${plugin}:${name}" of src/data/skills.ts is not published`),
    ...placed.filter((name, i) => placed.indexOf(name) !== i).map((name) => `skill "${plugin}:${name}" stands at two stages`),
    ...Object.keys(byStage).filter((id) => !stages.some((stage) => stage.id === id)).map((id) => `src/data/skills.ts names an unknown stage "${id}"`),
  ];
}

async function publishedSkills() {
  const entries = await Promise.all(Object.entries(SKILL_FOLDERS).map(async ([plugin, folder]) => {
    const contents = await readJson(CONTENTS + folder);
    return [plugin, contents.filter(({ type }) => type === "dir").map(({ name }) => name)];
  }));
  return Object.fromEntries(entries);
}

async function main() {
  const [marketplace, skills, { PROJECTS }, { STAGES }, { SKILLS_BY_STAGE }] = await Promise.all([
    readJson(MARKETPLACE), publishedSkills(), load("src/data/projects.ts"), load("src/data/stages.ts"), load("src/data/skills.ts"),
  ]);
  const problems = catalogProblems({
    published: marketplace.plugins.map(({ name }) => name), skills,
    projects: PROJECTS, stages: STAGES, skillsByStage: SKILLS_BY_STAGE,
  });
  for (const [name, reason] of LEFT_OUT) console.log(`check-catalog: "${name}" left out: ${reason}`);
  if (problems.length > 0) throw new Error(problems.join("\n"));
  console.log(`check-catalog: ${marketplace.plugins.length} plugins and ${Object.values(skills).flat().length} skills checked`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(`check-catalog:\n${error.message}`);
    process.exitCode = 1;
  });
}
