// The words of the about page.
import type { AboutCopy } from "@mrbogomips/theme/line";
import portrait from "../assets/portrait.webp";

export const ABOUT: Readonly<Record<"en" | "it", AboutCopy>> = {
  en: {
    title: "About Giovanni Costagliola",
    description: "Giovanni Costagliola, aka MrBogomips, is a software architect in Milan. He works on enterprise systems, application integration and AI engineering.",
    lead: "Software architect by trade, curious by nature, builder because at some point you have to try to make your ideas work.",
    portrait: { image: portrait, alt: "Portrait of Giovanni Costagliola, smiling, with a grey beard, an open collar and a dark jacket, drawn in straight horizontal lines." },
    first: "I like to start with the problem, get to know the domain and look for solutions we can build, understand and maintain over time.",
    paragraphs: [
      "I’m interested in the decisions behind an architecture and in talking them through with the people who build it. The problem is complicated enough without adding to it.",
      "Over the years I’ve designed enterprise systems and built application integration frameworks. That’s a fancy way of saying I spent a lot of time trying to get different systems to talk to each other. Some had no intention of doing so. These days I work mostly with distributed systems, domain-driven design, .NET and Azure.",
      "I’m spending more of my time on AI engineering and building with agents. I try out different agents, skills, plugins and workflows to see how they fit into software development and how they can work alongside people.",
    ],
    big: "I like to think of agents as interns with twenty PhDs.",
    after: "They’ve read practically everything and work embarrassingly fast. Ask them to move a button and they might rebuild your whole interface. Getting the best out of them takes someone who can give them context, ask the right questions and guide them through the work: more of a mentor than a supervisor. Though I’d still check what they’ve been up to every so often.",
    way: {
      title: "The way here",
      trips: [
        {
          title: "Machines", label: "Machines, in order", stops: ["Commodore", "Amiga", "Slackware Linux", "Un*x", "macOS"],
          map: { kind: "tracks", family: ["AIX", "DEC", "Tru64", "VAX"], loved: 2, beside: ["MS-DOS", "Windows", "Windows NT"] },
          text: "I got started with computers at 11, writing BASIC on a Commodore, and moved on to the Amiga. I met MS-DOS and Windows along the way, but on a parallel track: mine ran through Slackware Linux and the Un*xes. I still remember that one of the first things I tried on Windows NT was to install the POSIX subsystem. I had nothing against Windows: I just wanted to feel at home without moving house. These days, home is macOS.",
        },
        {
          title: "Languages", label: "Languages, in order", stops: ["BASIC", "Pascal", "Fortran", "C/C++", "Perl", "Scala", "VB.NET", "C#", "Python", "TypeScript", "Go", "a bit of Rust", "Turbo prompting"],
          map: {
            kind: "commands",
            commands: [
              { text: "10 PRINT CHR$(205.5+RND(1)); : GOTO 10", move: "over" },
              { text: "begin writeln('Hello, world!'); end." },
              { text: "REAL :: GOD  ! unless declared INTEGER" },
              { text: "while (*d++ = *s++);", move: "under" },
              { text: "print \"Just another Perl hacker,\";", move: "tangle" },
              { text: "def ??? : Nothing = throw new NotImplementedError" },
              { text: "On Error Resume Next" },
              { text: "from dev in team where dev.HasCoffee select dev" },
              { text: "import antigravity", move: "snake" },
              { text: "return value as unknown as T;" },
              { text: "if err != nil { return err }", move: "threads" },
              { text: "let s = s.clone(); // shhh, borrow checker" },
              { text: "> build me a SaaS. make no mistakes." },
            ],
            next: { name: "Q.E.D.", formula: '<math display="block"><mi>ζ</mi><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo><mo>=</mo><munderover><mo movablelimits="false">∑</mo><mrow><mi>n</mi><mo>=</mo><mn>1</mn></mrow><mi>∞</mi></munderover><mfrac><mn>1</mn><msup><mi>n</mi><mi>s</mi></msup></mfrac><mo>=</mo><munder><mo movablelimits="false">∏</mo><mrow><mi>p</mi><mspace width=".25em"/><mtext>prime</mtext></mrow></munder><mfrac><mn>1</mn><mrow><mn>1</mn><mo>−</mo><msup><mi>p</mi><mrow><mo>−</mo><mi>s</mi></mrow></msup></mrow></mfrac></math>' },
          },
          text: "A partial list, just a little detour to celebrate a long career. No offence to the rest of the family: the ones who live in the terminal, the ones who have been questioning tables all their lives, and the ones written to run once and still in production. I spent decades learning ever more expressive languages, only to end up explaining to a machine, in Italian, “No, that’s not what I meant.” The next one will be designed for AIs: they’ll do the writing, and we’ll be left to read the contract and demand the proof.",
        },
      ],
    },
    motto: 'My motto: a bit of pseudo-Latin that plays on two meanings of <i lang="la">errare</i>, to err and to wander. I like it because it captures both the urge to explore and the freedom to get things wrong. Perfection, meanwhile, can take a seat and wait.',
    config: {
      title: "Runtime config",
      text: "BogoMIPS is the rough figure the Linux kernel prints at boot to calibrate its delay loops. It measures nothing useful, and says so in its name.",
      file: "mrbogomips.yaml",
      code: `architecture: it depends
integration: they'll talk eventually
ai_engineering: experiment, verify, repeat
agents: twenty_phds_one_mentor
curiosity: always on
turbo_prompting: in production, with caution`,
    },
  },
  it: {
    title: "Chi è Giovanni Costagliola",
    description: "Giovanni Costagliola, alias MrBogomips, è un software architect a Milano. Si occupa di sistemi enterprise, integrazione applicativa e AI engineering.",
    lead: "Di mestiere faccio il software architect. Sono curioso e mi piace fare il builder, perché a un certo punto le idee bisogna anche provare a farle funzionare.",
    portrait: { image: portrait, alt: "Ritratto di Giovanni Costagliola, sorridente, con la barba grigia, il colletto aperto e una giacca scura, disegnato con linee orizzontali." },
    first: "Mi piace partire dai problemi e capire il dominio. Cerco soluzioni realizzabili, comprensibili e che reggano nel tempo.",
    paragraphs: [
      "Mi interessano le decisioni che stanno dietro a un’architettura e il confronto con chi la costruisce. La complessità di un problema è già abbastanza da gestire, senza aggiungerne altra.",
      "Negli anni ho progettato sistemi enterprise e realizzato framework per l’integrazione applicativa: un modo elegante per dire che ho passato parecchio tempo a convincere sistemi diversi a parlarsi. Alcuni non ne avevano alcuna intenzione. Oggi lavoro soprattutto con sistemi distribuiti, domain-driven design e tecnologie .NET e Azure.",
      "Mi occupo sempre più di AI engineering e sviluppo con gli agenti. Sperimento con agenti, skill, plugin e workflow per capire come integrarli nello sviluppo software e come farli lavorare insieme alle persone.",
    ],
    big: "Mi piace pensare agli agenti come a stagisti con venti PhD.",
    after: "Hanno letto praticamente tutto, lavorano a una velocità imbarazzante e, se gli chiedi di spostare un bottone, possono rifondarti l’interfaccia. Per tirare fuori il meglio da loro serve qualcuno che dia contesto e li segua con le domande giuste, più da mentore che da sorvegliante. Anche se, ogni tanto, un’occhiata a cosa hanno combinato gliela darei.",
    way: {
      title: "La strada fin qui",
      trips: [
        {
          title: "Macchine", label: "Macchine, in ordine", stops: ["Commodore", "Amiga", "Slackware Linux", "Un*x", "macOS"],
          map: { kind: "tracks", family: ["AIX", "DEC", "Tru64", "VAX"], loved: 2, beside: ["MS-DOS", "Windows", "Windows NT"] },
          text: "La mia storia con i computer comincia a 11 anni, con il BASIC su Commodore, e continua con l’Amiga. MS-DOS e Windows li ho incontrati strada facendo, ma su un binario parallelo: il mio passava da Slackware Linux e dagli Un*x. Ricordo ancora che una delle prime cose che provai a fare con Windows NT fu installare il sottosistema POSIX. Non per ostilità, semplicemente volevo sentirmi a casa senza dover cambiare casa. Oggi casa mia è macOS.",
        },
        {
          title: "Linguaggi", label: "Linguaggi, in ordine", stops: ["BASIC", "Pascal", "Fortran", "C/C++", "Perl", "Scala", "VB.NET", "C#", "Python", "TypeScript", "Go", "un po’ di Rust", "Turbo prompting"],
          map: {
            kind: "commands",
            commands: [
              { text: "10 PRINT CHR$(205.5+RND(1)); : GOTO 10", move: "over" },
              { text: "begin writeln('Hello, world!'); end." },
              { text: "REAL :: GOD  ! unless declared INTEGER" },
              { text: "while (*d++ = *s++);", move: "under" },
              { text: "print \"Just another Perl hacker,\";", move: "tangle" },
              { text: "def ??? : Nothing = throw new NotImplementedError" },
              { text: "On Error Resume Next" },
              { text: "from dev in team where dev.HasCoffee select dev" },
              { text: "import antigravity", move: "snake" },
              { text: "return value as unknown as T;" },
              { text: "if err != nil { return err }", move: "threads" },
              { text: "let s = s.clone(); // shhh, borrow checker" },
              { text: "> build me a SaaS. make no mistakes." },
            ],
            next: { name: "Q.E.D.", formula: '<math display="block"><mi>ζ</mi><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo><mo>=</mo><munderover><mo movablelimits="false">∑</mo><mrow><mi>n</mi><mo>=</mo><mn>1</mn></mrow><mi>∞</mi></munderover><mfrac><mn>1</mn><msup><mi>n</mi><mi>s</mi></msup></mfrac><mo>=</mo><munder><mo movablelimits="false">∏</mo><mrow><mi>p</mi><mspace width=".25em"/><mtext>primo</mtext></mrow></munder><mfrac><mn>1</mn><mrow><mn>1</mn><mo>−</mo><msup><mi>p</mi><mrow><mo>−</mo><mi>s</mi></mrow></msup></mrow></mfrac></math>' },
          },
          text: "Elenco parziale, giusto un excursus per celebrare la storia professionale. Il resto della famiglia non si offenda: chi vive nel terminale, chi interroga tabelle da una vita e chi doveva servire una volta sola ed è ancora in produzione. Decenni passati a imparare linguaggi sempre più espressivi per ritrovarmi a spiegare in italiano a una macchina che «no, non era quello che intendevo». Il prossimo sarà pensato per le AI: scriveranno loro, e a noi resterà da leggere il contratto e pretendere la prova.",
        },
      ],
    },
    motto: 'Il mio motto: uno pseudo-latinismo che gioca sul doppio significato di <i lang="la">errare</i>, sbagliare e vagare. Mi piace perché tiene insieme la voglia di esplorare e la libertà di sbagliare. La perfezione, nel frattempo, può accomodarsi e aspettare.',
    config: {
      title: "Configurazione runtime",
      text: "BogoMIPS è il numero approssimativo che il kernel Linux stampa all’avvio per tarare i cicli di attesa. Non misura nulla di utile e lo dice nel nome.",
      file: "mrbogomips.yaml",
      code: `architettura: dipende
integrazione: prima o poi si parleranno
ai_engineering: sperimenta, verifica, ripeti
agenti: venti_phd_un_mentore
curiosità: sempre attiva
turbo_prompting: in produzione con cautela`,
    },
  },
};
