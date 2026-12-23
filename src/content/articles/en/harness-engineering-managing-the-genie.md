---
title: 'Harness Engineering: managing the genie'
description: "Why burning tokens doesn't depend on the LM you pick but on the system you build around it: research, plugins and good old engineering."
published: 2026-12-08
tags: [ai, claude-code, agents, harness]
topic: 'Agentic Engineering'
emphasis: 'managing the genie'
project: claude-plugins
hero: ../images/harness-engineering-managing-the-genie.png
heroAlt: "A bearded engineer in an apron, an open book in his hand, points a pencil at a large, smiling violet genie. Risen from an oil lamp, the genie uses its four arms to turn the knobs and move the levers of a control desk with two dials, looking back at him as if confirming the instruction."
---
Burning time and tokens to get mediocre code is the most common problem for anyone taking agents into production.

The naïve reaction is to change models. A new release comes out, the endpoint gets updated, and everyone hopes the generational leap will fix last week's failures. It works on a demo; on a real codebase the same symptoms come straight back: architectural drift, saturated context, loops that eat the budget without converging.

:::sidenote
**Harness**: the orchestration, context and verification around the model. That is where performance is won.
:::

<mark>Today the bottleneck is rarely the model.</mark> It is the orchestration, context and verification infrastructure we build around it: the **harness**.

## The terms of the question

:::sidenote
The outcome comes from at least three components: **LM**, **human**, **harness**.
:::

When we talk about agentic development we sometimes tend to give the model too much weight, forgetting that the outcome of a session comes from the interplay of at least three components:

* **The LM** *(Opus, Fable, Astra, Neon…)*: sets the theoretical ceiling for reasoning and synthesis. On its own it has no persistent state, doesn't know the domain and verifies nothing outside its context window.
* **The human** *(I, you, they…)*: defines intent, constraints and acceptance criteria. <mark>An ambiguous requirement handed to a frontier model only produces wrong code faster.</mark>
* **The harness**: everything between the human and the model that turns a statistical completion into an engineering flow.

:::sidenote
Two levels of harness engineering: the agentic **runtime** (external) and the **project architecture** (internal).
:::

The harness, though, is not a mere wrapper but the object of **harness engineering** on two levels: one outside the project and one inside it.

**1. External harness engineering (the agentic runtime)**
Choosing Claude Code over Codex, Agy, Pi or OpenCode means adopting a different agentic operating system. Even with the same underlying model, the base system prompts change, and so do context window management, memory, and planning and tracking strategies. These are architectural choices made upstream by whoever builds the runtime, and they deeply shape the agent's behaviour. Tailoring also differs from system to system, and that enables customisations you need to take into account.

**2. Internal harness engineering (the project architecture)**
This is the direct room for manoeuvre of whoever designs the harness for their own application context. The levers are concrete:

* **Contextual setup:** agents, skills, hooks, domain rules.
* **Tooling:** MCP, memory management, deterministic scripts, plugins.

On this second level configuring is not enough: with **active monitoring** you measure the harness's efficiency, effectiveness and quality, treating it as a system to iterate on and improve over time.

Seen this way, the proportion should be clear: the LM is the most visible component, but on its own it moves little. <mark>It is the quality of the harness that governs how well a session really performs.</mark>

## What the research says

Anyone who works with agents on real codebases every day soon reaches an intuitive conclusion: in most failures the model didn't "reason wrong", it was set up to. Dirty context, implicit constraints, badly exposed tools, no verification downstream.

:::sidenote
Sources: [The Mismanaged Geniuses Hypothesis](https://alexzhang13.github.io/blog/2026/mgh/) · [Meta-Harness](https://arxiv.org/pdf/2603.28052). Same model, up to **6×** by changing only the harness.
:::

Today this intuition is no longer just war stories from the trenches: research is starting to formalise it and measure it.

* **[The Mismanaged Geniuses Hypothesis](https://alexzhang13.github.io/blog/2026/mgh/) (Zhang, Li, Khattab):** frontier models are already capable of much more than we get out of them today. The limit is that we cage them in fragile scaffolds and rigid decompositions: when an agent fails, we are often measuring the inadequacy of the scaffold, not of the model.
* **[Meta-Harness](https://arxiv.org/pdf/2603.28052) (Lee et al.):** treats the harness for what it is, stateful code that governs context, tools and the execution loop. With the same model, <mark>changing only the harness moves performance by up to **6×** on the same benchmark</mark>. The key point is the method: optimisation works by inspecting the **raw execution traces** (not scalar scores or compressed summaries) to trace back to the harness choice that caused the failure.

Reading these two papers with the eyes of someone who builds software every day, the convergence is striking. The *mismanaged geniuses* metaphor captures a dynamic we know very well in engineering: drop a senior developer into a project with no clear conventions, fragmented context and a broken build pipeline, and the output will be mediocre, and nobody would blame the senior. Yet with LMs we do exactly that, expecting them to make up on their own for an environment nobody engineered.

:::sidenote
When the agent derails: read the **raw trace**, don't add rules blindly.
:::

The other point that matches my daily practice is *Meta-Harness*'s insistence on raw traces. When an agent derails, the most common reaction is to add yet another rule to the prompt or to the instruction files, groping in the dark. Inspecting the real trace instead (understanding *which* piece of information was missing from the context, *which* tool introduced noise, *at what point* the loop lost its grip) changes the job entirely: <mark>you stop doing alchemy and start debugging a system</mark>.

So the intuition from the field holds up against the facts: today you make the difference by treating the harness as production code and closing the diagnostic loop on real traces, not by changing models.

## My experience in the field

For some time I have been bringing these principles into daily practice, building plugins and tools with a precise goal: to treat the harness as a modular engineering system, not as a collection of prompts piled up layer by layer.

:::sidenote
Quick links: [`claude-plugins`](https://github.com/MrBogomips/claude-plugins) · [`filierai`](https://mrbogomips.github.io/filierai-docs/) · [`eng-skills`](https://mrbogomips.github.io/eng-skills/) · [`ops-skills`](https://github.com/MrBogomips/eng-skills/tree/main/plugins/ops-skills) · [`ui-skills`](https://github.com/MrBogomips/eng-skills/tree/main/plugins/ui-skills) · [`sec-skills`](https://github.com/MrBogomips/eng-skills/tree/main/plugins/sec-skills)
:::

Today this work runs on two levels:

* **[`claude-plugins`](https://github.com/MrBogomips/claude-plugins):** my marketplace of skills and plugins for Claude Code. It gathers technical domain plugins ([`eng-skills`](https://mrbogomips.github.io/eng-skills/), [`ops-skills`](https://github.com/MrBogomips/eng-skills/tree/main/plugins/ops-skills), [`ui-skills`](https://github.com/MrBogomips/eng-skills/tree/main/plugins/ui-skills), [`sec-skills`](https://github.com/MrBogomips/eng-skills/tree/main/plugins/sec-skills), …), all designed around one simple principle: **don't try to redo what the model already does well**. The harness must not stand in for the LM's reasoning, but fill the gaps in context, impose domain constraints and automate whatever is deterministic.
* **[`filierai`](https://mrbogomips.github.io/filierai-docs/) (WIP):** a *harness-factory* still in development, distilled from the experience of several real cases. It builds on the domain plugins in a modular way and moves the attention to the level above: orchestration, steering and the quantified evolution of the agentic factory. The goal is to automate both the initial setup of the harness and its optimisation cycle.

### The levers that really tipped the scales

:::sidenote
Three levers: clear intent ([`maieutic`](https://mrbogomips.github.io/skills/plugins/skills/maieutic/)), up-to-date skills ([`skill-maker`](https://mrbogomips.github.io/skills/plugins/skill-maker/)), **eval-first**.
:::

Over time, three mechanisms have proved far more effective than any cosmetic work on prompts:

1. **Rigorous definition of intent ([`maieutic`](https://mrbogomips.github.io/skills/plugins/skills/maieutic/)):** wrapping the process of defining prompts in a maieutic skill removes most of the ambiguity upstream. Before writing code or starting sub-agents, the skill guides the agent to bring out constraints, edge cases and acceptance criteria.
2. **Skills calibrated on how models evolve ([`skill-maker`](https://mrbogomips.github.io/skills/plugins/skill-maker/)):** LM capabilities grow fast. Producing and updating skills through a dedicated plugin anchors them to what *current* models really need, instead of carrying around defensive instructions written for earlier generations.
3. ***Eval-first* approach and periodic review of assumptions:** no rule, skill or hook enters the harness without an evaluation that proves it useful. Symmetrically, the theses the harness is built on must be questioned periodically: <mark>a guardrail that was precious six months ago may be nothing but noise in the context today</mark>.

### Closing the loop: measure the harness, not just the output

Without a quality loop dedicated to the harness itself, harness engineering too degrades into blind attempts. This is where the lesson of *Meta-Harness* becomes operating practice: every change to a skill, an agent, a rule or a script has to be validated in the field, not by feel.

On a project now under way, adopting a rigorous pipeline, with explicit tracking of sources and references and a systematic evaluation of the artefacts produced, has let the harness evolve in a targeted, measurable way. The result was not only qualitative: acting on skills, agents, rules and scripts on the basis of real evidence brought **higher throughput**, **lower resource consumption** (CPU, memory, time and tokens) and **more consistency** across the whole codebase, and so higher quality.

## A practical framework to get started

:::sidenote
Five practices: traces · less is more · deterministic verification · eval-first and pruning · classic engineering.
:::

You don't need to build a *harness-factory* from day one. To raise the output of an agentic system right away, five operating practices are enough:

1. **Look at the traces before touching the setup.** When a session fails or burns tokens without converging, don't change models or add yet another rule to the prompt. Analyse the raw execution trace and look for what was missing from the context, which tool introduced noise or where the loop lost its grip. It doesn't have to be a human who does it: a model may even be better at it. What matters is designing the harness on principles of visibility, so that the traces exist and can be read.
2. **Cut the noise from the context: less is more.** More instructions in the window don't produce better results; they often dilute the constraints that matter. Load skills on demand, isolate sub-agents and keep out of the context everything the current step doesn't need. And resist the temptation to make up for every gap of the model with one more instruction: the model evolves, and it will close many of those gaps on its own.
3. **Separate reasoning from verification.** Don't ask the LM for what a deterministic script does better, faster and at no cost. Leave synthesis and non-trivial decisions to the model; move validation, tests and architectural checks to hooks and mechanical tooling.
4. **Measure every change and prune regularly.** Treat skills, rules and orchestrations as code: every addition must pass a concrete evaluation (*eval-first*). Review what you have accumulated on a regular basis: as models improve, old defensive guardrails become dead weight.
5. **Don't forget classic engineering.** The harness doesn't live in a vacuum: it runs on top of your development infrastructure. Monitor test pipelines, CI/CD and integration procedures; remove bottlenecks, cut useless tests and set up sensible testing hierarchies so you don't waste CI resources on every iteration of the agent. Much of the efficiency still comes from good old *human-driven* engineering.

## The risks to keep under control

:::sidenote
Every new model release can destabilise the harness: reference evals, trace comparison, rollback.
:::

A well-engineered harness is not immune to surprises. <mark>The most insidious risk is the degeneration of the reference model</mark>: a new release of a frontier model can destabilise the harness. Instructions calibrated on the previous version's behaviour get read differently, skills that worked stop triggering, loops that converged start to diverge.

We hope these catastrophes are rare, but experience teaches that they happen. <mark>You have to be ready to measure them</mark>: keep a set of reference evals to run again at every model change, compare the traces before and after, and be able to go back to the previous version until the harness has been realigned.

## Beyond the model of the month

Burning time and tokens to get mediocre output is not a problem you solve by waiting for the next release of the model of the moment. The new model will come, but on a real codebase it will keep hitting the same friction if the environment around it stays improvised.

Changing LMs is a tactical choice with a short shelf life. Investing in the harness (context, deterministic tools, quality loops and solid engineering foundations) builds an asset that lasts instead: it survives model changes and multiplies the value of whatever engine you decide to put under it.

Not forgetting the most important ingredient of the original recipe: us. After all, <mark>we are still the frontier model to beat.</mark>
