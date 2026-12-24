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
      it: "Il marketplace unico dei plugin per Claude Code di MrBogomips. Ogni plugin resta nel proprio repository; qui c’è l’indice, per trovarli e installarli da un solo posto.",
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
    id: "session-hub", name: "session-hub", kind: "plugin", hue: 290,
    tags: ["ai", "claude-code", "agents"], stages: ["herd"], purpose: "lead",
    install: "/plugin install session-hub@mrbogomips",
    repository: "MrBogomips/agent-orchestration/tree/main/session-hub",
    documentation: "https://mrbogomips.github.io/agent-orchestration/session-hub/",
    description: {
      en: "Working across repos from one session skips each repo's rules, while parallel sessions step on each other. With session-hub, a master session starts one child per repository, each with a written task and scope. The children talk only to the master.",
      it: "Un agente carica solo le regole del repository in cui parte, e più sessioni parallele hanno bisogno di limiti chiari. Con session-hub una sessione master avvia una figlia per repository, ciascuna con un compito e un ambito scritti. Le figlie parlano solo con la master.",
    },
  },
  {
    id: "agent-orchestration", name: "agent-orchestration", kind: "tool", hue: 274,
    tags: ["ai", "claude-code"], stages: ["herd", "route"], purpose: "lead",
    repository: "MrBogomips/agent-orchestration",
    documentation: "https://mrbogomips.github.io/agent-orchestration/",
    description: {
      en: "Once your work spans several repositories, one Claude Code session isn't enough. This project holds the session-hub and model-router plugins to coordinate scoped sessions across repos and match each task to the right model. Both work on their own or together.",
      it: "Quando il lavoro tocca più repository, una sola sessione di Claude Code non basta: servono sessioni coordinate e il modello giusto per ogni task. Qui ci sono i plugin session-hub e model-router, che funzionano da soli o insieme.",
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
    id: "askstage", name: "AskStage", kind: "plugin", hue: 356,
    tags: ["ai", "claude-code", "agents"], stages: ["herd"], purpose: "lead",
    install: "/plugin install askstage@mrbogomips",
    repository: "MrBogomips/askstage",
    documentation: "https://mrbogomips.github.io/askstage/",
    description: {
      en: "A terminal prompt is a poor place to answer a hard question. With AskStage the agent writes each question as a page, one HTML document, and you answer it in your browser. A local board tracks the questions, lets you edit your answers, shows progress and has a chat with the agent. It runs on your machine only.",
      it: "Il terminale è un posto scomodo per rispondere a una domanda difficile. Con AskStage l’agente scrive ogni domanda come pagina HTML e la risposta si dà nel browser. Una bacheca locale tiene traccia delle domande, lascia correggere le risposte, mostra l’avanzamento e ha una chat con l’agente. Gira solo in locale.",
    },
  },
  {
    id: "model-router", name: "model-router", kind: "plugin", hue: 262,
    tags: ["ai", "claude-code", "agents"], stages: ["route"], purpose: "lead",
    install: "/plugin install model-router@mrbogomips",
    repository: "MrBogomips/agent-orchestration/tree/main/model-router",
    documentation: "https://mrbogomips.github.io/agent-orchestration/model-router/",
    description: {
      en: "Left alone, an agent runs simple lookups on an expensive model and hard reviews on a cheap one that comes back for rework. model-router assigns model and effort to every subagent and workflow from one grid. It tracks locally whether each choice worked and what it cost.",
      it: "Lasciato a sé stesso, un agente lancia ogni subagent sul proprio modello: sprechi sulle ricerche semplici e lavoro da rifare sulle revisioni complesse. model-router assegna modello ed effort da una griglia scritta, instrada gli avvii senza modello e misura in locale i risultati.",
    },
  },
  {
    id: "zsh-claude-oneshot", name: "zsh-claude-oneshot", kind: "tool", hue: 12,
    tags: ["ai", "claude-code", "zsh"], stages: ["route"], purpose: "lead",
    repository: "MrBogomips/zsh-claude-oneshot",
    description: {
      en: "Sometimes you want one quick Claude Code prompt without opening a session or fighting shell quotes. This zsh plugin makes the model the command, so you type plain words right in your shell. Your hooks and project rules stay active, and the final answer goes straight to stdout for piping.",
      it: "Per lanciare al volo un singolo prompt a Claude Code da zsh, senza aprire una sessione né litigare con le virgolette: il modello è il comando, il resto della riga è il prompt. Regole, hook e file CLAUDE.md restano attivi. La risposta va su stdout, pronta per pipe e redirect.",
    },
  },
  {
    id: "skills", name: "skills", kind: "plugin", hue: 176,
    tags: ["ai", "claude-code"], stages: ["make"], purpose: "work",
    install: "/plugin install skills@mrbogomips",
    repository: "MrBogomips/skills",
    documentation: "https://mrbogomips.github.io/skills/",
    description: {
      en: "General-purpose skills that proved useful in daily work. Because they follow the Agent Skills format, you can grab one or the whole bundle for Claude Code, Codex, Cursor, or any compatible coding agent.",
      it: "Le skill generiche per il lavoro di ogni giorno. Seguono il formato Agent Skills, quindi funzionano con qualsiasi coding agent compatibile. Si prendono una alla volta oppure tutte insieme, come plugin di Claude Code.",
    },
  },
  {
    id: "eng-skills", name: "eng-skills", kind: "plugin", hue: 190,
    tags: ["ai", "docs"], stages: ["make"], purpose: "work",
    install: "/plugin install eng-skills@mrbogomips",
    repository: "MrBogomips/eng-skills",
    documentation: "https://mrbogomips.github.io/eng-skills/",
    description: {
      en: "Skills for everyday software engineering: design, architecture, reviews, the development lifecycle and DevOps. Still under construction, one skill at a time, as the work demands.",
      it: "Skill per la pratica quotidiana del software engineering: progettazione, architetture, review, ciclo di sviluppo e DevOps. La raccolta è ancora in costruzione e cresce di una skill alla volta, quando il lavoro lo richiede.",
    },
  },
  {
    id: "pm-skills", name: "pm-skills", kind: "plugin", hue: 216,
    tags: ["ai", "claude-code"], stages: ["make"], purpose: "work",
    install: "/plugin install pm-skills@mrbogomips",
    repository: "MrBogomips/pm-skills",
    documentation: "https://mrbogomips.github.io/pm-skills/",
    description: {
      en: "A pragmatic, general-purpose plugin distilled from PMI and Agile practice. It covers the day-to-day work of an IT project manager.",
      it: "Un plugin generico per le attività tipiche di un project manager, distillato dalle pratiche PMI e Agile. Copre in modo pragmatico il lavoro quotidiano di un PM IT.",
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
      it: "Le bozze di un assistente suonano tutte uguali, e ogni volta tocca sistemarle a mano da capo. personal-voice ricava lo stile dell’autore dai suoi testi e dalle revisioni, e Claude lo applica quando scrive al suo posto. Funziona in ogni lingua e il profilo cambia solo previa approvazione.",
    },
  },
  {
    id: "artifacts", name: "artifacts", kind: "plugin", hue: 136,
    tags: ["ai", "diagrams"], stages: ["make"], purpose: "work",
    install: "/plugin install artifacts@mrbogomips",
    repository: "MrBogomips/artifacts",
    documentation: "https://mrbogomips.github.io/artifacts/",
    description: {
      en: "The artifacts engineers keep drawing, like UML and ERD diagrams, sprint plans, Gantt charts, risk boards or status reports, burn time and tokens when an agent starts from a blank page. This plugin has a single goal: produce them efficiently in one consistent visual language, as pages you can review, comment on and theme.",
      it: "Diagrammi UML ed ERD, piani degli sprint, Gantt, registri dei rischi, report di avanzamento: gli artifact che si ridisegnano di continuo costano tempo e token se l’agente parte da zero. Questo plugin li produce in modo efficiente, con un linguaggio visivo coerente, in pagine da rivedere e commentare.",
    },
  },
  {
    id: "skill-maker", name: "skill-maker", kind: "plugin", hue: 342,
    tags: ["ai", "claude-code"], stages: ["learn"], purpose: "improve",
    install: "/plugin install skill-maker@mrbogomips",
    repository: "MrBogomips/skills/tree/main/skill-maker",
    documentation: "https://mrbogomips.github.io/skills/plugins/skill-maker/",
    description: {
      en: "Most skills copy what the model already does: they cost context and maintenance, and the next release overtakes them. skill-maker is an opinionated toolkit for creating and maintaining skills and plugins that earn their place. One rulebook, so quality doesn't depend on memory.",
      it: "Molte skill ripetono ciò che il modello sa già fare: costano contesto e manutenzione, e la release successiva le supera. skill-maker è un toolkit con regole dichiarate per creare e mantenere skill e plugin che si meritano il posto. Il regolamento è uno solo, così la qualità non dipende dalla memoria.",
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
      it: "Errori e lavoro rifatto in Claude Code nascono spesso da regole, skill o righe di CLAUDE.md fuori posto. kaizen fa la retrospettiva della sessione, collega ogni problema alla sua causa e propone piccole correzioni ai file del progetto. Si applica solo ciò che viene approvato.",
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
      it: "In C#, i controlli su null e le eccezioni non rendono chiaro quando un valore può mancare o un’operazione può fallire. Con Maybe e Result questa libreria rende espliciti nei tipi i valori opzionali e gli errori.",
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
    id: "moneta", name: "Moneta", kind: "library", hue: 146,
    tags: ["dotnet", "ddd"], stages: [], purpose: "dotnet",
    repository: "bogoware/Moneta",
    description: {
      en: "Silent rounding errors in financial code can create or erase money without anyone noticing. Moneta is a C# library built around monetary value conservation: it tracks every rounding difference in a context and throws if you leave it unhandled, so no cent vanishes quietly.",
      it: "Nei calcoli monetari gli arrotondamenti possono creare o perdere valore senza che nessuno se ne accorga. Moneta traccia ogni differenza dentro un contesto C# e permette di gestirla in modo esplicito. Se resta ignorata, solleva un’eccezione.",
    },
  },
  {
    id: "kb-fx", name: "kb-fx", kind: "other", hue: 330,
    tags: ["macos"], stages: [], purpose: "fun",
    repository: "MrBogomips/kb-fx",
    description: {
      en: "kb-fx is a macOS keyboard toy that plays a sound on every keystroke, from typewriter clicks to notes from imported MIDI melodies, on any keyboard. On VIA-compatible mechanical boards it drives the backlight too without writing to EEPROM, restoring your original color when you stop it.",
      it: "Un giocattolo per macOS che fa suonare ogni tasto su qualsiasi tastiera, con effetti o melodie da file MIDI. Sui modelli meccanici compatibili VIA pilota anche la retroilluminazione senza toccare la EEPROM. Quando si ferma, ripristina il colore originale.",
    },
  },
];
