// What a reader of the Projects page may look for: each name completes "I am looking for a way to…" and "Cerco qualcosa per…".
// Every project of projects.ts has one of them.
const PURPOSE_WORDS = {
  ready: { en: "set up the harness", it: "preparare l’harness" },
  lead: { en: "coordinate agents", it: "coordinare gli agenti" },
  work: { en: "get everyday work done", it: "lavorare ogni giorno" },
  improve: { en: "improve the skills", it: "migliorare le skill" },
  dotnet: { en: "build in .NET", it: "sviluppare in .NET" },
  fun: { en: "have fun", it: "divertirsi" },
} as const;

export type Purpose = keyof typeof PURPOSE_WORDS;

export const purposesIn = (lang: "en" | "it"): readonly { readonly id: string; readonly name: string }[] =>
  Object.entries(PURPOSE_WORDS).map(([id, words]) => ({ id, name: words[lang] }));
