---
title: 'Harness Engineering: gestire meglio il genio'
description: "Perché bruciare token non dipende dall'LM che scegli, ma dal sistema che ci costruisci attorno, tra ricerca, plugin e buona vecchia ingegneria."
published: 2026-12-08
tags: [ai, claude-code, agents, harness]
topic: 'Agentic Engineering'
emphasis: 'gestire meglio il genio'
project: claude-plugins
hero: ../images/harness-engineering-managing-the-genie.png
heroAlt: "Un ingegnere con la barba e il grembiule, un libro aperto in mano, indica con una matita un grande genio viola sorridente. Il genio, uscito da una lampada a olio, con quattro braccia gira le manopole e muove le leve di un banco di controllo con due quadranti, e lo guarda come per confermare l'istruzione."
---
Bruciare tempo e token per ottenere codice di qualità medio-bassa è il problema più diffuso tra chi sta portando gli agenti in produzione.

La reazione ingenua è cambiare modello. Esce una nuova release, si aggiorna l'endpoint, si spera che il salto generazionale risolva i fallimenti della settimana prima. Su una demo funziona; su una codebase reale tornano subito gli stessi sintomi: derive architetturali, contesto saturo, loop che consumano budget senza convergere.

:::sidenote
**Harness**: orchestrazione, contesto e verifica attorno al modello. È lì che si gioca la resa.
:::

<mark>Oggi il collo di bottiglia raramente è il modello.</mark> È l'infrastruttura di orchestrazione, contesto e verifica che gli costruiamo attorno: l'**harness**.

## I termini della questione

:::sidenote
Il risultato nasce da almeno tre componenti: **LM**, **umano**, **harness**.
:::

Quando si parla di sviluppo agentico si tende in alcuni casi a dare troppo peso al modello, dimenticando che il risultato di una sessione nasce dall'interazione di almeno tre componenti:

* **L'LM** *(Opus, Fable, Astra, Neon…)*: fissa il tetto teorico di ragionamento e sintesi. Da solo non ha stato persistente, non conosce il dominio e non verifica nulla fuori dalla finestra di contesto.
* **L'umano** *(io, tu, egli…)*: definisce intento, vincoli e criteri di accettazione. <mark>Un requisito ambiguo affidato a un modello di frontiera produce solo codice sbagliato più in fretta.</mark>
* **L'harness**: tutto ciò che sta tra l'umano e il modello e trasforma un completamento statistico in un flusso ingegneristico.

:::sidenote
Due livelli di harness engineering: il **runtime** agentico (esterno) e l'**architettura di progetto** (interno).
:::

L'harness però non è un semplice wrapper, ma oggetto di **harness engineering** su due livelli distinti: uno esterno e uno interno al progetto.

**1. Harness engineering esterno (il runtime agentico)**
Scegliere Claude Code invece di Codex, Agy, Pi o OpenCode significa adottare un sistema operativo agentico diverso. Anche a parità di modello sottostante, cambiano i system prompt di base, la gestione della finestra di contesto, la memoria, le strategie di planning e tracking. Sono scelte architetturali prese a monte da chi costruisce il runtime e condizionano profondamente il comportamento dell'agente. Inoltre il tailoring è diverso da sistema a sistema, e questo abilita personalizzazioni che vanno tenute in considerazione.

**2. Harness engineering interno (l'architettura di progetto)**
È lo spazio di manovra diretto di chi progetta l'harness sul proprio contesto applicativo. Le leve sono concrete:

* **Setup contestuale:** agenti, skill, hook, regole di dominio.
* **Tooling:** MCP, memory management, script deterministici, plugin.

Su questo secondo livello non basta configurare: con il **monitoraggio attivo** si misurano efficienza, efficacia e qualità dell'harness, trattandolo come un sistema da iterare e migliorare nel tempo.

Vista così, la proporzione dovrebbe essere chiara: l'LM è il componente più visibile, ma da solo sposta poco. <mark>È la qualità dell'harness che governa la resa reale di una sessione.</mark>

## Cosa dice la ricerca

Chi lavora tutti i giorni con gli agenti su codebase reali arriva presto a una conclusione intuitiva: nella maggior parte dei fallimenti il modello non ha "sbagliato a ragionare", ma è stato messo nelle condizioni di farlo. Contesto sporco, vincoli impliciti, tool mal esposti, nessuna verifica a valle.

:::sidenote
Fonti: [The Mismanaged Geniuses Hypothesis](https://alexzhang13.github.io/blog/2026/mgh/) · [Meta-Harness](https://arxiv.org/pdf/2603.28052). A parità di modello, fino a **6×** cambiando solo l'harness.
:::

Oggi questa intuizione non è più solo aneddotica da trincea: la ricerca sta iniziando a formalizzarla e a misurarla.

* **[The Mismanaged Geniuses Hypothesis](https://alexzhang13.github.io/blog/2026/mgh/) (Zhang, Li, Khattab):** i modelli di frontiera sono già capaci di molto più di ciò che otteniamo oggi. Il limite è che li ingabbiamo in scaffold fragili e decomposizioni rigide: quando un agente fallisce, spesso stiamo misurando l'inadeguatezza dello scaffold, non del modello.
* **[Meta-Harness](https://arxiv.org/pdf/2603.28052) (Lee et al.):** tratta l'harness per ciò che è, cioè codice stateful che governa contesto, tool e loop di esecuzione. A parità di modello, <mark>cambiare solo l'harness sposta le prestazioni fino a **6×** sullo stesso benchmark</mark>. Il punto chiave è il metodo: l'ottimizzazione funziona ispezionando le **tracce di esecuzione grezze** (non punteggi scalari o riassunti compressi) per risalire alla scelta di harness che ha causato il fallimento.

A rileggere questi due lavori con gli occhi di chi costruisce software ogni giorno, la convergenza è netta. La metafora dei *mismanaged geniuses* fotografa una dinamica che in ingegneria conosciamo benissimo: se inserisci uno sviluppatore senior in un progetto senza convenzioni chiare, con contesto frammentato e una pipeline di build rotta, l'output sarà mediocre, e nessuno darebbe la colpa al senior. Eppure con gli LM facciamo esattamente questo, aspettandoci che compensino da soli un ambiente non ingegnerizzato.

:::sidenote
Quando l'agente deraglia: leggi la **traccia grezza**, non aggiungere regole a tentoni.
:::

L'altro punto che coincide con la mia pratica quotidiana è l'insistenza di *Meta-Harness* sulle tracce grezze. Quando un agente deraglia, la reazione più comune è aggiungere l'ennesima regola nel prompt o nei file di istruzioni, procedendo a tentoni. Ispezionare invece la traccia reale (capire *quale* informazione mancava nel contesto, *quale* tool ha introdotto rumore, *in che punto* il loop ha perso aderenza) cambia del tutto mestiere: <mark>smetti di fare alchimia e inizi a fare debugging di un sistema</mark>.

L'intuizione sul campo regge dunque alla prova dei fatti: oggi la differenza la fai trattando l'harness come codice di produzione e chiudendo il loop diagnostico sulle tracce reali, non cambiando modello.

## La mia esperienza sul campo

Da tempo sto portando questi principi nella pratica quotidiana, sviluppando plugin e strumenti con un obiettivo preciso: trattare l'harness come un sistema ingegneristico modulare, non come una collezione di prompt accumulati per stratificazione.

:::sidenote
Quick link: [`claude-plugins`](https://github.com/MrBogomips/claude-plugins) · [`filierai`](https://mrbogomips.github.io/filierai-docs/it/) · [`eng-skills`](https://mrbogomips.github.io/eng-skills/it/) · [`ops-skills`](https://github.com/MrBogomips/eng-skills/tree/main/plugins/ops-skills) · [`ui-skills`](https://github.com/MrBogomips/eng-skills/tree/main/plugins/ui-skills) · [`sec-skills`](https://github.com/MrBogomips/eng-skills/tree/main/plugins/sec-skills)
:::

Questo lavoro oggi si articola su due livelli:

* **[`claude-plugins`](https://github.com/MrBogomips/claude-plugins):** il mio marketplace di skill e plugin per Claude Code. Raccoglie plugin di dominio tecnico ([`eng-skills`](https://mrbogomips.github.io/eng-skills/it/), [`ops-skills`](https://github.com/MrBogomips/eng-skills/tree/main/plugins/ops-skills), [`ui-skills`](https://github.com/MrBogomips/eng-skills/tree/main/plugins/ui-skills), [`sec-skills`](https://github.com/MrBogomips/eng-skills/tree/main/plugins/sec-skills), …) progettati tutti attorno a un principio semplice: **non cercare di rifare ciò che il modello sa già fare bene**. L'harness non deve sostituirsi al ragionamento dell'LM, ma colmare i vuoti di contesto, imporre vincoli di dominio e automatizzare ciò che è deterministico.
* **[`filierai`](https://mrbogomips.github.io/filierai-docs/it/) (WIP):** una *harness-factory* ancora in sviluppo, nata distillando l'esperienza di diversi casi concreti. Si appoggia in modo modulare ai plugin di dominio e sposta l'attenzione sul livello superiore: orchestrazione, steering ed evoluzione quantificata della factory agentica. L'obiettivo è automatizzare tanto l'impianto iniziale dell'harness quanto il suo ciclo di ottimizzazione.

### Le leve che hanno davvero spostato l'ago della bilancia

:::sidenote
Tre leve: intento chiaro ([`maieutic`](https://mrbogomips.github.io/skills/it/plugins/skills/maieutic/)), skill aggiornate ([`skill-maker`](https://mrbogomips.github.io/skills/it/plugins/skill-maker/)), **eval-first**.
:::

Nel tempo, tre meccanismi si sono dimostrati molto più incisivi di qualsiasi intervento estetico sui prompt:

1. **Definizione rigorosa dell'intento ([`maieutic`](https://mrbogomips.github.io/skills/it/plugins/skills/maieutic/)):** incapsulare il processo di definizione dei prompt in una skill maieutica elimina gran parte dell'ambiguità a monte. Prima di scrivere codice o attivare sub-agent, la skill guida l'agente a far emergere vincoli, edge case e criteri di accettazione.
2. **Skill calibrate sull'evoluzione dei modelli ([`skill-maker`](https://mrbogomips.github.io/skills/it/plugins/skill-maker/)):** le capacità degli LM crescono rapidamente. Produrre e aggiornare le skill tramite un plugin dedicato permette di ancorarle a ciò che i modelli *attuali* richiedono davvero, evitando di portarsi dietro istruzioni difensive scritte per generazioni precedenti.
3. **Approccio *eval-first* e revisione periodica delle ipotesi:** nessuna regola, skill o hook entra nell'harness senza una valutazione che ne dimostri l'utilità. Simmetricamente, le tesi su cui l'harness è costruito vanno rimesse in discussione periodicamente: <mark>un guardrail prezioso sei mesi fa oggi può essere solo rumore nel contesto</mark>.

### Chiudere il loop: misurare l'harness, non solo l'output

Senza un loop di qualità dedicato all'harness stesso, anche l'harness engineering degrada in tentativi alla cieca. È qui che la lezione di *Meta-Harness* diventa pratica operativa: ogni modifica a una skill, un agente, una regola o uno script va validata sul campo, non a sensazione.

Su un progetto attualmente in corso, l'adozione di una pipeline rigorosa, con tracciamento esplicito di fonti, riferimenti e valutazione sistematica degli artefatti prodotti, ha permesso di far evolvere l'harness in modo mirato e misurabile. Il risultato non è stato solo qualitativo: intervenire su skill, agenti, regole e script sulla base di riscontri reali ha portato a **maggiore throughput**, **minore consumo di risorse** (CPU, memoria, tempo e token) e **più coerenza** sull'intera codebase, e quindi a una qualità più alta.

## Un framework pratico per iniziare

:::sidenote
Cinque pratiche: tracce · less is more · verifica deterministica · eval-first e potatura · ingegneria classica.
:::

Non serve costruire una *harness-factory* fin dal primo giorno. Per alzare subito la resa di un sistema agentico bastano cinque pratiche operative:

1. **Osserva le tracce prima di toccare il setup.** Quando una sessione fallisce o brucia token senza convergere, evita di cambiare modello o aggiungere l'ennesima regola al prompt. Analizza la traccia di esecuzione grezza e cerca cosa mancava nel contesto, quale tool ha introdotto rumore o dove il loop ha perso aderenza. Non deve farlo per forza l'umano: un modello può essere anche più bravo a farlo. L'importante è progettare l'harness secondo principi di visibilità, perché le tracce esistano e siano leggibili.
2. **Taglia il rumore dal contesto: less is more.** Più istruzioni nella finestra non producono risultati migliori; spesso diluiscono i vincoli che contano. Carica le skill on demand, isola i sub-agent e tieni fuori dal contesto tutto ciò che non serve al passo corrente. E resisti alla tentazione di compensare ogni lacuna del modello con un'istruzione in più: il modello evolve e molte di quelle lacune le colmerà da solo.
3. **Separa ragionamento e verifica.** Non chiedere all'LM ciò che uno script deterministico fa meglio, più in fretta e a costo zero. Lascia al modello sintesi e decisioni non banali; sposta validazione, test e controlli architetturali su hook e tooling meccanico.
4. **Misura ogni modifica e pota periodicamente.** Tratta skill, regole e orchestrazioni come codice: ogni aggiunta deve superare una valutazione concreta (*eval-first*). Rivedi con regolarità ciò che hai accumulato: man mano che i modelli migliorano, i vecchi guardrail difensivi diventano solo zavorra.
5. **Non dimenticare l'ingegneria classica.** L'harness non vive nel vuoto: gira sopra la tua infrastruttura di sviluppo. Monitora pipeline di test, CI/CD e procedure di integrazione; rimuovi i colli di bottiglia, taglia i test inutili e imposta gerarchie di testing sensate per non sprecare risorse CI a ogni iterazione dell'agente. Gran parte dell'efficienza arriva ancora dalla buona vecchia ingegneria *human-driven*.

## I rischi da tenere sotto controllo

:::sidenote
Ogni nuova release del modello può destabilizzare l'harness: eval di riferimento, confronto delle tracce, rollback.
:::

Un harness ben ingegnerizzato non è immune da sorprese. <mark>Il rischio più insidioso è la degenerazione del modello di riferimento</mark>: la nuova release di un modello di frontiera può destabilizzare l'harness. Istruzioni calibrate sul comportamento della versione precedente vengono interpretate in modo diverso, skill che funzionavano smettono di attivarsi, loop che convergevano iniziano a divergere.

Ci auguriamo che queste catastrofi siano rare, ma l'esperienza insegna che esistono. <mark>Bisogna prepararsi a misurarle</mark>: tenere un insieme di eval di riferimento da rieseguire a ogni cambio di modello, confrontare le tracce prima e dopo, e poter tornare alla versione precedente finché l'harness non è stato riallineato.

## Oltre il modello del mese

Bruciare tempo e token per ottenere output mediocri non è un problema che si risolve aspettando la prossima release del modello di turno. Il nuovo modello arriverà, ma su una codebase reale continuerà a sbattere contro gli stessi attriti se l'ambiente attorno resta improvvisato.

Cambiare LM è una scelta tattica a scadenza breve. Investire sull'harness (contesto, strumenti deterministici, loop di qualità e fondamenta ingegneristiche solide) costruisce invece un asset che resta: sopravvive ai cambi di modello e moltiplica il valore di qualsiasi motore deciderai di metterci sotto.

Senza dimenticare l'ingrediente più importante della ricetta iniziale: noi. In fondo, <mark>siamo ancora il modello di frontiera da battere.</mark>
