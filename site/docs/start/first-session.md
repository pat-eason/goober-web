---
description: Go from an idea to a checked list of tasks to working code, one step at a time.
---

# Your first session

In this walkthrough you'll plan a small feature, chase down a side question, check the tasks it comes down to, and hand them to Claude Code. Each step names the button to press.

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

When something is settled, the agent lists the tasks it needs under its message. Read one and click **Add** to put it on the project's list, or **Skip** if it's wrong. [Tasks](/docs/using/tasks) has a picture of this.

## 3. Branch when something comes up

Say you wonder about older phones halfway through. Don't ask it here. Click the branch button beside the message that made you think of it.

<Shot name="thread" alt="The thread panel with the map, a branch button and the three ways to finish numbered, and a line saying what letting go does to its task" />

<div class="callouts">

1. **The map** shows the session as a track, with every thread that left it.
2. **Branch** starts a thread from that exact message. It knows everything said up to there.
3. **A thread inside this thread.** You can go as deep as you need.
4. **Bring it back** puts the answer in the main conversation.
5. **Park it** to finish another time.
6. **Let it go** closes it. Nothing goes back.
7. **What that does to its tasks**, if you added any from this thread.

</div>

## 4. Bring back the answer

When you've got your answer, click **Bring it back**. An agent writes a short recap, and you edit it before it goes anywhere.

<Shot name="thread-merge" alt="The Bring it back panel with the recap ready to edit, and a line saying what happens to the thread's tasks" />

<div class="callouts">

1. **Recap** is usually what you want. **Everything** brings the whole thread. **New session** leaves this one alone and starts a fresh one from the recap.
2. **The recap.** Change anything that isn't right.
3. **Threads that are still open** stay open. This tells you where they'll go later.
4. **Its tasks** stay on the list.
5. **Bring back the recap** adds it to the main conversation.

</div>

## 5. Check the tasks

Click **Review the tasks**. This is the list Claude Code will be asked for, all on one page. Read it properly, because it's easier to fix a sentence now than code later.

<Shot name="tasks-review" alt="The Review the tasks page: every task in full, seven of nine seen, two still to see, and six numbered areas" />

<div class="callouts">

1. **A task in full.** Click **Edit** if it isn't right.
2. **Not this time** leaves it out of this build and keeps it for later.
3. **Next task**, or <kbd>Space</kbd>.
4. **Confirm** works once you've seen them all.
5. **Still to see.**
6. **Not in this build**, and why.

</div>

Nothing starts yet.

## 6. Check the handoff and start

Now you see everything Claude Code will get, word for word: some background from your conversation, then the tasks you confirmed.

<Shot name="handoff" alt="The Check the handoff page, with the background, the confirmed tasks, what starts and where, and the Start the build button numbered" />

<div class="callouts">

1. **Background.** What you decided and what's still open. An agent drafts it, and you can edit it.
2. **Your tasks**, exactly as you confirmed them.
3. **What starts**, and where.
4. **Anything odd.** If something changes first, Goober starts nothing and shows you again.
5. **Start the build.**

</div>

## 7. Go and do something else

Claude Code starts in a terminal. You don't have to watch.

<Shot name="building" alt="Claude Code working in a terminal, with the eight tasks it was asked for beside it" />

<div class="callouts">

1. **A real terminal** running your own Claude Code. Click into it and type whenever you want.
2. **A question.** Claude Code asks before it does something that needs permission. Only you can answer.
3. **What it was asked for.** Goober can't see what's finished, so click **Mark done** when you've checked a task. **Handoff** has the background.

</div>

Goober tells you when a session needs you, and [Mission Control](/docs/using/mission-control) shows everything at once. When the build finishes, open **Files** to [read the changes and comment on them](/docs/using/files).

## Where next

- [A tour of the window](/docs/start/window) names every part of the screen.
- [Tasks](/docs/using/tasks) has more on the list, and what to do when it changes.
- [Context threads](/docs/ideas/threads) has more on when to branch and how to come back.
- [Agents](/docs/using/agents) shows how to make your own.
