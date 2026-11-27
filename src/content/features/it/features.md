---
title: Strumenti di scrittura della documentazione
description: Avvisi, blocchi di codice con titolo e didascalia, figure, tabelle e diagrammi, scritti allo stesso modo sul blog e su ogni sito di documentazione.
published: 2026-11-05
tags: [writing]
---

Questa pagina mostra ogni strumento di scrittura della documentazione. Lo stesso file lo costruisce
anche il blog, così i due tipi di sito lo mostrano con lo stesso markup. Una <mark>frase evidenziata</mark>
usa l'elemento `mark`.

## Avvisi

:::note
herdr-tools legge le impostazioni una volta sola, quando si apre uno spazio di lavoro.
:::

:::tip
Esegui `herdr-tools config` per vedere da quale file viene ogni impostazione.
:::

:::warning[Prima di aggiornare]
Chiudi prima ogni pannello degli agenti: l'aggiornamento riavvia i pannelli.
:::

:::caution
Un pannello chiuso a mano perde l'output non ancora salvato.
:::

:::danger
`herdr-tools reset` cancella ogni sessione salvata e non si può annullare.
:::

:::sidenote
Una nota a margine sta nel margine di un articolo del blog e in modo semplice in una pagina di documentazione.
:::

:::pullquote
Un solo sorgente Markdown, **due tipi di sito**.
:::

## Codice

```js title="pane.js" caption="Un pannello per ogni agente."
// un pannello per agente, una cartella per pannello
import { openPane } from "herdr-tools";

export async function start(agent) {
  const pane = await openPane({ title: agent.name, cwd: agent.dir });
  return pane.id;
}
```

```sh
herdr-tools follow --pane 2
```

## Figura

![Tre pannelli di agenti affiancati, ognuno con il suo compito](../../../assets/panes.svg "Tre agenti, un pannello ciascuno.")

## Tabella

| Comando | Che cosa fa |
|---|---|
| `start` | Apre un agente in un nuovo pannello |
| `follow` | Stampa ciò che scrive l'agente di un pannello |

## Diagrammi

```mermaid
flowchart LR
  accTitle: Agenti e worktree
  accDescr: Ogni agente lavora nel suo worktree, e ogni worktree confluisce in main.
  a1[agente · ricerca] --> w1[worktree-ricerca]
  a2[agente · feed] --> w2[worktree-feed]
  w1 --> main
  w2 -->|pull request| main
%% ink1: main
%% ink2: w1 w2
%% ink3: a1 a2
%% hot: w2>main
```

```mermaid
sequenceDiagram
  accTitle: Un passaggio di consegne tra due agenti
  accDescr {
    Il primo agente scrive un file di consegne;
    il secondo lo legge prima di iniziare.
  }
  participant primo
  participant consegne
  participant secondo
  primo->>consegne: scrive le consegne
  consegne->>secondo: le legge per prime
  secondo-->>primo: fatto
%% ink1: secondo
%% ink2: consegne
%% hot: consegne>secondo
```

```mermaid
stateDiagram-v2
  accTitle: Gli stati di un pannello
  accDescr: Un pannello è fermo, in corso o bloccato, e finisce concluso.
  direction LR
  [*] --> fermo
  fermo --> attivo: richiesta
  attivo --> bloccato: serve input
  bloccato --> attivo: risposta
  attivo --> concluso: exit 0
%% ink1: concluso
%% ink2: attivo
%% ink3: bloccato
%% hot: attivo>concluso
```

```mermaid
erDiagram
  accTitle: Spazi di lavoro e pannelli
  accDescr: Uno spazio di lavoro ha molti pannelli e un file di impostazioni.
  SPAZIO ||--o{ PANNELLO : apre
  SPAZIO ||--|| IMPOSTAZIONI : legge
  PANNELLO {
    int id
    string titolo
  }
%% ink1: SPAZIO
```

```mermaid
classDiagram
  accTitle: Pannelli e schede
  accDescr: Una scheda contiene molti pannelli.
  class Pannello {
    +int id
    +leggi() String
  }
  class Scheda {
    +String titolo
    +pannelli() Pannello[]
  }
  Scheda "1" o-- "molti" Pannello
%% ink1: Pannello
```

```mermaid
xychart-beta
  accTitle: Tempo di build per numero di agenti
  accDescr: La build dura 18 minuti con un agente e 5 minuti con cinque.
  title "Tempo di build per numero di agenti"
  x-axis [1, 2, 3, 4, 5]
  y-axis "minuti" 0 --> 20
  bar [18, 10, 7, 6, 5]
```
