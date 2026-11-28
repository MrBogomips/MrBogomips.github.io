import type { Stage } from "@mrbogomips/theme/catalog";

export const STAGES: readonly Stage[] = [
  {
    id: "equip",
    title: { en: "Equip", it: "Attrezzare" },
    text: {
      en: "Two commands and the whole shelf is yours.",
      it: "Due comandi e hai tutta la raccolta pronta.",
    },
  },
  {
    id: "setup",
    title: { en: "Set up", it: "Configurare" },
    text: {
      en: "Give the repo its own agents, skills, and orchestrator before the first task.",
      it: "Dai al repository agenti, skill e un orchestratore prima del primo task.",
    },
  },
  {
    id: "herd",
    title: { en: "Herd", it: "Coordinare" },
    text: {
      en: "More agents than tabs: name them, color them, queue the ones waiting for you.",
      it: "Più agenti che tab: dai loro un nome, un colore e metti in coda quelli che ti aspettano.",
    },
  },
  {
    id: "route",
    title: { en: "Route", it: "Assegnare" },
    text: {
      en: "The right model for each task, and sometimes the model is the command.",
      it: "Il modello giusto per ogni task. A volte il nome del modello è il comando.",
    },
  },
  {
    id: "make",
    title: { en: "Make", it: "Creare" },
    text: {
      en: "Hand off, draw, document, and write in your own voice.",
      it: "Passa il task, disegna, documenta e scrivi con la tua voce.",
    },
  },
  {
    id: "learn",
    title: { en: "Learn", it: "Imparare" },
    text: {
      en: "Trace rework back to its cause and fix the harness, not the symptom.",
      it: "Risali alle cause del lavoro rifatto e correggi l'harness alla radice.",
    },
  },
];
