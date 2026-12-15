---
description: What you need to run Goober, and how installing it will work.
---

# Install

::: warning Nothing to download yet
Goober is still being built, so you can't install it today. [Watch the repository](https://github.com/pat-eason/goober) to hear about the first build. This page covers what you'll need and what to expect.
:::

## What you need

- **A Mac with Apple silicon** (M1 or newer). Windows and Linux aren't in version one.
- **An API key** for chat agents, from Anthropic, OpenAI or Fireworks. You can add it later, but agents can't answer without one.
- **Claude Code**, signed in, if you want Goober to build things. [Install it](https://code.claude.com/docs) the normal way and Goober will find it.
- **Git**, for projects that live in a repository. A plain folder works without it.

## Install the app

1. Open the disk image and drag **Goober** to **Applications**.
2. Open it. The first builds won't be notarized by Apple, so macOS will stop you the first time.
3. Go to **System Settings › Privacy & Security**, scroll down, and click **Open Anyway**.

Until Goober is fully signed, macOS may also ask about the Keychain again after an update. That's expected.

## Remove it

1. Quit Goober and drag it from **Applications** to the Trash.
2. To delete your sessions and settings too, remove `~/Library/Application Support/Goober`.
3. Your project copies are in `~/Goober/workspaces`. Check them for work you want to keep before you delete them.
4. API keys are in **Keychain Access**. Search for "Goober" and delete what you find.

Next: [First run](/docs/start/first-run).
