---
title: "Quando usare i microservizi nell’era degli AI Agent (e quando no)"
seoTitle: "Microservizi nell’era degli AI Agent · MrBogomips"
description: "Il problema non sono i microservizi (è il monolite che ci hai messo dentro)"
published: 2026-12-24
tags: [ai, agents, architecture, ddd]
topic: 'Software Architecture'
---
Ogni tanto sui social torna virale lo stesso sfogo, quasi sempre con i soliti numeri: *«4 sviluppatori, 12 microservizi. Per modificare una funzionalità dobbiamo toccare 5 servizi, aggiornare 3 API, fare 5 deploy nell'ordine giusto e pregare che Kubernetes regga. Ma non dovevano essere indipendenti?»*

È uno scenario talmente diffuso da far sorridere amaramente chiunque lavori nel software da più di qualche anno. Il dolore che descrive è reale. Il problema è che, quasi sempre, in questi sfoghi si confonde il sintomo con la causa.

Se per rilasciare una modifica devi coordinare cinque deploy in sequenza, non hai un problema con i microservizi. <mark>Hai progettato un monolite e l'hai semplicemente deployato in processi separati.</mark>

## Isolamento esecutivo vs. Isolamento logico

Uno degli equivoci più costosi dell'ingegneria del software moderna è trattare i microservizi come una panacea per la stabilità del sistema. L'idea di fondo è seducente: *«Se spezzo tutto in processi separati, quando cade un pezzo il resto continua a funzionare»*.

:::sidenote
**Isolamento esecutivo**: processi separati. **Isolamento logico**: confini netti nel dominio. Il primo non dà il secondo.
:::

Il risultato è che si concentra tutta l'attenzione sull'**isolamento esecutivo** (container, orchestratori, pipeline indipendenti, service mesh) sottostimando completamente l'effort e l'analisi necessari per l'**isolamento logico**.

Senza confini netti nel dominio, separare i processi non ti dà resilienza: ti dà solo latenza di rete al posto delle chiamate in-process, transazioni distribuite al posto di quelle ACID e un debugging dieci volte più complesso. <mark>Hai pagato tutto il costo operativo della distribuzione senza incassarne nessuno dei benefici.</mark>

> Un sistema accoppiato logicamente rimane un monolite, anche se lo fai girare su dodici pod diversi.

## Il fattore organizzativo e la trappola dello Shared Kernel

I microservizi non nascono per «fare figo» né per risolvere problemi puramente tecnici. Esprimono il loro vero valore soprattutto sul piano organizzativo: servono a **supportare fisicamente la compartimentazione dei team di sviluppo**, permettendo a gruppi distinti di evolvere in autonomia veri **Bounded Context** e sottodomini isolati.

Quando invece hai 4 sviluppatori che gestiscono 12 servizi, il rapporto **servizi / developer** supera abbondantemente il 2. In queste condizioni, garantire l'indipendenza funzionale e architetturale diventa quasi impossibile.

:::sidenote
**Shared Kernel** (Domain-Driven Design): la parte di modello che più contesti condividono. Va tenuta piccola.
:::

Il motivo è semplice: <mark>serve una disciplina ferrea per impedire allo **Shared Kernel** di crescere a dismisura quando a essere «shared» sono i cervelli degli stessi sviluppatori.</mark> Se la stessa persona la mattina lavora sul servizio A e il pomeriggio sul servizio B — magari sotto pressione di consegna e senza una seniority architetturale solida — la tentazione di condividere modelli, scorciatoie e assunzioni implicite è praticamente irresistibile. In pochi mesi i confini evaporano e resta solo l'overhead infrastrutturale.

## Cosa intendiamo davvero per «funzionalità»?

C'è poi un punto che nei dibattiti online viene sempre dato per scontato: *«Per una funzionalità devo modificare 5 servizi»*. Detta così, questa frase non dimostra nulla contro i microservizi. Bisognerebbe prima capire cosa si intende per «funzionalità»:

- **Se è una modifica locale a un singolo processo di business**, il fatto che impatti 5 servizi è la prova schiacciante che il dominio è stato modellato male o che i confini sono stati tracciati per strati tecnici (es. un servizio per entità CRUD) invece che per capacità di business.
- **Se invece è un'iniziativa trasversale** che legittimamente coinvolge più sottodomini (es. una nuova politica di fatturazione che impatta ordini, pagamenti e notifiche), allora <mark>il problema non è che vengano toccati più servizi, ma il fatto che tu debba *rilasciarli insieme nell'ordine giusto*.</mark> In un'architettura progettata bene, i contratti retrocompatibili, il versioning delle API e la comunicazione asincrona servono esattamente a evitare i rilasci sincronizzati.

```mermaid
flowchart LR
  accTitle: Una modifica tocca 5 servizi: dov'è il problema?
  accDescr: Una modifica tocca 5 servizi. Se è locale a un solo processo di business, i confini del dominio sono sbagliati. Se è un'iniziativa trasversale, conta come si rilascia: se i servizi vanno rilasciati insieme e in ordine, mancano i contratti retrocompatibili, il versioning e la comunicazione asincrona; se ognuno esce per conto suo, l'architettura funziona.
  A[Tocca 5 servizi] --> B{Che modifica è?}
  B -->|locale| C[Confini sbagliati]
  B -->|trasversale| D{Rilasci insieme?}
  D -->|sì, in ordine| E[Contratti da rivedere]
  D -->|no| F[Va bene così]
%% ink1: C E
%% hot: D>E
```

## Il cambio di paradigma: 4 architetti e orde di AI Agent

Fino a poco tempo fa, la regola empirica era chiara: con un team di 4 persone, resta sul monolite modulare e non complicarti la vita.

:::sidenote
Il collo di bottiglia si sposta: dalla capacità di scrivere codice alla **qualità del design a monte**.
:::

Oggi, però, quell'equazione sta cambiando. Nell'era dei coding agent di livello senior, il collo di bottiglia non è più la capacità di scrivere e mantenere codice su più repository. **4 architetti** — attenzione: *architetti*, non semplici esecutori — supportati da agenti AI ben orchestrati possono effettivamente permettersi di governare un'architettura a microservizi progettata come si deve.

La condizione resta però invariata, anzi diventa ancora più critica: **la qualità del design a monte**. Gli agenti possono assorbire la fatica implementativa, scrivere test di contratto, mantenere la coerenza delle interfacce e gestire il boilerplate infrastrutturale. Ma <mark>se gli dai in pasto un dominio confuso e confini sbagliati, l'unica cosa che otterrai sarà un monolite distribuito generato dieci volte più velocemente.</mark>

---

La scelta tra monolite e microservizi non è una guerra di religione e non si risolve contando quanti sviluppatori siedono nella stanza. Si risolve rispondendo con onestà a due domande: *abbiamo davvero capito i confini del nostro dominio?* e *abbiamo la disciplina necessaria per farli rispettare nel tempo?*

Senza questa disciplina, il monolite diventerà una Big Ball of Mud e i microservizi diventeranno una Big Ball of Mud distribuita. E tra le due, almeno la prima non ti costringe a cercare il bug in mezzo a Kubernetes.
