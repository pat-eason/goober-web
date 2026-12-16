---
description: Make an agent, choose its model, and give it a personality.
---

# Agents

An agent is an AI you've given a name, a model and a way of working. Open **Agents** from the strip to make and change them.

<Shot name="agents" alt="The Agents screen with six numbered areas" />

<div class="callouts">

1. **New agent** adds one.
2. **Name**, as it appears in a conversation.
3. **Handle.** Type `@margo` to ask Margo directly.
4. **Provider and model.** An agent needs an API key for its provider. Different agents can use different ones.
5. **Personality.** How it should think and talk. This does more than you'd expect.
6. **Channels** it belongs to. It joins new sessions there.

</div>

## Writing a personality

Say what the agent should care about, and what it should do when it disagrees. Two or three sentences is plenty.

> Thinks in smallest shippable versions. Asks what breaks if we leave something out. Short answers, no hedging.

Two agents with different priorities are more useful than two that agree. Try one that plans and one that looks for what could go wrong.

## Who answers

- If you mention an agent, it answers.
- If you don't, the channel's default agent does. Set that in the channel's settings, under **Answers by default**.
- Agents can mention each other. Goober stops them after a few turns, so they can't talk all afternoon on your bill.

## What agents can't do

Chat agents talk. They can suggest [tasks](/docs/using/tasks), but only you can add one. They can't open files, run commands or browse the web. If one needs to see some code, paste it, or send it a [comment from Files](/docs/using/files). Only Claude Code, in its terminal, changes your project.
