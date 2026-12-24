// The way of working with coding agents, in order: the lap of the AI page. `scene` is the project whose drawing stands
// for the stage.
import type { LineStage } from "@mrbogomips/theme/line";

type Words = Pick<LineStage, "name" | "gloss" | "text">;

interface Stage extends Pick<LineStage, "id" | "scene"> {
  readonly words: Readonly<Record<"en" | "it", Words>>;
}

export const STAGES: readonly Stage[] = [
  {
    id: "equip", scene: "claude-plugins",
    words: {
      en: { name: "Equip", gloss: "the agents", text: "Two commands and the whole shelf is yours." },
      it: { name: "Attrezzare", gloss: "gli agenti", text: "Due comandi e hai tutta la raccolta pronta." },
    },
  },
  {
    id: "setup", scene: "harness-maker",
    words: {
      en: { name: "Set up", gloss: "the repository", text: "Give the repo its own agents, skills, and orchestrator before the first task." },
      it: { name: "Configurare", gloss: "il repository", text: "Dai al repository agenti, skill e un orchestratore prima del primo task." },
    },
  },
  {
    id: "herd", scene: "herdr-tools",
    words: {
      en: { name: "Herd", gloss: "the sessions", text: "More agents than tabs: name them, color them, queue the ones waiting for you." },
      it: { name: "Coordinare", gloss: "le sessioni", text: "Più agenti che tab: dai loro un nome, un colore e metti in coda quelli che ti aspettano." },
    },
  },
  {
    id: "route", scene: "model-router",
    words: {
      en: { name: "Route", gloss: "to the right model", text: "The right model for each task, and sometimes the model is the command." },
      it: { name: "Assegnare", gloss: "al modello giusto", text: "Il modello giusto per ogni task. A volte il nome del modello è il comando." },
    },
  },
  {
    id: "make", scene: "artifacts",
    words: {
      en: { name: "Make", gloss: "the work itself", text: "Hand off, draw, document, and write in your own voice." },
      it: { name: "Creare", gloss: "quello che serve", text: "Passa il task, disegna, documenta e scrivi con la tua voce." },
    },
  },
  {
    id: "learn", scene: "kaizen",
    words: {
      en: { name: "Learn", gloss: "from the rework", text: "Trace rework back to its cause and fix the harness, not the symptom." },
      it: { name: "Imparare", gloss: "dal lavoro rifatto", text: "Risali alle cause del lavoro rifatto e correggi l’harness alla radice." },
    },
  },
];
