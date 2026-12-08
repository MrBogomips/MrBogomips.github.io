---
title: 'Lo skill migliore? Quello che non scrivi'
description: 'Ho scritto uno skill per decidere se valga la pena scrivere uno skill. Più è facile costruire, più conta scegliere che cosa costruire.'
published: 2026-11-29
tags: [ai, claude-code, agents]
topic: 'Agentic Engineering'
emphasis: 'Quello che non scrivi'
project: skill-maker
hero: ../images/the-skill-you-dont-write.png
heroAlt: "Un uomo con la barba, a un banco da lavoro, la testa appoggiata a una mano, sorride mentre sistema un piccolo cubo viola in una valigetta aperta di pezzi di ricambio. Sul banco, una tazza, una lente, un taccuino con uno schizzo e un calibro. Accanto a lui, un piccolo dispositivo spinge una lunga barra viola dentro una macchina enorme di ingranaggi, un volano, tubi e un manometro."
---
Ho scritto uno skill per decidere se valga la pena scrivere uno skill.

Rileggendo la frase, mi rendo conto che potrebbe essere il primo sintomo di una dipendenza da agentic engineering. O il momento esatto in cui qualcuno dovrebbe togliermi l’accesso al terminale.

La mia idea iniziale era semplice (e tutt’altro che originale): costruire uno strumento per creare skill migliori, lo skill degli skill. Poi mi sono fermato a riflettere su una domanda che, da builder, tendo a pormi con sospetto ritardo:

**Ma questo skill serve davvero?**

Non se sia possibile realizzarlo: con gli agenti di oggi, tra un’idea e una directory piena di Markdown possono passare pochi minuti. Non se sia elegante o corredato da una documentazione che farebbe arrossire un progetto enterprise.

La domanda è più scomoda: <mark>**cosa aggiunge rispetto a quello che il modello sa già fare, o che l’harness mette già a disposizione?**</mark>

:::sidenote
Quick link: [`skill-new`](https://mrbogomips.github.io/skills/it/plugins/skill-maker/skill-new/), lo skill che decide se uno skill va scritto.
:::

Da questa domanda è nato [`skill-new`](https://mrbogomips.github.io/skills/it/plugins/skill-maker/skill-new/). Prima di aiutarmi a scrivere uno skill, prova a capire se dovrei scriverlo. E contempla un esito che, per uno strumento dedicato alla creazione, può sembrare un po’ controproducente: *lascia perdere*.

Ho investito tempo e token per costruire uno strumento che potrebbe consigliarmi di non investire tempo e token per costruire uno strumento. Messa così, forse la persona a cui andrebbe tolto il terminale sono davvero io.

Scherzi a parte, il problema non riguarda soltanto gli skill. Riguarda il modo in cui scegliamo **dove costruire** mentre modelli, harness e strumenti cambiano a una velocità che rende provvisoria buona parte delle nostre soluzioni.

## Prima di insegnare, verifica che non sappia già farlo

Quando immaginiamo uno skill, la tentazione è partire subito dalle istruzioni: descriviamo il ruolo dell’agente, definiamo il processo e, già che ci siamo, gli spieghiamo anche i principi fondamentali della disciplina. Dopotutto, non vorremo mica lasciare che prenda iniziative.

Ma cosa sarebbe successo se avessimo semplicemente chiesto al modello di svolgere quel compito?

Magari avrebbe prodotto proprio ciò che ci serviva. Magari avrebbe sbagliato solo un passaggio o dato risposte corrette cambiando formato a ogni esecuzione. <mark>Sono problemi diversi, che meritano soluzioni diverse.</mark>

:::sidenote
Prima la prova: criteri di fallimento, poi il modello *senza* lo skill. Solo dopo il verdetto.
:::

Per questo `skill-new` parte da una prova: definisce richieste realistiche e criteri di fallimento, poi osserva il modello *senza* lo skill. Solo dopo arriva il verdetto:

- **Go:** c’è un problema ricorrente e vale la pena affrontarlo con uno skill.
- **Reshape:** solo una parte dell’idea risponde a un problema osservato; conviene restringerla.
- **Drop:** non abbiamo trovato una ragione sufficiente per costruirlo.

Quest’ultimo è il mio preferito. Soprattutto perché è quello che richiede meno file da mantenere.

> Prima di insegnare qualcosa al modello, verifica che non sappia già farlo.

:::sidenote
La conoscenza generale in uno skill costa contesto e manutenzione. Al modello manca **il tuo contesto**.
:::

Uno skill che ripete conoscenze generali può occupare contesto e richiedere manutenzione senza aggiungere valore. Peggio: istruzioni nate per compensare i limiti di un modello potrebbero continuare a vincolare una versione successiva che non ne ha più bisogno.

Questo non significa che gli skill non debbano contenere conoscenza. Il modello può conoscere benissimo il Domain-Driven Design e non sapere nulla delle convenzioni del mio progetto o di una decisione architetturale presa la settimana scorsa. E continuo a preferire che non conosca spontaneamente tutti i dettagli interni della mia azienda.

La distinzione è tra ciò che il modello sa già usare e **il contesto che dobbiamo aggiungere noi** perché il risultato sia utile.

## Non reinventare la ruota. Soprattutto se gira già

Una volta stabilito che uno skill merita di esistere, rimane una domanda: **dobbiamo davvero costruire tutto noi?**

`skill-new` non pretende di incorporare ogni tecnica necessaria a realizzare uno skill, un hook o un agente. In base al lavoro, rimanda a strumenti specializzati, inclusi quelli di Anthropic: per esempio `skill-creator` per alcuni tipi di skill e `plugin-dev` quando servono componenti come hook o agenti. Se uno strumento non è disponibile, prevede un percorso alternativo e rende esplicito a cosa si rinuncia.

<mark>Il suo valore sta nel criterio: capire **se** costruire, **che cosa** costruire e **quale percorso seguire**.</mark>

Potrei copiare tutte le istruzioni di authoring nel mio skill e costruire un paio di script che facciano cose già disponibili altrove. Avrei la soddisfazione di un sistema completo. Poi Anthropic aggiornerebbe i suoi strumenti e io avrei un sistema completo da aggiornare.

:::sidenote
**Thin layer**: lo skill orienta capacità che esistono già, non le ricostruisce.
:::

Mi piace pensare allo skill come a un **thin layer**: uno strato sottile che orienta capacità già disponibili verso un obiettivo preciso. Nel caso di `skill-new`, quello strato contiene il mio criterio per verificare il bisogno, scegliere il percorso e controllare il risultato.

> Uno skill non deve essere un’enciclopedia tascabile né un framework travestito da file Markdown. Deve aggiungere il necessario perché le capacità disponibili producano il risultato che ci serve.

Delegare richiede comunque di valutare dipendenze, compatibilità e aggiornamenti. Ma anche ciò che scriviamo noi ha un costo, e quel costo continua dopo il primo risultato funzionante.

## Cerca il divario, non il pretesto per costruire

:::sidenote
Cerca un **divario osservabile**: un errore ricorrente, un passaggio saltato, un formato incoerente, un contesto mancante.
:::

Come facciamo a capire dove intervenire? Cercando un divario osservabile tra il risultato che otteniamo e quello di cui abbiamo bisogno.

Può essere un errore ricorrente, un passaggio saltato, un formato instabile o un vincolo ignorato. Oppure può mancare il contesto: il modello non conosce le convenzioni del progetto o le decisioni già prese dal team.

Sono motivi per intervenire, ma non richiedono necessariamente uno skill. Se manca un’informazione, potrebbe bastare renderla disponibile. Per un formato stabile può servire un template; per un controllo che deve dare sempre lo stesso risultato, uno script deterministico. Se l’harness offre già il meccanismo necessario, possiamo usare quello.

Se invece un comportamento va guidato attraverso più passaggi, con criteri e verifiche ripetibili, uno skill potrebbe essere la risposta giusta.

**Partiamo dal problema, non dal componente che abbiamo voglia di costruire.**

Detta così sembra una banalità. Poi scopri un nuovo meccanismo dell’harness e, prima ancora di finire la documentazione, stai già cercando un progetto in cui usarlo. Ogni riferimento alla mia attività recente è puramente autobiografico.

<mark>C’è anche differenza tra immaginare che il modello *possa* sbagliare e osservare che **ha sbagliato proprio lì**.</mark> Per questo `skill-new` chiede di stabilire i criteri di fallimento prima delle prove e di ripeterle dopo la costruzione, con gli stessi criteri. Poche esecuzioni non dimostrano l’affidabilità assoluta, ma offrono un punto di partenza più solido della mia convinzione che serva uno skill perché avevo una bella idea per uno skill.

## Il tuo tool ha una data di scadenza. Solo che non la conosci ancora

Gli skill non sono gli unici candidati a diventare superflui. Lo stesso vale per i tool che costruiamo per migliorare l’esperienza con gli harness.

Manca una funzionalità, un passaggio è scomodo, un’informazione non è visibile come vorremmo. Realizziamo un tool, funziona e ci fa risparmiare tempo. Poi arriva un aggiornamento dell’harness e la funzionalità compare tra quelle native.

Possiamo essere contenti perché il problema è stato risolto, oppure difendere per principio il nostro tool, aggiungendo un layer di compatibilità, un sistema di configurazione e magari una roadmap. Indovina quale opzione è più divertente per un builder.

:::sidenote
Un tool che colma un limite di UX: metti in conto di rivederlo o abbandonarlo entro **3-6 mesi**.
:::

Non è un invito a smettere di costruire: un tool utile per sei mesi può essere stato un ottimo investimento. Ma se compensiamo un limite di UX di un prodotto che evolve rapidamente, <mark>conviene mettere in conto di dover rivedere o abbandonare la soluzione anche nel giro di tre-sei mesi</mark>. Non è una previsione sulla prossima release; è un’ipotesi di lavoro che può guidare le nostre scelte.

Quanto deve essere sofisticato il tool? Quanto costa mantenerlo e rimuoverlo? Sto risolvendo un problema specifico o sto replicando una funzionalità generica che il team del prodotto potrebbe già avere in roadmap?

Non possiamo conoscere i piani dei provider. Ma competere con chi sviluppa il modello o l’harness sulle funzionalità più vicine al suo prodotto significa partire con meno informazioni e meno risorse. Preferisco investire su ciò che conosco meglio io: **il mio contesto, i miei obiettivi e i risultati che voglio ottenere**.

> Una soluzione può aver avuto successo e meritare comunque di essere dismessa.

Se il mio tool ha risolto un problema per sei mesi e poi è diventato superfluo, ho comunque guadagnato sei mesi di utilità ed esperienza. Devo solo evitare che l’investimento passato diventi un motivo per continuare a mantenerlo.

## Il mestiere del builder

<mark>**Più è facile costruire, più diventa importante scegliere che cosa costruire.**</mark>

I modelli di frontiera offrono capacità sempre maggiori; gli harness aggiungono strumenti e integrazioni. A noi spetta capire quale problema stiamo risolvendo, quali risultati consideriamo accettabili e dove esista ancora un divario che meriti il nostro intervento.

A volte il contributo migliore sarà uno skill. Altre volte uno script, un template, una riga di contesto o una funzionalità già disponibile. E qualche volta sarà decidere che non serve aggiungere nulla.

`skill-new` nasce da questa convinzione. Non pretende di avere la risposta per ogni situazione; prova a rendere più difficile saltare la domanda.

Lo skill migliore, quindi, potrebbe davvero essere quello che non hai bisogno di scrivere.

Anche se, conoscendomi, probabilmente avrò già aperto un nuovo repository per spiegare come sono arrivato a questa conclusione.
