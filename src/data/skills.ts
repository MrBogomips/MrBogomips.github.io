// The skills shown one by one under the stages of the AI page, by plugin and stage. bogoskills is a method that runs through the
// whole cycle, so each of its skills stands where it is used; those of bogostudio do separate jobs, each also installed alone.
// Of the other plugins only the plugin is in the catalog. `pnpm check:catalog` compares these lists with what is published.
export const SKILLS_BY_STAGE: Readonly<Record<string, Readonly<Record<string, readonly string[]>>>> = {
  bogoskills: {
    setup: ["optimize-agents-md"],
    plan: ["domain-research", "maieutic", "solution-shaping", "feasibility-trial", "work-plan"],
    herd: ["method-guide", "handoff", "pause", "done", "pr-status", "tldr"],
    make: ["work-execution", "root-cause"],
    learn: ["skill-new", "skill-check", "skill-audit", "skill-readme"],
  },
  bogostudio: {
    make: ["ghost-writer", "editorial-review", "gemini-translate", "gemini-web-research", "image-gen"],
  },
};

const DOCS = { en: "https://mrbogomips.github.io/skills/plugins/", it: "https://mrbogomips.github.io/skills/it/plugins/" } as const;

export const skillsAt = (stage: string, lang: "en" | "it"): readonly { readonly name: string; readonly href: string }[] =>
  Object.entries(SKILLS_BY_STAGE).flatMap(([plugin, stages]) => (stages[stage] ?? []).map((name) => ({ name, href: `${DOCS[lang]}${plugin}/${name}/` })));
