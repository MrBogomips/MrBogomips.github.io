// The home page's copy, in English and Italian. Italian is the source of the editorial revision of
// 2026-11-28; English translates it. HOME-COPY.md lists what is confirmed and what is provisional.

export type HomeLang = "en" | "it";

interface IndexItem {
  readonly id: "essays" | "projects" | "ai";
  readonly term: string;
  readonly text: string;
}

/** A run of the hero's h1; an emphasised run is set in bold in one of the site's inks. */
export type HeadlineRun = string | { readonly emphasis: string; readonly ink?: 1 | 2 };

export interface HomeCopy {
  readonly description: string;
  readonly hero: {
    /** The ornament beside the statement: the site mark or the owner's portrait, cropped square. */
    readonly art: "mark" | "portrait";
    /** The portrait's description, used when `art` is "portrait". */
    readonly portraitAlt: string;
    readonly eyebrow: string;
    /** The h1 as runs: plain text, or an emphasised word set in ink 2 (default) or ink 1. */
    readonly statement: readonly HeadlineRun[];
    readonly lead: string;
    readonly latest: string;
    readonly about: string;
    /** The line under the actions: role and place. */
    readonly trust: string;
  };
  readonly index: { readonly eyebrow: string; readonly title: string; readonly items: readonly IndexItem[] };
  readonly writing: { readonly eyebrow: string; readonly title: string; readonly deck: string };
  readonly statement: { readonly eyebrow: string; readonly lines: readonly [string, string] };
  readonly contacts: { readonly eyebrow: string; readonly title: string; readonly text: string; readonly links: string };
}

export const HOME_COPY: Record<HomeLang, HomeCopy> = {
  en: {
    description: "Articles, notes and projects on software, architecture, technology and artificial intelligence from a software architect in Milan.",
    hero: {
      art: "portrait",
      portraitAlt: "Portrait of Giovanni Costagliola, MrBogomips",
      eyebrow: "Notes on software, technology and work",
      statement: ["Ideas to ", { emphasis: "explore" }, ", experiences to ", { emphasis: "share", ink: 1 }, "."],
      lead: "I use this space to pause and think about the things I come across at work, from software and architecture to artificial intelligence. It’s where I dig into ideas, sometimes question answers and views we’ve come to take for granted, and share what I learn along the way.",
      latest: "Read the latest articles",
      about: "About me",
      trust: "Software architect · Milan",
    },
    index: {
      eyebrow: "// ls ~/",
      title: "What you find here",
      items: [
        { id: "essays", term: "Articles", text: "Thoughts on software, architecture, technology and how they’re changing the way we work." },
        { id: "projects", term: "Open source", text: "Libraries, tools and experiments I build and share, whether I’m solving a real problem or just curious to try something new." },
        { id: "ai", term: "Building with AI", text: "Experiences, tools and thoughts on using AI agents in software development: what they make possible, where they fall short and what questions are still open." },
      ],
    },
    writing: {
      eyebrow: "// articles",
      title: "Latest articles",
      deck: "Notes, ideas and thoughts, newest first.",
    },
    statement: {
      eyebrow: "// no newsletter",
      lines: ["See you", "soon."],
    },
    contacts: {
      eyebrow: "// get in touch",
      title: "Contacts",
      text: "Questions, ideas or a project we could build together? Drop me a line. I read everything and I almost always reply.",
      links: "Where to find me",
    },
  },
  it: {
    description: "Articoli, appunti e progetti di un software architect a Milano: software, architettura, tecnologia e intelligenza artificiale.",
    hero: {
      art: "portrait",
      portraitAlt: "Ritratto di Giovanni Costagliola, MrBogomips",
      eyebrow: "Appunti su software, tecnologia e lavoro",
      statement: ["Idee da ", { emphasis: "esplorare" }, ", esperienze da ", { emphasis: "condividere", ink: 1 }, "."],
      lead: "Questo è il mio spazio per fermarmi a riflettere sui temi che incontro nel lavoro: dal software all’architettura, fino all’intelligenza artificiale. Un posto dove approfondire le idee, mettere talvolta in discussione risposte e prospettive ormai date per scontate e condividere quello che imparo lungo il percorso.",
      latest: "Leggi gli ultimi articoli",
      about: "Chi sono",
      trust: "Software architect · Milano",
    },
    index: {
      eyebrow: "// ls ~/",
      title: "Cosa trovi qui",
      items: [
        { id: "essays", term: "Articoli", text: "Riflessioni su software, architettura, tecnologia e su come cambiano il nostro modo di lavorare." },
        { id: "projects", term: "Open source", text: "Librerie, strumenti ed esperimenti che sviluppo e condivido, nati da problemi concreti o dalla curiosità di provare qualcosa di nuovo." },
        { id: "ai", term: "Costruire con l’AI", text: "Esperienze, strumenti e riflessioni sull’uso degli agenti AI nello sviluppo software, tra possibilità, limiti e domande ancora aperte." },
      ],
    },
    writing: {
      eyebrow: "// articoli",
      title: "Ultimi articoli",
      deck: "Appunti, idee e riflessioni, dai più recenti.",
    },
    statement: {
      eyebrow: "// niente newsletter",
      lines: ["Ci leggiamo", "presto."],
    },
    contacts: {
      eyebrow: "// scrivimi",
      title: "Contatti",
      text: "Domande, idee o un progetto da costruire insieme? Scrivimi: leggo tutto e rispondo quasi sempre.",
      links: "Dove trovarmi",
    },
  },
};
