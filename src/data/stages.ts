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
      en: { name: "Equip", gloss: "the agents", text: "The claude-plugins marketplace collects the cycle's plugins for coding agents. Adding it makes them available to install." },
      it: { name: "Attrezzare", gloss: "gli agenti", text: "Il marketplace claude-plugins raccoglie i plugin del ciclo per i coding agent. Una volta aggiunto, li rende disponibili per l’installazione." },
    },
  },
  {
    id: "setup", scene: "harness-maker",
    words: {
      en: { name: "Set up", gloss: "the repository", text: "Before the first task, harness-maker gives the repository its own agents, skills, and orchestrator." },
      it: { name: "Configurare", gloss: "il repository", text: "Prima del primo task, harness-maker dota il repository di agenti, skill e un orchestratore dedicati." },
    },
  },
  {
    id: "plan", scene: "askstage",
    words: {
      en: { name: "Design", gloss: "before building", text: "Tools for thinking with the agent. With bogoskills, solution-shaping defines the solution level by level, maieutic tests it with questions, and work-plan turns it into a short plan. AskStage shows the questions in the browser." },
      it: { name: "Progettare", gloss: "prima di costruire", text: "Strumenti per ragionare con l’agente. In bogoskills, solution-shaping definisce la soluzione per livelli, maieutic la mette alla prova con domande e work-plan ne ricava un piano breve. AskStage mostra le domande nel browser." },
    },
  },
  {
    id: "herd", scene: "herdr-tools",
    words: {
      en: { name: "Herd", gloss: "sessions and models", text: "When many sessions are open, these tools distinguish them by name and color, show which agents are waiting, and assign each task the right model." },
      it: { name: "Coordinare", gloss: "sessioni e modelli", text: "Quando le sessioni aperte sono molte, questi strumenti le distinguono per nome e colore, segnalano gli agenti in attesa e assegnano a ogni task il modello adatto." },
    },
  },
  {
    id: "make", scene: "artifacts",
    words: {
      en: { name: "Make", gloss: "the work itself", text: "Plugins and skills to write code, documentation, and prose; draw diagrams; and generate images. zsh-claude-oneshot runs a quick prompt from the shell without opening a session." },
      it: { name: "Creare", gloss: "quello che serve", text: "Plugin e skill per scrivere codice, documentazione e testi, disegnare diagrammi e generare immagini. zsh-claude-oneshot esegue un prompt veloce dalla shell, senza aprire una sessione." },
    },
  },
  {
    id: "learn", scene: "kaizen",
    words: {
      en: { name: "Learn", gloss: "from the rework", text: "kaizen reviews the session, traces rework to its causes, and proposes corrections to the harness. It does not apply them on its own. Every change needs approval. Before a new skill is written, skill-new checks that it is needed." },
      it: { name: "Imparare", gloss: "dal lavoro rifatto", text: "kaizen esamina la sessione, risale alle cause del lavoro rifatto e propone correzioni all’harness. Non le applica da solo: ogni modifica va approvata. Prima di scrivere una nuova skill, skill-new verifica che serva." },
    },
  },
];
