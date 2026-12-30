// The catalog of the projects, in the order of the way of working; the libraries and the toy come last. Each project is a
// room: `hue` is its colour, the registry's for a project with a docs site of its own. `stages` are ids of stages.ts, the
// first one its home; `tags` are of tags.ts and `purpose` is of purposes.ts. The theme checks them in the build. The drawings are in
// src/lib/figures.ts and turns.ts.
import type { LineProject } from "@mrbogomips/theme/line";
import type { Purpose } from "./purposes";
import type { Tag } from "./tags";

export interface CatalogProject extends Omit<LineProject, "description" | "drawing" | "purpose" | "tags"> {
  readonly tags: readonly Tag[];
  readonly purpose: Purpose;
  /** What it solves, in an impersonal voice. */
  readonly description: Readonly<Record<"en" | "it", string>>;
}

export const PROJECTS: readonly CatalogProject[] = [
  {
    id: "claude-plugins", name: "claude-plugins", kind: "marketplace", hue: 232,
    tags: ["ai", "claude-code"], stages: ["equip"], purpose: "ready",
    install: "/plugin install harness-maker@mrbogomips",
    repository: "MrBogomips/claude-plugins",
    description: {
      en: "The single Claude Code marketplace for the MrBogomips plugins. Every plugin still lives in its own repository, and this repo only lists them so there is no need to hunt them down one by one.",
      it: "Il marketplace unico dei plugin di MrBogomips per Claude Code. Ogni plugin resta nel proprio repository; qui c’è l’indice, per trovarli e installarli da un solo posto.",
    },
  },
  {
    id: "harness-maker", name: "harness-maker", kind: "plugin", hue: 152,
    tags: ["ai", "claude-code", "harness"], stages: ["setup"], purpose: "ready",
    install: "/plugin install harness-maker@mrbogomips",
    repository: "MrBogomips/harness-maker",
    description: {
      en: "Starting every Claude Code session from ad-hoc prompts wears thin. This plugin stands up and maintains an agentic harness tailored to your repo, routing work through project-local agents, skills, and an orchestrator. It builds the team that does your domain work and keeps it in shape.",
      it: "Ripartire a ogni sessione di Claude Code da prompt improvvisati stanca presto. Questo plugin imposta e mantiene l’harness del repository: agenti, skill e un orchestratore su misura per il progetto, coordinati con gli strumenti già in uso.",
    },
  },
  {
    // 176 is the hue of the docs site of its repository, which four plugins share: each has one of its own.
    id: "bogoskills", name: "bogoskills", kind: "plugin", hue: 90,
    tags: ["ai", "claude-code"], stages: ["plan", "make", "herd", "learn"], purpose: "work",
    install: "/plugin install bogoskills@mrbogomips",
    repository: "MrBogomips/skills",
    documentation: "https://mrbogomips.github.io/skills/plugins/bogoskills/",
    description: {
      en: "A way of working with coding agents, from the first questions to finished work. Its skills follow one another: research, design, plan, execution, and closing or handing over the session. Four more decide whether a new skill is worth writing, then check it. Most of the skills can also be installed one at a time, in any compatible agent.",
      it: "Un metodo per lavorare con i coding agent, dalle prime domande al lavoro finito. Le skill si passano il lavoro: ricerca, progetto, piano, esecuzione e chiusura o consegna della sessione. Altre quattro servono a decidere se una nuova skill va scritta e a verificarla. Quasi tutte le skill si installano anche una alla volta, in qualsiasi agente compatibile.",
    },
  },
  {
    id: "askstage", name: "AskStage", kind: "plugin", hue: 356,
    tags: ["ai", "claude-code", "agents"], stages: ["plan", "make"], purpose: "work",
    install: "/plugin install askstage@mrbogomips",
    repository: "MrBogomips/askstage",
    documentation: "https://mrbogomips.github.io/askstage/",
    description: {
      en: "A terminal prompt is a poor place to answer a hard question. With AskStage the agent writes each question as a page, one HTML document, and you answer it in your browser. A local board tracks the questions, lets you edit your answers, shows progress and has a chat with the agent. It runs on your machine only.",
      it: "Il terminale è un posto scomodo per rispondere a una domanda difficile. Con AskStage l’agente scrive ogni domanda in una pagina HTML e si risponde dal browser. Una bacheca locale tiene traccia delle domande, permette di correggere le risposte, mostra l’avanzamento e include una chat con l’agente. Gira solo in locale.",
    },
  },
  {
    id: "sec-skills", name: "sec-skills", kind: "plugin", hue: 28,
    tags: ["ai", "claude-code", "architecture"], stages: ["plan"], purpose: "work",
    install: "/plugin install sec-skills@mrbogomips",
    repository: "MrBogomips/eng-skills/tree/main/plugins/sec-skills",
    documentation: "https://mrbogomips.github.io/eng-skills/",
    description: {
      en: "Skills for technical security decisions: access control, data protection, threat modeling, and supply chain. Each decision stays in the repository, with CI checks and an independent review agent. The skills work as a single collection.",
      it: "Skill per le decisioni tecniche di sicurezza: controllo degli accessi, protezione dei dati, threat modeling e supply chain. Ogni decisione resta nel repository, con controlli in CI e un agente che fa una review indipendente. Le skill funzionano come un’unica raccolta.",
    },
  },
  {
    id: "pm-skills", name: "pm-skills", kind: "plugin", hue: 216,
    tags: ["ai", "claude-code"], stages: ["plan", "herd"], purpose: "work",
    install: "/plugin install pm-skills@mrbogomips",
    repository: "MrBogomips/pm-skills",
    documentation: "https://mrbogomips.github.io/pm-skills/",
    description: {
      en: "Skills for the day-to-day work of an IT project manager, based on PMI and Agile practices. They share the same project registers and are built to work together.",
      it: "Skill per il lavoro quotidiano di un project manager IT, basate sulle pratiche PMI e Agile: registri, pianificazione, riunioni, report e previsioni. Usano gli stessi registri di progetto e sono pensate per funzionare insieme.",
    },
  },
  {
    id: "session-hub", name: "session-hub", kind: "plugin", hue: 290,
    tags: ["ai", "claude-code", "agents"], stages: ["herd"], purpose: "lead",
    install: "/plugin install session-hub@mrbogomips",
    repository: "MrBogomips/agent-orchestration/tree/main/session-hub",
    documentation: "https://mrbogomips.github.io/agent-orchestration/session-hub/",
    description: {
      en: "Working across repos from one session skips each repo's rules, while parallel sessions step on each other. With session-hub, a master session starts one child per repository, each with a written task and scope. The children talk only to the master.",
      it: "Un agente carica solo le regole del repository in cui parte e più sessioni parallele hanno bisogno di limiti chiari. Con session-hub una sessione master avvia una sessione figlia per repository, ciascuna con compito e ambito messi per iscritto. Le figlie parlano solo con la master.",
    },
  },
  {
    id: "agent-orchestration", name: "agent-orchestration", kind: "tool", hue: 274,
    tags: ["ai", "claude-code"], stages: ["herd", "setup", "learn"], purpose: "lead",
    repository: "MrBogomips/agent-orchestration",
    documentation: "https://mrbogomips.github.io/agent-orchestration/",
    description: {
      en: "Once your work spans several repositories, one Claude Code session isn't enough. This project holds the session-hub and model-router plugins to coordinate scoped sessions across repos and match each task to the right model. Both work on their own or together.",
      it: "Quando il lavoro coinvolge più repository, una sola sessione di Claude Code non basta: servono sessioni coordinate e il modello giusto per ogni task. Qui ci sono i plugin session-hub e model-router, che funzionano da soli o insieme.",
    },
  },
  {
    id: "model-router", name: "model-router", kind: "plugin", hue: 262,
    tags: ["ai", "claude-code", "agents"], stages: ["herd", "learn"], purpose: "lead",
    install: "/plugin install model-router@mrbogomips",
    repository: "MrBogomips/agent-orchestration/tree/main/model-router",
    documentation: "https://mrbogomips.github.io/agent-orchestration/model-router/",
    description: {
      en: "Left alone, an agent runs simple lookups on an expensive model and hard reviews on a cheap one that comes back for rework. model-router assigns model and effort to every subagent and workflow from one grid. It tracks locally whether each choice worked and what it cost.",
      it: "Lasciato a sé stesso, un agente avvia ogni subagent con il proprio modello: sprechi sulle ricerche semplici e lavoro da rifare sulle revisioni complesse. model-router assegna modello ed effort in base a una griglia messa per iscritto, instrada gli avvii che non indicano un modello e misura i risultati in locale.",
    },
  },
  {
    id: "herdr-tools", name: "herdr-tools", kind: "tool", hue: 306,
    tags: ["ai", "herdr"], stages: ["herd"], purpose: "lead",
    repository: "MrBogomips/herdr-tools",
    documentation: "https://mrbogomips.github.io/herdr-tools/",
    description: {
      en: "Keeping a lot of Herdr spaces open across customers and projects makes it hard to spot where you are or which agent is waiting. These standalone tools organize the sidebar and tabs and summon waiting agents from any macOS app; pick whichever ones fit your setup.",
      it: "Con tanti spazi aperti in Herdr tra clienti, progetti e coding agent, si perde tempo solo a orientarsi. Questi plugin e strumenti indipendenti ordinano sidebar e tab e portano subito agli agenti in attesa. Si installano solo quelli che servono.",
    },
  },
  {
    id: "eng-skills", name: "eng-skills", kind: "plugin", hue: 190,
    tags: ["ai", "docs"], stages: ["make", "plan"], purpose: "work",
    install: "/plugin install eng-skills@mrbogomips",
    repository: "MrBogomips/eng-skills",
    documentation: "https://mrbogomips.github.io/eng-skills/",
    description: {
      en: "Skills and agents for software engineering: design, architecture, reviews, testing, and documentation. They form a single plugin whose skills hand off work to each other.",
      it: "Skill e agenti per il software engineering: progettazione, architetture, review, test e documentazione. Formano un unico plugin in cui le skill si passano il lavoro.",
    },
  },
  {
    id: "ui-skills", name: "ui-skills", kind: "plugin", hue: 70,
    tags: ["ai", "claude-code"], stages: ["make"], purpose: "work",
    install: "/plugin install ui-skills@mrbogomips",
    repository: "MrBogomips/eng-skills/tree/main/plugins/ui-skills",
    documentation: "https://mrbogomips.github.io/eng-skills/",
    description: {
      en: "Skills that work together on React and TypeScript frontends: design tokens, a component kit, mockups to approve, screens, prototypes, and checks. Choices go into files a script can read, so any new violation fails the check.",
      it: "Skill per il frontend in React e TypeScript, pensate per lavorare insieme: design token, kit di componenti, mockup da approvare, schermate, prototipi e verifiche. Le scelte sono salvate in file leggibili da uno script, così ogni nuova violazione fa fallire il controllo.",
    },
  },
  {
    id: "ops-skills", name: "ops-skills", kind: "plugin", hue: 110,
    tags: ["ai", "claude-code"], stages: ["make"], purpose: "work",
    install: "/plugin install ops-skills@mrbogomips",
    repository: "MrBogomips/eng-skills/tree/main/plugins/ops-skills",
    documentation: "https://mrbogomips.github.io/eng-skills/",
    description: {
      en: "Skills for platform and operations: pipelines, observability, environments, resilience, rollouts, incidents, and performance. Decisions live in one place, and CI verifies that the repository follows them. The skills are built to work together.",
      it: "Skill per piattaforma e operations: pipeline, osservabilità, ambienti, resilienza, rilasci, incidenti e prestazioni. Le decisioni stanno in un solo posto e la CI verifica che il repository le rispetti. Questo plugin raccoglie skill fatte per lavorare insieme.",
    },
  },
  {
    id: "bogostudio", name: "bogostudio", kind: "plugin", hue: 342,
    tags: ["ai", "claude-code", "writing"], stages: ["make"], purpose: "work",
    install: "/plugin install bogostudio@mrbogomips",
    repository: "MrBogomips/skills/tree/main/bogostudio",
    documentation: "https://mrbogomips.github.io/skills/plugins/bogostudio/",
    description: {
      en: "Some work comes out better from a model other than the one in the session. These skills write a text with its author, have a second editor revise it, translate it, research the web and make images. Most of them hand the work to another model and check what comes back. Each one can also be installed on its own.",
      it: "Alcuni lavori riescono meglio a un modello diverso da quello della sessione. Queste skill scrivono un testo insieme all’autore, lo fanno rivedere da un secondo editor, lo traducono, fanno ricerche sul web e creano immagini. Quasi tutte affidano il lavoro a un altro modello e controllano il risultato. Ognuna si installa anche da sola.",
    },
  },
  {
    id: "artifacts", name: "artifacts", kind: "plugin", hue: 136,
    tags: ["ai", "diagrams"], stages: ["make", "plan"], purpose: "work",
    install: "/plugin install artifacts@mrbogomips",
    repository: "MrBogomips/artifacts",
    documentation: "https://mrbogomips.github.io/artifacts/",
    description: {
      en: "The artifacts engineers keep drawing, like UML and ERD diagrams, sprint plans, Gantt charts, risk boards or status reports, burn time and tokens when an agent starts from a blank page. This plugin has a single goal: produce them efficiently in one consistent visual language, as pages you can review, comment on and theme.",
      it: "Diagrammi UML ed ERD, piani degli sprint, Gantt, registri dei rischi e report di avanzamento si ridisegnano di continuo; far ripartire l’agente da zero costa tempo e token. Questo plugin li genera in modo efficiente e con uno stile visivo coerente, in pagine che si possono rivedere e commentare.",
    },
  },
  {
    id: "personal-voice", name: "personal-voice", kind: "plugin", hue: 318,
    tags: ["ai", "writing"], stages: ["make"], purpose: "work",
    install: "/plugin install personal-voice@mrbogomips",
    repository: "MrBogomips/skills/tree/main/personal-voice",
    documentation: "https://mrbogomips.github.io/skills/plugins/personal-voice/",
    description: {
      en: "AI drafts rarely sound like you, and manual edits never stick. personal-voice learns your style from your own texts and draft revisions, in any language, and applies it when Claude writes for you. The profile stays in Markdown and changes only when you approve.",
      it: "Le bozze di un assistente si somigliano tutte e ogni volta vanno sistemate a mano da capo. personal-voice ricava lo stile dell’autore dai suoi testi e dalle revisioni, così Claude lo applica quando scrive al suo posto. Funziona in ogni lingua e il profilo cambia solo dopo approvazione.",
    },
  },
  {
    id: "zsh-claude-oneshot", name: "zsh-claude-oneshot", kind: "tool", hue: 12,
    tags: ["ai", "claude-code", "zsh"], stages: ["make"], purpose: "work",
    repository: "MrBogomips/zsh-claude-oneshot",
    description: {
      en: "Sometimes you want one quick Claude Code prompt without opening a session or fighting shell quotes. This zsh plugin makes the model the command, so you type plain words right in your shell. Your hooks and project rules stay active, and the final answer goes straight to stdout for piping.",
      it: "Per lanciare al volo un singolo prompt a Claude Code da zsh, senza aprire una sessione né litigare con le virgolette: il modello è il comando, il resto della riga è il prompt. Regole, hook e file CLAUDE.md restano attivi. La risposta va su stdout, pronta per pipe e redirect.",
    },
  },
  {
    id: "kaizen", name: "kaizen", kind: "plugin", hue: 164,
    tags: ["ai", "claude-code"], stages: ["learn"], purpose: "improve",
    install: "/plugin install kaizen@mrbogomips",
    repository: "MrBogomips/skills/tree/main/kaizen",
    documentation: "https://mrbogomips.github.io/skills/plugins/kaizen/",
    description: {
      en: "When a Claude Code session goes sideways, the cause is often hiding in your own project setup. kaizen runs a retrospective that links errors, rework, and ambiguities back to the rule or skill behind them and proposes small fixes for you to approve.",
      it: "In Claude Code, errori e lavoro da rifare nascono spesso da regole, skill o righe di CLAUDE.md fuori posto. kaizen fa la retrospettiva della sessione, collega ogni problema alla sua causa e propone piccole correzioni ai file del progetto. Applica solo quelle approvate.",
    },
  },
  {
    id: "monads", name: "Monads", kind: "library", hue: 200,
    signature: "T → Maybe<T> | Result<T>",
    tags: ["dotnet", "functional"], stages: [], purpose: "dotnet",
    repository: "bogoware/Monads",
    documentation: "https://bogoware.github.io/Monads/",
    description: {
      en: "Null checks and thrown exceptions make it easy to miss what can go wrong in C#. Bogoware.Monads gives you Maybe<T> for safer optional values and Result<T> for explicit error handling, so absence and failure stay visible in your types.",
      it: "In C#, i controlli su null e le eccezioni non chiariscono quando un valore può mancare o un’operazione può fallire. Con Maybe e Result questa libreria rende espliciti nei tipi i valori opzionali e gli errori.",
    },
  },
  {
    id: "localization", name: "Localization", kind: "library", hue: 246,
    tags: ["dotnet"], stages: [], purpose: "dotnet",
    repository: "bogoware/Localization",
    documentation: "https://bogoware.github.io/Localization/",
    description: {
      en: "String keys and positional placeholders drift apart the moment you refactor. Bogoware.Localization turns each .NET message into a class whose type name is the key and properties are the placeholders, so the compiler catches renames. One DI call wires it up with automatic culture fallback.",
      it: "Nella localizzazione classica si inseguono chiavi testuali, argomenti posizionali e file di risorse da tenere allineati a mano. Qui ogni messaggio .NET è una classe: il nome del tipo è la chiave, le proprietà sono i segnaposto. Se qualcosa cambia nome, se ne accorge il compilatore.",
    },
  },
  {
    id: "kb-fx", name: "kb-fx", kind: "other", hue: 330,
    tags: ["macos"], stages: [], purpose: "fun",
    repository: "MrBogomips/kb-fx",
    description: {
      en: "kb-fx is a macOS keyboard toy that plays a sound on every keystroke, from typewriter clicks to notes from imported MIDI melodies, on any keyboard. On VIA-compatible mechanical boards it drives the backlight too without writing to EEPROM, restoring your original color when you stop it.",
      it: "Un giocattolo per macOS che fa suonare ogni tasto su qualsiasi tastiera, con effetti o melodie da file MIDI. Sui modelli meccanici compatibili con VIA pilota anche la retroilluminazione senza toccare la EEPROM. Quando si ferma, ripristina il colore originale.",
    },
  },
];
