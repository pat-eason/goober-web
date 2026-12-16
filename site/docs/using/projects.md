---
description: Create a project, change how it's set up, and put it away when you're done.
---

# Projects

## Create one

Click **New project** at the bottom of the sidebar.

<Shot name="new-project" eager alt="The New project screen with six numbered areas" />

<div class="callouts">

1. **A repository or a folder.** A repository gets its own copy on its own branch. A folder is used as it is.
2. **Repository.** Which one to copy from.
3. **Name and channel.** The name becomes the branch and the folder.
4. **Start from.** The branch to begin with, usually `main`.
5. **Set up the new copy.** A command to run and ignored files to bring along. Goober remembers these for the repository. Choose **Skip** if you don't need them.
6. **What Goober will make**, before it makes it.

</div>

Click **Create project** and Goober shows the setup as it runs. You can start talking in the project before it finishes.

::: warning Setup runs real code
An install command also runs scripts that belong to the branch's packages. Choose **Skip** if you don't trust the branch.
:::

## If setup fails

The project is still there. Open it to read the end of the log, then run setup again, change the command, or carry on without it.

## Change a project

Click the gear on the project's page.

<Shot name="project-settings" alt="A project's settings, from its name down to moving its workspace to the Trash, with seven numbered areas" />

<div class="callouts">

1. **Name and channel.** Renaming doesn't change the branch or the folder.
2. **Colour and icon.**
3. **Coding tool for new builds.** Version one builds with Claude Code.
4. **Workspace setup**, shared by every project from the same repository.
5. **Agents** who join only this project, on top of the channel's.
6. **Let agents suggest [tasks](/docs/using/tasks).** On unless you turn it off. The switch says [what changing it costs](/docs/ideas/costs#what-tasks-cost).
7. **Move to the Trash** puts the workspace away.

</div>

## Move a workspace to the Trash

Finished with one? Goober shows what's in the folder first.

<Shot name="trash" alt="The Move to the Trash dialog listing uncommitted files, ignored files and unpushed commits" caption="Anything that exists only in this folder is listed before it moves." />

1. Open the project and choose **Move workspace to the Trash**.
2. Read the list. **Changed and not committed** is the part to look at.
3. Tick the box and click **Move to the Trash**.

The branch and every session stay. Goober won't move a folder while something is running in it.

## Get it back

Open the project again and choose **Put it back**, as long as you haven't emptied the Trash. If you have, **Rebuild it from the branch** makes a new copy with everything you committed. Files you never committed can't be rebuilt.
