---
title: 'Did you get the question?'
description: 'Answering an agent is easy. Understanding what it is asking, in a complex project, much less so. That is why I built AskStage.'
published: 2026-12-30
tags: [ai, claude-code, agents]
topic: 'Agentic Engineering'
project: askstage
---

“Yes, go ahead.”

I have written that to an agent more times than I like to admit. The question seemed clear, the recommended option seemed reasonable and I had other things to do. A few hours later I would find out that I had made a decision. I wasn’t quite sure which one.

The agent had done its duty: it had asked. I was the one who hadn’t understood the question.

<mark>With an agent, answering is the least of it; the hard part is really understanding what it is asking us.</mark>

:::engraving{yellow="0.53,0.82"}
![Engraving: at the counter of an archive a clerk holds out a small slip of paper to a man in a coat, who signs it with his eyes on his pocket watch. Behind the clerk rises a mountain of tied folders. The slip is yellow.](../images/did-you-get-the-question.webp "Sign here. The rest is just context.")
:::

## A short question, a huge context

When an agent puts a question to us, it has potentially analysed a large amount of information: specifications, earlier decisions, code, online references. Then it sums everything up in two lines and three options, perhaps with one already recommended.

The question is correct, but too terse for someone who doesn’t have those files in front of them.

:::sidenote
The agent asks **after** reading. We answer **before** we have.
:::

In a small project we have the context in our heads. In a large one we have to rebuild it: look for the document, find the decision again, open the code, work out what changes between the first option and the second, and this generally turns into a close back-and-forth chat with the agent to get the pieces that are missing or unclear. All of this to answer “2”.

We can do that work every time, or trust the recommended option. Mid-afternoon, at the tenth question, it is obvious which of the two is more comfortable and rewarding for a human being.

<mark>The problem is not that the agent asks too many questions, but that it asks us to decide without giving us what we need to do it, in a form that is rewarding to consume.</mark> And the more intense the work with the agent, the more these decisions pile up.

## Bringing the context next to the question

That is why I built [AskStage](https://mrbogomips.github.io/askstage/), an open source plugin for Claude Code, Codex and Antigravity CLI. When I expect complex questions I start it: instead of writing them in the terminal, the agent prepares a page and shows it to me in the browser, on a board that runs locally.

The page takes the shape it needs: a diagram to explore, a plan to change, a comparison between options, a document to approve. Around it are the list of questions, the sources and a chat with the agent.

The sources are the part I care about most. With [a click on a citation](https://mrbogomips.github.io/askstage/links/#citations) I open the document or the code next to the question, at the lines indicated. If a passage isn’t clear, [I ask the agent about that very passage](https://mrbogomips.github.io/askstage/links/#enlarged).

:::sidenote
I look, I ask, I have it changed, I decide. **A conversation, not a form.**
:::

And if the question is badly put or the option I would have chosen is missing, [I have the page rewritten](https://mrbogomips.github.io/askstage/answering/#change). The answers I had already given stay.

When I am convinced, [I review the answers](https://mrbogomips.github.io/askstage/answering/#review) and send them. Until then the agent doesn’t receive them. <mark>The agent prepares the decision, but the decision stays mine.</mark>

In the end the reward is not in the nice interface: it comes from having access, in a usable and integrated form, to all the information I need to understand what I am being asked.

## Three real cases

They come from my own work. The projects are confidential, so no names and no screenshots: I will tell you about the questions.

### Which architecture?

I had to design a piece of a complex architecture. There was more than one option and all of them, described in three lines, seemed reasonable. That is the flaw of three-line descriptions.

On the board I saw them as alternative component diagrams, one per option. Side by side, they showed what a list of pros and cons hides: which components talk to each other, what they depend on, where the boundary runs.

Then the question narrowed to a single interaction, the critical one. Here I needed a sequence diagram, with the delicate step highlighted and the references to the documentation and the implementation. <mark>I didn’t have to trust the drawing: I could open the source and check.</mark>

:::sidenote
To try: the prompt to [decide on the architecture with the code at hand](https://mrbogomips.github.io/askstage/prompts/#architecture).
:::

I corrected the diagrams together with the agent, one round after another, until I had the solution I was looking for. To reason about the design I used [`eng-skills`](https://mrbogomips.github.io/eng-skills/), and for the diagrams [`artifacts`](https://mrbogomips.github.io/artifacts/): two plugins of mine that work well with AskStage.

### Does the plan hold up?

The second case is not about code. I had the material of a project already worked out and had to turn it into a hybrid schedule, partly predictive and partly agile.

“Is the plan all right?” is an easy question to say yes to. You just have to not look at the dependencies.

I did look at them. On the board I worked on a visual plan, checked the constraints and the risks and discussed with the agent what didn’t add up. The plan went into Jira only afterwards. Here, alongside `artifacts`, I used [`pm-skills`](https://mrbogomips.github.io/pm-skills/), the plugin I built for the work of the project manager.

:::sidenote
To try: the prompt to [plan a release](https://mrbogomips.github.io/askstage/prompts/#plan).
:::

The order matters: <mark>first I understood the plan, then I turned it into tickets.</mark> The other way round is quicker, at least until the first progress meeting.

### Why is it slow?

The third case is the review of an implementation. There were no real bugs: the code did what it had to, but too slowly for the performance requirements. That much I already knew. What I was missing was the cause.

:::sidenote
In the documentation: how a page [cites the code and opens it next to the question](https://mrbogomips.github.io/askstage/links/#page-citations).
:::

On the board I explored, in one place, the project documentation and the UML diagrams that summed up the implementation, with direct references to the code. I started from the drawing, got to the lines and went back. That is how I found the cause.

<mark>A diff shows what has changed. It doesn’t say whether the result is what we had designed</mark>, performance requirements included.

## When the terminal is enough

Not every question deserves a page. If I have to choose a file name or confirm an obvious step, the terminal is just fine: I read, I answer, I move on.

AskStage is for when the question has many parts: several decisions that depend on one another, consequences that are easier to grasp when you see them, a document to discuss before approving it. The documentation helps to [choose between board and terminal](https://mrbogomips.github.io/askstage/best-use/#board-or-terminal) and, for the choices that are expensive to go back on, to [prepare a deep session](https://mrbogomips.github.io/askstage/best-use/#deep). To start AskStage you type `/askstage` (`$askstage` in Codex).

:::sidenote
A tidy diagram is not a correct diagram. **Open the sources.**
:::

There is also a warning. <mark>It is the agent that prepares the page, and a well-made page is convincing even when it is wrong.</mark> That is why the sources sit next to the question: they have to be opened, at least for the claims that could change our mind.

## To decide is also to know

There is one effect I had underestimated at first. When an agent writes most of the code, it is easy to end up with a product that works and that we know little about.

The questions are a good chance to make up for it. To answer well I have to look at how the components are connected, what the plan depends on, where the code departs from the design. In the end I have made a decision and I know something more about what I am building.

<mark>Every question I understand is a piece of the product that becomes mine again.</mark>

I will keep writing “yes, go ahead”. I would just like to know, each time, what I am saying yes to.

## Resources

**To get started**

- [The AskStage documentation](https://mrbogomips.github.io/askstage/)
- [Installation](https://mrbogomips.github.io/askstage/install/) in Claude Code, Codex and Antigravity CLI
- [A first session](https://mrbogomips.github.io/askstage/first-session/), step by step
- [The video](https://youtu.be/US5lqB8uzOs): a decision from start to finish, on an invented project

**To go deeper**

- [Getting the best out of AskStage](https://mrbogomips.github.io/askstage/best-use/)
- [Prompt gallery](https://mrbogomips.github.io/askstage/prompts/), to copy and adapt
- [Privacy and security](https://mrbogomips.github.io/askstage/security/): what stays local and what a page can do
- [The code on GitHub](https://github.com/MrBogomips/askstage)

**The plugins I used with it**

- [`eng-skills`](https://mrbogomips.github.io/eng-skills/) for the design
- [`pm-skills`](https://mrbogomips.github.io/pm-skills/) for the planning
- [`artifacts`](https://mrbogomips.github.io/artifacts/) for diagrams, plans and reports
