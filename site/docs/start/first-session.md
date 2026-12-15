---
description: Go from an idea to a plan to working code, one step at a time.
---

# Your first session

In this walkthrough you'll plan a small feature, chase down a side question, and hand the plan to Claude Code. Each step names the button to press.

You need a project and an API key. If you skipped either one, see [First run](/docs/start/first-run).

## 1. Say what's on your mind

Click **New session** at the top right.

<Shot name="new-session" alt="The New session screen, with the message box, project, agents and Start button numbered" />

<div class="callouts">

1. **Write it down.** Half an idea is fine. Try "People should be able to pay with a saved card."
2. **Project.** Which project this belongs to.
3. **Agents.** Who joins. Click a name to add or remove them. Two is a good number to start with.
4. **Start** opens the session and sends your message.

</div>

## 2. Talk it through

Agents answer in order, and each one reads what the others said. Type `@` and a name to ask one of them directly. If you don't name anyone, the channel's default agent answers.

Push back. Ask what could go wrong, or what the smallest useful version is.

## 3. Branch when something comes up

Say you wonder about older phones halfway through. Don't ask it here. Click the branch button beside the message that made you think of it.

<Shot name="thread" alt="The thread panel with the map, a branch button and the three ways to finish numbered" />

<div class="callouts">

1. **The map** shows the session as a track, with every thread that left it.
2. **Branch** starts a thread from that exact message. It knows everything said up to there.
3. **A thread inside this thread.** You can go as deep as you need.
4. **Bring it back** puts the answer in the main conversation.
5. **Park it** to finish another time.
6. **Let it go** closes it. Nothing goes back.

</div>

## 4. Bring back the answer

When you've got your answer, click **Bring it back**. An agent writes a short recap, and you edit it before it goes anywhere.

<Shot name="thread-merge" alt="The Bring it back panel with the recap ready to edit" />

<div class="callouts">

1. **Recap** is usually what you want. **Everything** brings the whole thread. **New session** leaves this one alone and starts a fresh one from the recap.
2. **The recap.** Change anything that isn't right.
3. **Threads that are still open** stay open. This tells you where they'll go later.
4. **Bring back the recap** adds it to the main conversation.

</div>

## 5. Hand it over

Click **Review the handoff**. Goober writes up what you decided, what's still open, and what done looks like. Read it properly, because this is what Claude Code will work from. Edit it, then start the build.

<Shot name="handoff" alt="Claude Code working in a terminal, with the handoff beside it" />

<div class="callouts">

1. **A real terminal** running your own Claude Code. Click into it and type whenever you want.
2. **A question.** Claude Code asks before it does something that needs permission. Only you can answer.
3. **The handoff** stays beside the terminal so you can check the work against it.

</div>

## 6. Go and do something else

You don't have to watch. Goober tells you when a session needs you, and [Mission Control](/docs/using/mission-control) shows everything at once. When the build finishes, open **Files** to [read the changes and comment on them](/docs/using/files).

## Where next

- [A tour of the window](/docs/start/window) names every part of the screen.
- [Context threads](/docs/ideas/threads) has more on when to branch and how to come back.
- [Agents](/docs/using/agents) shows how to make your own.
