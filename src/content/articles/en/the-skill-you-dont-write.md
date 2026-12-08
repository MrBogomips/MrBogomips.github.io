---
title: 'The best skill? The one you don’t write'
description: 'I wrote a skill to decide whether a skill is worth writing. The easier it is to build, the more it matters to choose what to build.'
published: 2026-11-29
tags: [ai, claude-code, agents]
topic: 'Agentic Engineering'
emphasis: 'The one you don’t write'
project: skill-maker
hero: ../images/the-skill-you-dont-write.png
heroAlt: "A bearded man at a workbench, his head resting on one hand, smiles as he sets a small violet cube into an open case of spare parts. On the bench, a mug, a loupe, a notebook with a sketch and a caliper. Beside him, a small device sends a long violet bar into an oversized machine of gears, a flywheel, hoses and a pressure gauge."
---
I wrote a skill to decide whether a skill is worth writing.

Reading that sentence back, I realise it might be the first symptom of an agentic engineering addiction. Or the exact moment someone should take away my terminal access.

My initial idea was simple (and far from original): build something to help me create better skills, the skill of skills. Then I stopped to think about a question that, as a builder, I tend to ask myself suspiciously late:

**But do I really need this skill?**

Not whether it can be built: with today’s agents, an idea can turn into a directory full of Markdown in minutes. Not whether it is elegant, or comes with documentation that would make an enterprise project blush.

The more awkward question is: <mark>**what does it add to what the model can already do, or to what the harness already provides?**</mark>

:::sidenote
Quick link: [`skill-new`](https://mrbogomips.github.io/skills/plugins/skill-maker/skill-new/), the skill that decides whether a skill should be written.
:::

That question led to [`skill-new`](https://mrbogomips.github.io/skills/plugins/skill-maker/skill-new/). Before helping me write a skill, it tries to work out whether I should write one at all. And it allows for an outcome that, for a tool devoted to creation, may look a little self-defeating: *don’t bother*.

I spent time and tokens building a tool that might advise me not to spend time and tokens building a tool. Put like that, maybe I really am the one who should lose the terminal.

Joking aside, the problem goes beyond skills. It is about how we choose **where to build** while models, harnesses and tools change fast enough to make most of our solutions provisional.

## Before you teach it, check it doesn’t already know

When we have a skill in mind, the temptation is to jump straight to the instructions: we describe the agent’s role, define the process and, while we are at it, explain the fundamental principles of the discipline too. After all, we wouldn’t want it taking any initiative.

But what would have happened if we had simply asked the model to do the job?

Maybe it would have produced exactly what we needed. Maybe it would have got just one step wrong, or given correct answers in a different format every run. <mark>These are different problems, and they deserve different solutions.</mark>

:::sidenote
Test first: failure criteria, then the model *without* the skill. Only then the verdict.
:::

That is why `skill-new` starts with a test: it sets out realistic requests and failure criteria, then watches the model *without* the skill. Only then comes the verdict:

- **Go:** there is a recurring problem, and it is worth tackling with a skill.
- **Reshape:** only part of the idea addresses an observed problem; better to narrow it.
- **Drop:** we didn’t find a good enough reason to build it.

That last one is my favourite. Mostly because it leaves the fewest files to maintain.

> Before you teach the model something, check it doesn’t already know how to do it.

:::sidenote
General knowledge in a skill costs context and maintenance. **Your context** is what the model lacks.
:::

A skill that repeats general knowledge can take up context and need maintenance without adding value. Worse: instructions written to make up for the limits of one model may keep constraining a later version that no longer needs them.

This doesn’t mean skills shouldn’t contain knowledge. The model may know Domain-Driven Design inside out and know nothing about my project’s conventions, or about an architectural decision taken last week. And I’d still rather it didn’t spontaneously know every internal detail of my company.

The distinction is between what the model already knows how to use and **the context we have to add ourselves** for the result to be useful.

## Don’t reinvent the wheel. Especially if it’s already turning

Once we have established that a skill deserves to exist, one question remains: **do we really have to build everything ourselves?**

`skill-new` doesn’t try to embed every technique needed to build a skill, a hook or an agent. Depending on the job, it points to specialised tools, Anthropic’s included: for example `skill-creator` for some kinds of skill and `plugin-dev` when components such as hooks or agents are needed. If a tool isn’t available, it has a fallback path and spells out what you give up.

<mark>Its value lies in the judgement: working out **whether** to build, **what** to build and **which path to take**.</mark>

I could copy all the authoring instructions into my skill and write a couple of scripts that do things already available elsewhere. I would have the satisfaction of a complete system. Then Anthropic would update its tools, and I would have a complete system to update.

:::sidenote
**Thin layer**: a skill steers capabilities that already exist, it doesn't rebuild them.
:::

I like to think of a skill as a **thin layer** that steers available capabilities towards a specific goal. In the case of `skill-new`, that layer holds my criteria for assessing the need, choosing the path and checking the result.

> A skill shouldn’t be a pocket encyclopedia or a framework disguised as a Markdown file. It should add just what the available capabilities need to produce the result we want.

Delegating still means weighing dependencies, compatibility and updates. But what we write ourselves has a cost too, and that cost continues after the first working result.

## Look for the gap, not an excuse to build

:::sidenote
Look for an **observable gap**: a recurring mistake, a skipped step, an inconsistent format, missing context.
:::

How do we work out where to step in? By looking for an observable gap between the result we get and the one we need.

It may be a recurring mistake, a skipped step, an inconsistent format or an ignored constraint. Or the context may be missing: the model doesn’t know the project’s conventions or the decisions the team has already made.

These are reasons to step in, but they don’t necessarily call for a skill. If a piece of information is missing, making it available may be enough. A consistent format may need a template; a check that must always give the same result, a deterministic script. If the harness already offers the mechanism we need, we can use that.

If, on the other hand, a behaviour has to be guided through several steps, with repeatable criteria and checks, a skill may well be the right answer.

**Let’s start with the problem, not the component we feel like building.**

Put like that, it sounds obvious. Then you discover a new harness mechanism and, before you’ve even finished reading the docs, you’re already looking for a project to use it in. Any resemblance to my recent activity is purely autobiographical.

<mark>There is also a difference between imagining that the model *might* get something wrong and observing that **it got it wrong right there**.</mark> That is why `skill-new` asks you to set the failure criteria before the tests, and to re-run those tests after the build with the same criteria. A handful of runs doesn’t prove absolute reliability, but it is a sounder starting point than my conviction that a skill was needed because I had a nice idea for a skill.

## Your tool has an expiry date. You just don’t know it yet

Skills aren’t the only things that can become superfluous. The same goes for the tools we build to improve our experience with harnesses.

A feature is missing, a step is awkward, a piece of information isn’t as visible as we would like. We build a tool; it works and saves us time. Then a harness update arrives and the feature shows up as a native one.

We can be glad the problem has been solved, or defend our tool on principle, adding a compatibility layer, a configuration system and possibly a roadmap. Guess which option is more fun for a builder.

:::sidenote
A tool that fills a UX gap: expect to revise or retire it within **3–6 months**.
:::

This is not an invitation to stop building: a tool that was useful for six months may have been an excellent investment. But if we are filling a UX gap in a product that evolves quickly, <mark>we should expect to revise or abandon the solution within three to six months</mark>. It is not a prediction about the next release; it is a working assumption that can guide our choices.

How sophisticated does the tool need to be? How much does it cost to maintain, and to remove? Am I solving a specific problem, or replicating a generic feature that the product team may already have on its roadmap?

We cannot know the providers’ plans. But competing with whoever develops the model or the harness on the features closest to their product means starting with less information and fewer resources. I would rather invest in what I know best: **my context, my goals and the results I want to achieve**.

> A solution can have been a success and still deserve to be retired.

If my tool solved a problem for six months and then became superfluous, I still gained six months of usefulness and experience. I just have to make sure the past investment doesn’t become a reason to keep maintaining it.

## The builder’s craft

<mark>**The easier it is to build, the more it matters to choose what to build.**</mark>

Frontier models keep growing more capable; harnesses add tools and integrations. It is up to us to work out which problem we are solving, which results we consider acceptable, and where there is still a gap worth filling.

Sometimes the best answer will be a skill. Other times a script, a template, a line of context or a feature that already exists. And sometimes it will be deciding that nothing needs to be added.

`skill-new` grew out of this conviction. It doesn’t claim to have the answer for every situation; it tries to make the question harder to skip.

The best skill, then, may really be the one you don’t need to write.

Although, knowing me, I have probably already opened a new repository to explain how I reached this conclusion.
