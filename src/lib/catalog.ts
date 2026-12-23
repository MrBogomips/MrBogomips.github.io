// Checks the catalog in the build: each problem names its project.
import type { CatalogProject } from "../data/projects";
import { loadRegistry } from "@mrbogomips/seo";
import registryData from "@mrbogomips/seo/registry/sites.json" with { type: "json" };

const MAX_HUE = 359;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const registry = loadRegistry(registryData);

function problemsOf(project: CatalogProject, all: readonly CatalogProject[], tags: ReadonlySet<string>, stages: ReadonlySet<string>): readonly string[] {
  const { id, hue } = project;
  const others = all.filter((other) => other !== project);
  const registered = registry.sites.find((site) => site.id === id);
  return [
    ...(SLUG.test(id) ? [] : ["its id is not a URL slug"]),
    ...(others.some((other) => other.id === id) ? ["its id is taken"] : []),
    ...(Number.isInteger(hue) && hue >= 0 && hue <= MAX_HUE ? [] : [`hue ${hue} is not a whole number from 0 to ${MAX_HUE}`]),
    ...others.filter((other) => other.hue === hue).map((other) => `hue ${hue} belongs to ${other.id}`),
    ...(registered && registered.hue !== hue ? [`hue ${hue} differs from its registry entry's, ${registered.hue}`] : []),
    ...project.tags.filter((tag) => !tags.has(tag)).map((tag) => `unknown tag "${tag}"`),
    ...project.stages.filter((stage) => !stages.has(stage)).map((stage) => `unknown stage "${stage}"`),
  ];
}

export function assertCatalog(projects: readonly CatalogProject[], tags: readonly string[], stages: readonly string[]): void {
  const [knownTags, knownStages] = [new Set(tags), new Set(stages)];
  const problems = projects.flatMap((project) => problemsOf(project, projects, knownTags, knownStages).map((problem) => `${project.id}: ${problem}`));
  if (problems.length > 0) throw new Error(`Invalid project catalog:\n${problems.join("\n")}`);
}
