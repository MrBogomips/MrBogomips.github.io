// The words of the AI page, in an impersonal voice. The stages have theirs in src/data/stages.ts.
import type { AiCopy } from "@mrbogomips/theme/line";

export const AI: Readonly<Record<"en" | "it", AiCopy>> = {
  en: {
    headTitle: "Building things with AI: the six-stage cycle",
    title: "Building things with AI",
    description: "The cycle that turns an idea into a product or solution, and the open-source projects for each stage of working with coding agents.",
    lead: "The cycle that turns an idea into a product or solution, and the open-source projects for each stage of working with coding agents. After the sixth stage, the cycle starts again.",
    again: "New cycle: {stage}",
    start: {
      title: "How to start",
      text: "The first command adds the claude-plugins marketplace. The second installs harness-maker, which prepares the repository. Skills in the skills plugin are independent and can also be installed one at a time; the other skill plugins are collections whose skills work together.",
    },
  },
  it: {
    headTitle: "Costruire con l’AI: il ciclo in sei fasi",
    title: "Costruire con l’AI",
    description: "Il ciclo che porta da un’idea ad un prodotto o una soluzione e i progetti open source per ogni fase del lavoro con i coding agent.",
    lead: "Il ciclo che porta da un’idea ad un prodotto o una soluzione e i progetti open source per ogni fase del lavoro con i coding agent. Finite le sei fasi, il ciclo riparte.",
    again: "Nuovo ciclo: {stage}",
    start: {
      title: "Come iniziare",
      text: "Il primo comando aggiunge il marketplace claude-plugins. Il secondo installa harness-maker, che prepara il repository. Le skill del plugin skills sono indipendenti e installabili anche una alla volta; gli altri plugin di skill sono raccolte pensate per lavorare insieme.",
    },
  },
};
