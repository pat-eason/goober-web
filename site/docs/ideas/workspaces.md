---
description: Each project gets its own copy of the code on its own git branch.
---

# Workspaces

Every project has a workspace, which is the folder its work happens in. For a project from a repository, Goober makes a separate copy on a new branch. Your own checkout isn't touched.

That means you can have three projects from one repository, each with Claude Code working in it, and none of them will trip over the others.

## Where they are

```text
~/Goober/workspaces/
  shop/
    checkout-redesign/     branch goober/checkout-redesign
    gift-cards/            branch goober/gift-cards
```

These are ordinary folders. Open them in your editor or in Finder. You can change where new ones go in [Settings](/docs/using/settings).

::: details For git users
A workspace is a [git worktree](https://git-scm.com/docs/git-worktree). It shares its repository's history, settings, hooks and stashes with your own checkout, and has its own files, branch and index.
:::

## Setting up a new copy

A fresh copy has only the files git knows about. Most projects need a little more, so you can tell Goober two things once per repository:

- **A command to run**, such as `pnpm install`.
- **Ignored files to copy** from your checkout, such as `.env.local`.

Goober runs only what you type there.

## Plain folders

A project can also use a folder you already have. Goober works directly in it, with no copy and no branch, so changes are made to the real files.

## Not a sandbox

::: warning A separate copy isn't a locked room
A workspace keeps files and branches apart. It doesn't restrict what a program can do. Something running in a workspace can still reach your other files, the same as anything you run in a terminal.
:::

## Getting rid of one

Goober never deletes a workspace. It moves the folder to your Mac's Trash, after showing you what's in it that you might want to keep. The branch and your sessions stay. See [Projects](/docs/using/projects#move-a-workspace-to-the-trash).
