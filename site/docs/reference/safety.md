---
description: What leaves your Mac, how Goober keeps agents in check, and what it can't protect you from.
---

# Privacy and safety

## What leaves your Mac

| What | Goes to | When |
| --- | --- | --- |
| Your messages, and the conversation so far | The provider of each agent in the session | When an agent answers |
| What the assistant reads | The assistant's provider | When you ask it something |
| Lines you comment on | Whoever you send them to | When you click **Send** |
| The handoff: background and the tasks you confirmed | Anthropic, through Claude Code | When you click **Start the build** |
| Whatever Claude Code reads | Anthropic, under your own Claude Code settings | While it works |
| Projects you've shared | The model behind a [connected tool](/docs/using/connect) | When that tool looks something up |

Nothing else does. Goober has no server, no account, and sends no usage data or crash reports.

## Promises the app is built around

These are rules in Goober's code, not settings.

- **Text never becomes a command by itself.** Nothing written by an agent, a file, a web page or a terminal runs unless you approve it.
- **Chat agents have no tools.** They can't open files or run anything. The assistant has a short fixed list, and anything that sends or creates waits for your click.
- **Agents suggest tasks, and you add them.** A suggestion is only text until you click **Add**, and **Add** waits until you've seen all of it.
- **What you confirm is what gets sent.** You see the whole handoff word for word. If anything in it changes before the build starts, nothing starts. Hidden characters are marked, so you can see them.
- **Nobody marks a task done but you.** Goober says what it asked for, and doesn't guess at what got finished.
- **Your keys stay put.** They're in the Keychain. They never appear in the database, in logs, or anywhere an agent can see.
- **Other tools' sign-ins are off limits.** Goober never opens Claude Code's credentials or changes its settings.
- **No open ports.** Goober's parts talk to each other through a private file only your account can use.
- **Nothing is deleted behind your back.** Workspaces go to the Trash.

The full list is in [the security model](https://github.com/pat-eason/goober/blob/main/docs/SECURITY.md).

## What Goober can't protect you from

- **A workspace isn't a sandbox.** Programs running there have the same access to your Mac as you do.
- **Setup commands run real code**, including scripts that belong to a branch's packages.
- **A program already running as you** can read your files, Goober's included.
- **Deleting a message** can't reach Time Machine, or a provider that already has it.
- **Agents make mistakes.** Read the changes before you trust them. **Asked for** doesn't mean finished.

## Found a security problem?

Please don't post the details in public. [Open an issue](https://github.com/pat-eason/goober/issues) that says only that you've found something, and wait to hear back before you share more.
