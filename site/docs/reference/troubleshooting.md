---
description: Fixes for the things most likely to go wrong.
---

# Troubleshooting

## My Mac won't open Goober

The first builds aren't notarized by Apple. Go to **System Settings › Privacy & Security**, scroll down, and click **Open Anyway**.

## An agent doesn't answer

Check these in order:

1. **Is there a key?** Open **Settings › API keys** and click **Test** for that agent's provider.
2. **Have you reached a limit?** If today's total has hit your daily limit, nothing is sent until you raise it.
3. **Did you choose limits at all?** Until you do, Goober doesn't send anything.
4. **Is the provider busy?** Goober shows a countdown and tries again by itself.

## Goober says it doesn't know a model's price

While a spending limit is on, Goober needs a price to keep to it. Add the model's price in Settings, or turn the limits off.

## Goober can't find Claude Code

1. Open your usual terminal and run `claude --version`.
2. If that fails, [install Claude Code](https://code.claude.com/docs) and sign in.
3. If it works, open **Settings › Coding tools**, click **Change path**, and choose it yourself. `which claude` tells you where it is.

## A session says "Needs you" but I can't see a question

Open its terminal. The question is there, and it might be above what you can see, so scroll up.

## I can't confirm the tasks

**Confirm** works once every task has been on your screen to its last line. Press <kbd>Space</kbd> to go to the next one you haven't seen. The list on the right shows what's left.

## A build says "Not started"

Claude Code closed before it began, so it wasn't asked for anything. Your tasks are back on the list. Check that Claude Code runs in your usual terminal, then click **Review the tasks** and confirm again. The ones you've seen still count.

## I don't get notifications

1. Open **Settings › Notifications** and click **Send a test**.
2. Nothing? Open **System Settings › Notifications › Goober** and allow them.
3. Check that a Focus mode isn't on.

Goober only notifies you when it isn't in front. If notifications can't work on your Mac, it shows a message inside the app instead.

## Setup failed for a new project

Open the project to see the end of the log. Two common causes:

- **A missing file.** The new copy has only what's in git. Add files such as `.env.local` to the list to copy.
- **A command that isn't found.** It works in your terminal but not here if it's an alias. Use the full command.

## The project's folder is missing

It was moved or deleted outside Goober. If you can find it, put it back and choose **Check again**. Otherwise **Rebuild it from the branch** makes a new copy with everything you committed.

## My Mac is slow

Each Claude Code uses 100 to 150 MB, plus whatever it runs. [Park](/docs/using/build#park-a-session) the ones you aren't using.

## The screen is unreadable after I changed the colours

Press <kbd>⌘</kbd> <kbd>K</kbd>, type "standard look" and press <kbd>↵</kbd>.

## Something else

[Open an issue](https://github.com/pat-eason/goober/issues) and say what you did, what you expected, and what happened. Leave out keys and private code.
