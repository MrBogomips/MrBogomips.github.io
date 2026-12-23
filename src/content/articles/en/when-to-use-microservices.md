---
title: "When to use microservices in the age of AI agents (and when not to)"
seoTitle: "Microservices in the age of AI agents · MrBogomips"
description: "The problem isn’t microservices (it’s the monolith you put inside them)"
published: 2026-12-24
tags: [ai, agents, architecture, ddd]
topic: 'Software Architecture'
---
Every so often the same rant goes viral on social media, almost always with the usual numbers: *"4 developers, 12 microservices. To change one feature we have to touch 5 services, update 3 APIs, run 5 deploys in the right order and pray that Kubernetes holds up. Weren't they supposed to be independent?"*

It's such a common scenario that it gets a bitter smile out of anyone who has worked in software for more than a few years. The pain it describes is real. The problem is that these rants almost always mistake the symptom for the cause.

If releasing a change means coordinating five deploys in sequence, you don't have a problem with microservices. <mark>You designed a monolith and simply deployed it as separate processes.</mark>

## Execution isolation vs. logical isolation

One of the costliest misconceptions in modern software engineering is treating microservices as a cure-all for system stability. The underlying idea is seductive: *"If I split everything into separate processes, when one piece goes down the rest keeps working"*.

:::sidenote
**Execution isolation**: separate processes. **Logical isolation**: clear boundaries in the domain. The first doesn't give you the second.
:::

The result is that all the attention goes to **execution isolation** (containers, orchestrators, independent pipelines, service meshes), while the effort and analysis needed for **logical isolation** are completely underestimated.

Without clear boundaries in the domain, separating the processes doesn't give you resilience: it only gives you network latency instead of in-process calls, distributed transactions instead of ACID ones and debugging that is ten times more complex. <mark>You've paid the full operational cost of distribution without collecting any of its benefits.</mark>

> A logically coupled system is still a monolith, even if you run it on twelve different pods.

## The organisational factor and the Shared Kernel trap

Microservices weren't born to "look cool", nor to solve purely technical problems. Their real value shows above all at the organisational level: they serve to **physically support the compartmentalisation of development teams**, letting distinct groups evolve true **Bounded Contexts** and isolated subdomains autonomously.

When instead you have 4 developers looking after 12 services, the **services / developer** ratio is well above 2. In these conditions, guaranteeing functional and architectural independence becomes almost impossible.

:::sidenote
**Shared Kernel** (Domain-Driven Design): the part of the model that several contexts share. Keep it small.
:::

The reason is simple: <mark>it takes iron discipline to stop the **Shared Kernel** from growing out of all proportion when what's being "shared" is the brains of the same developers.</mark> If the same person works on service A in the morning and on service B in the afternoon — perhaps under delivery pressure and without solid architectural seniority — the temptation to share models, shortcuts and implicit assumptions is practically irresistible. Within a few months the boundaries evaporate and only the infrastructure overhead is left.

## What do we really mean by "feature"?

Then there's a point that online debates always take for granted: *"For one feature I have to change 5 services"*. Put like that, the sentence proves nothing against microservices. First we should work out what is meant by "feature":

- **If it's a change local to a single business process**, the fact that it affects 5 services is overwhelming proof that the domain was modelled badly, or that the boundaries were drawn along technical layers (e.g. one service per CRUD entity) instead of business capabilities.
- **If instead it's a cross-cutting initiative** that legitimately involves several subdomains (e.g. a new billing policy that affects orders, payments and notifications), then <mark>the problem isn't that several services are touched, but that you have to *release them together in the right order*.</mark> In a well-designed architecture, backward-compatible contracts, API versioning and asynchronous communication are there precisely to avoid synchronised releases.

```mermaid
flowchart LR
  accTitle: A change touches 5 services: where is the problem?
  accDescr: A change touches 5 services. If it is local to a single business process, the boundaries of the domain are wrong. If it is a cross-cutting initiative, what matters is how it is released. If the services have to go out together and in order, backward-compatible contracts, versioning and asynchronous communication are missing; if each goes out on its own, the architecture works.
  A[Touches 5 services] --> B{What kind?}
  B -->|local| C[Wrong boundaries]
  B -->|cross-cutting| D{In lockstep?}
  D -->|yes, in order| E[Fix the contracts]
  D -->|no| F[Fine as it is]
%% ink1: C E
%% hot: D>E
```

## The paradigm shift: 4 architects and hordes of AI agents

Until recently, the rule of thumb was clear: with a team of 4 people, stick to the modular monolith and don't complicate your life.

:::sidenote
The bottleneck moves: from the capacity to write code to the **quality of the upstream design**.
:::

Today, though, that equation is changing. In the age of senior-level coding agents, the bottleneck is no longer the capacity to write and maintain code across several repositories. **4 architects** — mind you: *architects*, not mere executors — supported by well-orchestrated AI agents can actually afford to govern a microservices architecture designed as it should be.

The condition, however, stays the same, and in fact becomes even more critical: **the quality of the upstream design**. Agents can absorb the implementation grind, write contract tests, keep interfaces consistent and handle the infrastructure boilerplate. But <mark>if you feed them a muddled domain and the wrong boundaries, all you'll get is a distributed monolith generated ten times faster.</mark>

---

The choice between monolith and microservices isn't a war of religion, and it isn't settled by counting how many developers are sitting in the room. It's settled by honestly answering two questions: *have we really understood the boundaries of our domain?* and *do we have the discipline it takes to enforce them over time?*

Without that discipline, the monolith will become a Big Ball of Mud and the microservices will become a distributed Big Ball of Mud. And of the two, at least the first doesn't force you to hunt for the bug in the middle of Kubernetes.
