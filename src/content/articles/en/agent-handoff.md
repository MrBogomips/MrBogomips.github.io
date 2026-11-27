---
title: "Handing a task from one agent to the next"
description: "Why a task handed between coding agents needs a written handoff, and how herdr-tools passes one along with the pane that ran it."
published: 2026-11-20
tags: [herdr, agents]
topic: Agents
emphasis: the next
product: herdr-tools
---

Long tasks outlive the agent that started them. When one agent stops, the next one needs to know
what was done, what is left and where the files are.

## A written handoff

herdr-tools writes the handoff as a short file next to the work, and the next agent reads it before
it touches anything.
