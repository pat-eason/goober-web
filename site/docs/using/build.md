---
description: Confirm the tasks, check the handoff, start Claude Code, and step in when you need to.
---

# Hand over and build

When a plan is ready, you check the tasks, check the handoff, and start Claude Code. The building happens in a real terminal in the project's workspace.

## Hand it over

1. In the session, click **Review the tasks**.
2. Read them and click **Confirm**. [Tasks](/docs/using/tasks#review-the-tasks-before-a-build) explains that page.
3. Check the handoff. It's word for word what Claude Code will get.
4. Click **Start the build**.

<Shot name="handoff" alt="The Check the handoff page, with the background, the confirmed tasks, what starts and where, and the Start the build button numbered" />

<div class="callouts">

1. **Background.** What was **decided** and what's **still open**, drafted by an agent. Click **Edit** to fix it. Anything missing from this page is something Claude Code won't know.
2. **The tasks you confirmed.** To change one, click **Review again**.
3. **What starts**: the tool, the folder and the branch.
4. **What could stop it.** If anything changes before the build starts, Goober starts nothing and shows you the new handoff. Hidden characters are marked, and you can take them out.
5. **Start the build.** Your confirmation holds for 30 minutes. After that, you confirm again.

</div>

You can also [start without tasks](/docs/using/tasks#if-the-list-is-empty). Goober records that you did.

## Watch, or don't

<Shot name="building" alt="The Build side of a session, with Claude Code's terminal, its question, and the tasks it was asked for numbered" />

<div class="callouts">

1. **Claude Code's terminal.** It's the real thing, so everything you know about Claude Code works here. **Shell** is an ordinary terminal in the same folder.
2. **A permission question.** Answer it here, in the terminal. Goober never answers for you, and neither does the assistant.
3. **What it was asked for.** **Tasks** lists them, and you [mark them done](/docs/using/tasks#while-it-builds) yourself. **Handoff** has the background.

</div>

## What the states mean

| State | Meaning |
| --- | --- |
| **Working** | It's busy. Nothing for you to do. |
| **Needs you** | It asked a question or wants permission. |
| **Done** | It finished its turn. Have a look. This is about the turn, not about your tasks. |
| **Parked** | You put it away. Its place is kept. |

## Park a session

A quiet Claude Code still uses 100 to 150 MB of memory. **Park** closes it and remembers where it was, and **Resume** picks up the same conversation. Goober never parks anything on its own.

## More than one at a time

Different projects can build at the same time, because each has its own copy of the code. If you start a second build in the *same* project, Goober offers to make another copy for it.

Goober warns you when a lot are running at once (six, unless you change it). It won't stop you.
