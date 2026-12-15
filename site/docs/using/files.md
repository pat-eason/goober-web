---
description: Browse a project's files, read what changed, and comment on any line.
---

# Files and comments

Open a session and click **Files** to see the project's code, what changed, and your comments.

<Shot name="files" eager alt="The Files screen with five numbered areas" />

<div class="callouts">

1. **The workspace.** Its name, branch and folder, then the files. **Changes** lists only what's different. Use **Show** to choose between everything since the branch started and only what isn't committed.
2. **Add a comment.** Point at any line and click the **+**.
3. **A comment.** White hasn't been sent. Blue has been. Grey is done.
4. **Send to.** Who gets your comments.
5. **Send** sends them all together.

</div>

## Review a change

1. Open **Changes** and click a file.
2. Switch between **Diff** and **File** to see what changed or the whole thing.
3. Click the **+** on a line and write your comment. Add as many as you like, in any file.
4. Under **Send to**, choose who gets them.
5. Read the preview. It's exactly what will be sent.
6. Click **Send**.

## Who to send them to

**Claude Code** fixes things. Your comments start its next turn, each with its file and line. If it's still working, they wait until it finishes.

**A chat agent** talks things over. Goober opens a [thread](/docs/ideas/threads) with your comments in it, and you can bring the answer back to the main conversation.

## When something is fixed

Goober marks a comment **answered** when the agent has finished a turn. That means it replied, not that it's right. Check the code, then click **Mark done** yourself.

If the line has changed since you commented, Goober says so and keeps the original text next to your comment.

## Good to know

- Goober shows files but doesn't edit them. Use your editor or the terminal for that.
- Lines from files that usually hold secrets, such as `.env`, are never sent to Claude Code. A chat agent gets them only if you confirm.
