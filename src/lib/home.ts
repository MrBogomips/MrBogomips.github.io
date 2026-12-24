// The words of the home, in an impersonal voice in both languages.
import type { HomeCopy } from "@mrbogomips/theme/line";

export const HOME: Readonly<Record<"en" | "it", HomeCopy>> = {
  en: {
    description: "Notes on software, architecture, technology and artificial intelligence: ideas to explore and experiences to share, from an architect in Milan.",
    statement: "Ideas to explore, experiences to share.",
    who: "Notes on software, technology and work.",
    caption: '<i lang="la">Errare</i> means both to err and to wander.',
    why: {
      title: "Why this blog",
      creed: "To dig into ideas, question answers too easily taken for granted, and share what is learned along the way.",
      more: "This is a space to pause and think about the things that come up at work, from software and architecture to artificial intelligence.",
    },
    values: {
      title: "The approach",
      items: [
        { title: "Start with the problem.", text: "The first step is to get the domain clear. Then comes a solution that can be built, understood and maintained over time." },
        { title: "Add no complexity.", text: "The problem is complicated enough without adding to it." },
        { title: "Mentor the machines.", text: "Agents have read practically everything and work embarrassingly fast. They still need context, the right questions and someone to guide them." },
        { title: "Wander, and get it wrong.", text: "Exploring takes the freedom to make mistakes." },
      ],
    },
    finds: {
      title: "What’s here",
      articles: { title: "Articles", text: "Thoughts on software, architecture, technology and how they’re changing the way people work." },
      projects: { title: "Open source", text: "Libraries, tools and experiments, some born from a real problem and some just from the curiosity to try something new." },
      ai: { title: "Building with AI", text: "What AI agents make possible in software development, where they fall short and what questions are still open." },
    },
    projects: "Most of these projects belong to one way of working with coding agents: equip, set up, herd, route, make, learn. Then round again.",
    openProject: "harness-maker",
    close: {
      title: "Perfection can take a seat and wait.",
      question: "Questions, ideas or a project that could be built together?",
      invitation: "The place to talk is LinkedIn",
      author: "Written by Giovanni Costagliola, software architect in Milan.",
    },
  },
  it: {
    description: "Appunti su software, architettura, tecnologia e AI: idee da esplorare ed esperienze da condividere, scritti da un software architect a Milano.",
    statement: "Idee da esplorare e qualche esperienza da condividere.",
    who: "Appunti su software, tecnologia e lavoro.",
    caption: '<i lang="la">Errare</i> vuol dire sia sbagliare sia vagare.',
    why: {
      title: "Perché questo blog",
      creed: "Per andare a fondo sulle idee, rimettere in discussione risposte ormai date per scontate e condividere quello che si impara strada facendo.",
      more: "È un posto in cui fermarsi a ragionare su quello che si incontra al lavoro: software, architettura e AI.",
    },
    values: {
      title: "L’approccio",
      items: [
        { title: "Partire dal problema.", text: "Il primo passo è chiarire bene il dominio. Poi si cerca una soluzione che si possa realizzare, resti comprensibile e regga nel tempo." },
        { title: "Non aggiungere complessità.", text: "Di complessità ne ha già abbastanza il problema, senza aggiungerne altra." },
        { title: "Fare da mentore alle macchine.", text: "Gli agenti hanno letto praticamente tutto e lavorano a una velocità imbarazzante, ma hanno comunque bisogno di contesto e di qualcuno che faccia le domande giuste e li segua." },
        { title: "Vagare e sbagliare.", text: "Per esplorare bisogna potersi permettere di sbagliare." },
      ],
    },
    finds: {
      title: "Cosa c’è qui",
      articles: { title: "Articoli", text: "Ragionamenti su software, architettura, tecnologia e su come cambiano il modo di lavorare." },
      projects: { title: "Open source", text: "Librerie, strumenti ed esperimenti nati a volte da un problema concreto, a volte solo dalla curiosità di provare qualcosa di nuovo." },
      ai: { title: "Costruire con l’AI", text: "Cosa si riesce a fare con gli agenti AI nello sviluppo software, dove invece non arrivano e le domande che restano aperte." },
    },
    projects: "Quasi tutti questi progetti rientrano in un unico modo di lavorare con i coding agent: attrezzare, configurare, coordinare, assegnare, creare, imparare. E poi da capo.",
    openProject: "harness-maker",
    close: {
      title: "La perfezione può accomodarsi e aspettare.",
      question: "Domande, idee o un progetto da costruire insieme?",
      invitation: "Se ne parla su LinkedIn",
      author: "Scritto da Giovanni Costagliola, software architect a Milano.",
    },
  },
};
