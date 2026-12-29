---
title: 'Hai capito la domanda?'
description: 'Rispondere a un agente è facile. Capire che cosa ci sta chiedendo, in un progetto complesso, molto meno. Per questo ho costruito AskStage.'
published: 2026-12-30
tags: [ai, claude-code, agents]
topic: 'Agentic Engineering'
project: askstage
---

«Sì, procedi.»

L’ho scritto a un agente più volte di quante mi piaccia ammettere. La domanda sembrava chiara, l’opzione consigliata sembrava ragionevole e io avevo altro da fare. Qualche ora dopo scoprivo di aver preso una decisione. Non sapevo bene quale.

L’agente aveva fatto il suo dovere: aveva chiesto. Ero io a non aver capito la domanda.

<mark>Con un agente rispondere è il meno; la parte difficile è capire davvero che cosa ci sta chiedendo.</mark>

:::engraving{yellow="0.53,0.82"}
![Incisione: al banco di un archivio un impiegato porge un foglietto a un uomo in cappotto, che lo firma con gli occhi sull’orologio da taschino. Alle spalle dell’impiegato si alza una montagna di fascicoli legati. Il foglietto è giallo.](../images/did-you-get-the-question.webp "Una firma qui. Il resto è solo contesto.")
:::

## Una domanda breve, un contesto enorme

Quando un agente ci rivolge una domanda, ha potenzialmente analizzato una grande quantità di informazioni: specifiche, decisioni precedenti, codice, riferimenti online. Poi riassume tutto in due righe e tre opzioni, magari con una già consigliata.

La domanda è corretta, ma troppo sintetica per chi quei file non li ha davanti.

:::sidenote
L’agente chiede **dopo** aver letto. Noi rispondiamo **prima** di averlo fatto.
:::

In un progetto piccolo il contesto lo abbiamo in testa. In un progetto ampio dobbiamo ricostruirlo: cercare il documento, ritrovare la decisione, aprire il codice, capire che cosa cambia tra la prima opzione e la seconda e generalmente questo si traduce in una chat serrata con l’agente per ottenere i pezzi mancanti o poco chiari. Tutto questo per rispondere «2».

Possiamo fare quel lavoro ogni volta, oppure fidarci dell’opzione consigliata. A metà pomeriggio, alla decima domanda, è evidente quale delle due strade è più comoda e gratificante per un essere umano.

<mark>Il problema non è che l’agente faccia troppe domande, ma che ci chieda di decidere senza darci ciò che serve per farlo e in una forma gratificante da consumare.</mark> E più il lavoro con l’agente è intenso, più queste decisioni si accumulano.

## Portare il contesto accanto alla domanda

Per questo ho costruito [AskStage](https://mrbogomips.github.io/askstage/it/), un plugin open source per Claude Code, Codex e Antigravity CLI. Quando mi aspetto domande complesse lo avvio: invece di scriverle nel terminale, l’agente prepara una pagina e me la mostra nel browser, su una bacheca che gira in locale.

La pagina prende la forma che serve: un diagramma da esplorare, un piano da modificare, un confronto tra opzioni, un documento da approvare. Intorno ci sono l’elenco delle domande, le fonti e una chat con l’agente.

Le fonti sono la parte a cui tengo di più. Con [un clic su una citazione](https://mrbogomips.github.io/askstage/it/links/#citations) apro il documento o il codice accanto alla domanda, alle righe indicate. Se un passaggio non è chiaro, [chiedo all’agente proprio di quello](https://mrbogomips.github.io/askstage/it/links/#enlarged).

:::sidenote
Guardo, chiedo, faccio cambiare, decido. **Una conversazione, non un modulo.**
:::

E se la domanda è posta male o manca l’opzione che avrei scelto, [faccio riscrivere la pagina](https://mrbogomips.github.io/askstage/it/answering/#change). Le risposte che avevo già dato restano.

Quando sono convinto, [rivedo le risposte](https://mrbogomips.github.io/askstage/it/answering/#review) e le invio. Fino a quel momento l’agente non le riceve. <mark>L’agente prepara la decisione, ma la decisione resta mia.</mark>

Alla fine la gratificazione non sta nella bella interfaccia: nasce dall’avere accesso, in modo fruibile e integrato, a tutte le informazioni che servono per capire che cosa mi viene chiesto.

## Tre casi reali

Vengono dal mio lavoro. I progetti sono riservati, quindi niente nomi e niente schermate: racconto le domande.

### Quale architettura?

Dovevo progettare un pezzo di un’architettura complessa. Le opzioni erano più di una e tutte, descritte in tre righe, sembravano ragionevoli. È il difetto delle descrizioni in tre righe.

Sulla bacheca le ho viste come component diagram alternativi, uno per opzione. Messi a confronto, mostravano ciò che un elenco di pro e contro nasconde: quali componenti si parlano, da chi dipendono, dove passa il confine.

Poi la domanda si è ristretta a una sola interazione, quella critica. Qui è servito un sequence diagram, con il passaggio delicato in evidenza e i riferimenti alla documentazione e all’implementazione. <mark>Non dovevo fidarmi del disegno: potevo aprire la fonte e controllare.</mark>

:::sidenote
Da provare: il prompt per [decidere sull’architettura con il codice sottomano](https://mrbogomips.github.io/askstage/it/prompts/#architecture).
:::

Ho corretto i diagrammi insieme all’agente, un giro dopo l’altro, fino alla soluzione che cercavo. Per ragionare sulla progettazione ho usato [`eng-skills`](https://mrbogomips.github.io/eng-skills/it/), per i diagrammi [`artifacts`](https://mrbogomips.github.io/artifacts/it/): due miei plugin che con AskStage lavorano bene.

### Il piano regge?

Il secondo caso non riguarda il codice. Avevo il materiale di un progetto già elaborato e dovevo ricavarne un cronoprogramma ibrido, in parte predittivo e in parte agile.

«Il piano va bene?» è una domanda a cui è facile rispondere sì. Basta non guardare le dipendenze.

Io le ho guardate. Sulla bacheca ho lavorato su un piano visuale, ho verificato i vincoli e i rischi e ho discusso con l’agente quello che non tornava. Il piano è finito su Jira solo dopo. Qui, accanto ad `artifacts`, ho usato [`pm-skills`](https://mrbogomips.github.io/pm-skills/it/), il plugin che ho costruito per il lavoro del project manager.

:::sidenote
Da provare: il prompt per [pianificare un rilascio](https://mrbogomips.github.io/askstage/it/prompts/#plan).
:::

L’ordine conta: <mark>prima ho capito il piano, poi l’ho trasformato in ticket.</mark> Il contrario è più rapido, almeno fino alla prima riunione di avanzamento.

### Perché è lento?

Il terzo caso è la review di un’implementazione. Bug veri non ce n’erano: il codice faceva quello che doveva, ma troppo lentamente per i requisiti prestazionali. Questo lo sapevo già. Mi mancava la causa.

:::sidenote
Nella documentazione: come una pagina [cita il codice e lo apre accanto alla domanda](https://mrbogomips.github.io/askstage/it/links/#page-citations).
:::

Sulla bacheca ho esplorato nello stesso posto la documentazione del progetto e i diagrammi UML che riassumevano l’implementazione, con i riferimenti diretti al codice. Partivo dal disegno, arrivavo alle righe e tornavo indietro. Così ho trovato la causa.

<mark>Un diff mostra che cosa è cambiato. Non dice se il risultato è quello che avevamo progettato</mark>, requisiti di performance compresi.

## Quando basta il terminale

Non tutte le domande meritano una pagina. Se devo scegliere il nome di un file o confermare un passaggio ovvio, il terminale va benissimo: leggo, rispondo, continuo.

AskStage serve quando la domanda è articolata: più decisioni che dipendono l’una dall’altra, conseguenze che si capiscono meglio vedendole, un documento da discutere prima di approvarlo. La documentazione aiuta a [scegliere tra bacheca e terminale](https://mrbogomips.github.io/askstage/it/best-use/#board-or-terminal) e, per le scelte da cui è costoso tornare indietro, a [preparare una sessione approfondita](https://mrbogomips.github.io/askstage/it/best-use/#deep). Per avviare AskStage si scrive `/askstage` (`$askstage` in Codex).

:::sidenote
Un diagramma ordinato non è un diagramma corretto. **Apri le fonti.**
:::

C’è poi un’avvertenza. <mark>La pagina la prepara l’agente, e una pagina ben fatta convince anche quando è sbagliata.</mark> Per questo le fonti stanno accanto alla domanda: vanno aperte, almeno per le affermazioni che potrebbero farci cambiare idea.

## Decidere è anche conoscere

C’è un effetto che all’inizio avevo sottovalutato. Quando un agente scrive gran parte del codice, è facile ritrovarsi con un prodotto che funziona e che conosciamo poco.

Le domande sono una buona occasione per rimediare. Per rispondere bene devo guardare come sono collegati i componenti, da che cosa dipende il piano, dove il codice si allontana dal progetto. Alla fine ho preso una decisione e so qualcosa in più di quello che sto costruendo.

<mark>Ogni domanda che capisco è un pezzo di prodotto che torna a essere mio.</mark>

Continuerò a scrivere «sì, procedi». Vorrei solo sapere, ogni volta, a che cosa sto dicendo sì.

## Risorse

**Per cominciare**

- [La documentazione di AskStage](https://mrbogomips.github.io/askstage/it/)
- [Installazione](https://mrbogomips.github.io/askstage/it/install/) in Claude Code, Codex e Antigravity CLI
- [Una prima sessione](https://mrbogomips.github.io/askstage/it/first-session/), passo per passo
- [Il video](https://youtu.be/QbF88PJRAco): una decisione dall’inizio alla fine, su un progetto inventato

**Per approfondire**

- [Usare AskStage al meglio](https://mrbogomips.github.io/askstage/it/best-use/)
- [Galleria di prompt](https://mrbogomips.github.io/askstage/it/prompts/) da copiare e adattare
- [Privacy e sicurezza](https://mrbogomips.github.io/askstage/it/security/): che cosa resta in locale e che cosa può fare una pagina
- [Il codice su GitHub](https://github.com/MrBogomips/askstage)

**I plugin che ho usato insieme**

- [`eng-skills`](https://mrbogomips.github.io/eng-skills/it/) per la progettazione
- [`pm-skills`](https://mrbogomips.github.io/pm-skills/it/) per la pianificazione
- [`artifacts`](https://mrbogomips.github.io/artifacts/it/) per diagrammi, piani e report
