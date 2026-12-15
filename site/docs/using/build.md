---
description: Turn a plan into a handoff, start Claude Code, and step in when you need to.
---

# Hand over and build

When a plan is ready, Goober writes it up and gives it to Claude Code. The building happens in a real terminal in the project's workspace.

## Hand it over

1. In a session or a thread, click **Review the handoff**.
2. Read it. It lists what was **decided**, what's **still open**, and when it's **done**.
3. Edit it. Anything missing here is something Claude Code won't know.
4. Start the build.

::: tip A good handoff
"Done when a returning customer can pay without typing a card number" is something Claude Code can check. "Improve checkout" isn't.
:::

## Watch, or don't

<Shot name="handoff" alt="The Build side of a session, with three numbered areas" />

<div class="callouts">

1. **Claude Code's terminal.** It's the real thing, so everything you know about Claude Code works here. **Shell** is an ordinary terminal in the same folder.
2. **A permission question.** Answer it here, in the terminal. Goober never answers for you, and neither does the assistant.
3. **What it was given.**

</div>

## What the states mean

| State | Meaning |
| --- | --- |
| **Working** | It's busy. Nothing for you to do. |
| **Needs you** | It asked a question or wants permission. |
| **Done** | It finished its turn. Have a look. |
| **Parked** | You put it away. Its place is kept. |

## Park a session

A quiet Claude Code still uses 100 to 150 MB of memory. **Park** closes it and remembers where it was, and **Resume** picks up the same conversation. Goober never parks anything on its own.

## More than one at a time

Different projects can build at the same time, because each has its own copy of the code. If you start a second build in the *same* project, Goober offers to make another copy for it.

Goober warns you when a lot are running at once (six, unless you change it). It won't stop you.
