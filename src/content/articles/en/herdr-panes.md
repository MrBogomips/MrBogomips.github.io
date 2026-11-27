---
title: "Coding agents side by side in Herdr panes"
description: "How herdr-tools opens one pane per coding agent, follows what each one writes, and keeps long tasks running while you work elsewhere."
published: 2026-11-12
tags: [herdr, agents]
topic: Agents
emphasis: Herdr panes
product: herdr-tools
---

A terminal multiplexer already splits the screen; what it lacks is a notion of agents. herdr-tools
adds one command per job: start an agent in a new pane, follow its output, or stop it cleanly.

## One pane per agent

Each agent gets its own pane and its own working directory, so <mark>two agents never write to the same
files</mark>. The pane title shows what the agent is doing.

:::sidenote
The pane title comes from the agent's last status line, so it changes as the task moves on.
:::

## Following the output

`herdr-tools follow` attaches to a pane and prints what the agent writes, without taking the
keyboard away from it. The [install guide](https://mrbogomips.github.io/herdr-tools/guides/install/)
lists every command.
