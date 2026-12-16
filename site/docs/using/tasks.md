---
description: Keep one list of what a build should do, check it before anything starts, and mark things done yourself.
---

# Tasks

A task is one thing you want built. Each project keeps one list of them. It fills up while you plan, you check it before a build starts, and Claude Code is asked for exactly what you confirmed.

A task has a title. It can also have details, and a line that says when it's done.

## Pick up tasks while you plan

When something is settled, agents suggest the tasks it needs, right under their message.

<Shot name="tasks-suggest" eager alt="A message from Margo with three suggested tasks under it: one already added, one ready to add, and one that has to be shown in full first" />

<div class="callouts">

1. **A suggestion.** What to do, and when it's done.
2. **Add** puts it on the list. **Edit** lets you change it first. **Skip** turns it down.
3. **Show all of it.** A long suggestion is cut short at first. **Add** works once you've seen the whole thing.
4. **On the list**, with its number. **Undo** takes it off again.
5. **2 to answer** counts the suggestions still waiting. Click it to open the list.

</div>

Agents only suggest. Nothing joins the list until you click **Add**, one suggestion at a time.

## Look after the list

Open the project and click **Tasks**. Every session and thread in the project adds to this one list.

<Shot name="tasks" alt="A project's task list in build order, with suggestions and a button to check the list beside it, and seven numbered areas" />

<div class="callouts">

1. **Tasks**, beside the project's sessions.
2. **A task**, its number, and where it came from. **After #2** means task 2 has to come first.
3. **A task from a thread you let go.** Builds leave it out until you click **Keep it** or **Drop**.
4. **Add a task** of your own. <kbd>↵</kbd> adds it. <kbd>⌘</kbd> <kbd>↵</kbd> adds it and opens it, so you can write more.
5. **Suggestions** you haven't answered.
6. **Check the list against the conversation**, with what it will cost.
7. **Builds** in this project, and how many tasks each was asked for.

</div>

- **To change a task**, click it. You can edit the title, the details and **Done when**, choose what it **Comes after**, or drop it.
- **To move a task**, select it and press <kbd>⌥</kbd> <kbd>↑</kbd> or <kbd>⌥</kbd> <kbd>↓</kbd>. It keeps its number, and it can't go above a task it comes after.

::: tip Say when it's done
"A returning customer pays without typing a card number" is something you and Claude Code can both check. "Improve checkout" isn't.
:::

### Check the list against the conversation

Plans change, and a list can fall behind. This button has an agent read the project's sessions again and look for what's missing or out of date. You see the cost before you click.

It changes nothing by itself. It comes back with suggestions: a task to add, one to drop, or new words for one you have. For new words, you see the old and the new side by side with the difference underlined, and choose **Change** or **Skip**. This check is the only thing that can suggest a change to a task that's already on the list.

## Review the tasks before a build

In the session, click **Review the tasks**. A build can't start without this step.

<Shot name="tasks-review" alt="The Review the tasks page: every task in full, seven of nine seen, two still to see, and six numbered areas" />

<div class="callouts">

1. **Each task in full**, with who wrote it, where it came from and what it comes after.
2. **Not this time** leaves a task out of this build. It stays on the list and is back in the next review.
3. **Next task** takes you to the next one you haven't seen. So does <kbd>Space</kbd>.
4. **Confirm** works once you've seen every task to its last line.
5. **Still to see.** Click one to jump to it.
6. **Not in this build.** Suggestions you haven't answered, tasks from threads you let go, and anything you left out.

</div>

Confirming doesn't start anything. It means these tasks, word for word and in this order, for one build.

### If something changes

- **You, or another window, change a task.** Your confirmation no longer counts. The review shows what's different, and you only have to see those tasks again before you confirm.
- **30 minutes pass.** The confirmation runs out. Confirm again. Tasks you've seen still count as seen.

### If the list is empty

You can check the conversation for tasks, write one yourself, or click **Start without tasks**. Claude Code then gets the background and nothing else. Goober records that choice, and the build says **Started without tasks**.

## Check the handoff

After the tasks comes the whole handoff, word for word as Claude Code will get it.

<Shot name="handoff" alt="The Check the handoff page, with the background, the confirmed tasks, what starts and where, and the Start the build button numbered" />

<div class="callouts">

1. **Background.** An agent drafts what was decided and what's still open. Click **Edit** to change it.
2. **The tasks you confirmed.** You can't edit them here. **Review again** takes you back.
3. **What starts**, and in which folder and on which branch.
4. **Anything odd.** If something changes before the build starts, Goober starts nothing and shows you the new handoff. Characters you couldn't normally see are marked.
5. **Start the build.**

</div>

## While it builds

Open **Tasks** beside the terminal.

<Shot name="tasks-asked" alt="The Tasks panel of a running build: eight tasks asked for, one marked done by hand, and a list of earlier builds" />

<div class="callouts">

1. **Asked for 8 tasks.** That's all Goober claims. It can't see which ones Claude Code has finished.
2. **Mark done** once you've checked a task yourself. Nothing else ever marks one done.
3. **Undo**, if you were too quick.
4. **Every build in this session**, including ones that began from your [comments](/docs/using/files). **Not started** means Claude Code closed before it began. Its tasks went back on the list, and you confirm them again to retry.

</div>

A task says **Asked for** only after Claude Code has started. If you edit one after that, Claude Code won't hear about it. The task opens again, so it's in your next review, and the build keeps the words it was given.

## Skip, drop, not this time

| You choose | What happens |
| --- | --- |
| **Skip** | The suggestion is turned down. Goober won't show you the same one again. |
| **Not this time** | The task stays on the list but isn't in this build. |
| **Drop** | The task comes off the list. |
| **Mark done** | You checked it, and it's finished. |

## When a thread ends

A thread's tasks go on the same list, marked with the thread's name.

- **Bring it back**, and its tasks stay. Suggestions still wait for your answer.
- **Let it go**, and its unanswered suggestions are dropped. Tasks you had added stay on the list, but builds leave them out until you keep or drop each one.

Goober says which tasks this affects before you click.

## Turn suggestions off

Open the project's settings and switch off **Let agents suggest tasks**. You can still write your own, and still check the list against the conversation.

Turning it off or back on costs something once: agents read each open session in that project in full, the next time you write there. See [What it costs](/docs/ideas/costs#what-tasks-cost).
