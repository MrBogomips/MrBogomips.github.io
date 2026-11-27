---
title: Writing features of the documentation
description: Callouts, code blocks with titles and captions, figures, tables and diagrams, written the same way on the blog and on every docs site.
published: 2026-11-05
tags: [writing]
---

This page shows every writing feature of the documentation. The same file is built by the blog, so
both kinds of site render it with the same markup. A <mark>highlighted phrase</mark> uses the
`mark` element.

## Callouts

:::note
herdr-tools reads its settings once, when a workspace opens.
:::

:::tip
Run `herdr-tools config` to see which file each setting came from.
:::

:::warning[Before you upgrade]
Close every agent pane first: an upgrade restarts the panes.
:::

:::caution
A pane closed by hand loses the output that was not saved.
:::

:::danger
`herdr-tools reset` deletes every saved session and cannot be undone.
:::

:::sidenote
A side note sits in the margin of a blog article and plainly on a docs page.
:::

:::pullquote
One Markdown source, **two kinds of site**.
:::

## Code

```js title="pane.js" caption="One pane for each agent."
// one pane per agent, one directory per pane
import { openPane } from "herdr-tools";

export async function start(agent) {
  const pane = await openPane({ title: agent.name, cwd: agent.dir });
  return pane.id;
}
```

```sh
herdr-tools follow --pane 2
```

## Figure

![Three agent panes side by side, each running its own task](../../assets/panes.svg "Three agents, one pane each.")

## Table

| Command | What it does |
|---|---|
| `start` | Opens an agent in a new pane |
| `follow` | Prints what a pane's agent writes |

## Diagrams

```mermaid
flowchart LR
  accTitle: Agents and worktrees
  accDescr: Each agent works in its own worktree, and every worktree merges into main.
  a1[agent · search] --> w1[worktree-search]
  a2[agent · feed] --> w2[worktree-feed]
  w1 --> main
  w2 -->|pull request| main
%% ink1: main
%% ink2: w1 w2
%% ink3: a1 a2
%% hot: w2>main
```

```mermaid
sequenceDiagram
  accTitle: A handoff between two agents
  accDescr {
    The first agent writes a handoff file;
    the second reads it before it starts.
  }
  participant first
  participant handoff
  participant second
  first->>handoff: write the handoff
  handoff->>second: read it first
  second-->>first: done
%% ink1: second
%% ink2: handoff
%% hot: handoff>second
```

```mermaid
stateDiagram-v2
  accTitle: The states of an agent pane
  accDescr: A pane is idle, running or blocked, and ends done.
  direction LR
  [*] --> idle
  idle --> running: prompt
  running --> blocked: needs input
  blocked --> running: answer
  running --> done: exit 0
%% ink1: done
%% ink2: running
%% ink3: blocked
%% hot: running>done
```

```mermaid
erDiagram
  accTitle: Workspaces and panes
  accDescr: A workspace has many panes and one settings file.
  WORKSPACE ||--o{ PANE : opens
  WORKSPACE ||--|| SETTINGS : reads
  PANE {
    int id
    string title
  }
%% ink1: WORKSPACE
```

```mermaid
classDiagram
  accTitle: Panes and tabs
  accDescr: A tab holds many panes.
  class Pane {
    +int id
    +read() String
  }
  class Tab {
    +String title
    +panes() Pane[]
  }
  Tab "1" o-- "many" Pane
%% ink1: Pane
```

```mermaid
xychart-beta
  accTitle: Build time by number of agents
  accDescr: The build takes 18 minutes with one agent and 5 minutes with five.
  title "Build time by number of agents"
  x-axis [1, 2, 3, 4, 5]
  y-axis "minutes" 0 --> 20
  bar [18, 10, 7, 6, 5]
```
