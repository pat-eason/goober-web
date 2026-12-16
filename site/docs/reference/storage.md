---
description: Where Goober keeps its files, your projects and your keys.
---

# Files and storage

| What | Where |
| --- | --- |
| Sessions, tasks, settings, costs and search | `~/Library/Application Support/Goober` |
| Project copies | `~/Goober/workspaces`, unless you change it |
| API keys | Your Mac's Keychain |
| Workspaces you've removed | Your Mac's Trash |

## Your sessions

Everything you and your agents write is in one database on your Mac. Other accounts on the same Mac can't read it. Goober keeps one backup of it, made before an update changes how it's stored.

## Your projects

Project copies are normal folders with normal git branches. You can open, commit, push and merge them with the tools you already use. If you stop using Goober, they carry on working.

Every branch Goober makes starts with `goober/`.

## Back up

Time Machine covers all of it. To copy Goober's data by hand, quit Goober first.

## Start over

Quit Goober and move `~/Library/Application Support/Goober` to the Trash. Next time you open it, you'll get the [first run](/docs/start/first-run) again. Your project folders aren't affected.
