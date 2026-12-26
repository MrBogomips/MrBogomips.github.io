// The skills of the plugin "skills" by stage: the only plugin whose skills are made to be chosen and installed one by one.
// The skills of the other plugins work together, so only the plugin is in the catalog.
export const SKILLS_BY_STAGE: Readonly<Record<string, readonly string[]>> = {
  setup: ["optimize-agents-md"],
  plan: ["maieutic", "solution-shaping"],
  herd: ["handoff", "pause", "done", "pr-status", "tldr"],
  make: ["ghost-writer", "editorial-review", "gemini-translate", "gemini-web-research", "image-gen"],
};

const DOCS = { en: "https://mrbogomips.github.io/skills/plugins/skills/", it: "https://mrbogomips.github.io/skills/it/plugins/skills/" } as const;

export const skillsAt = (stage: string, lang: "en" | "it"): readonly { readonly name: string; readonly href: string }[] =>
  (SKILLS_BY_STAGE[stage] ?? []).map((name) => ({ name, href: `${DOCS[lang]}${name}/` }));
