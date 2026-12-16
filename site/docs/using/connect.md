---
description: Let Claude Code, Codex, opencode and other tools look things up in Goober.
---

# Connect your own tools

Goober comes with an MCP server, so a tool you already use can look things up in Goober and ask for changes. It's off until you turn it on.

<Shot name="connect" eager alt="The Connect your tools settings with four numbered areas" />

<div class="callouts">

1. **The switch.** Off means nothing can connect.
2. **A request.** Goober asks you about every new tool.
3. **The steps**, with a command made for your Mac.
4. **What's connected**, what each one may do, and **Remove**.

</div>

## Connect one

1. Open **Settings › Connect your tools** and turn it on.
2. Pick your tool and click **Copy**.
3. Run the command in a terminal.

::: code-group

```bash [Claude Code]
claude mcp add --scope user goober -- /Applications/Goober.app/Contents/Resources/bin/goober-mcp
```

```bash [Codex]
codex mcp add goober -- /Applications/Goober.app/Contents/Resources/bin/goober-mcp
```

```bash [opencode]
opencode mcp add --global goober -- /Applications/Goober.app/Contents/Resources/bin/goober-mcp
```

```json [Something else]
{
  "mcpServers": {
    "goober": { "command": "/Applications/Goober.app/Contents/Resources/bin/goober-mcp" }
  }
}
```

:::

4. Start the tool again and ask it something, such as "What's waiting on me in Goober?"
5. Back in Goober, choose which projects it may read and click **Let it connect**.

Goober accepts a new tool for 10 minutes after you copy the command. If you miss it, copy the command again.

## What a connected tool can do

- **Look things up** is where every tool starts. It can search and read the projects you picked.
- **Also ask for changes** lets it ask to start a session, rename something, or change a setting. A card appears in Goober and waits for your click. You can't approve it from the other tool.

It can see the titles of your [tasks](/docs/using/tasks) in the projects you picked, including ones you haven't confirmed for a build. It can't add, change or confirm them.

No connected tool can create projects, see API keys, change spending limits or delete anything.

## Before you share everything

::: warning Think about what you're sharing
What a tool reads goes to that tool's model. It also doesn't go through the tool's own permission questions or sandbox. Connecting Claude Code covers every Claude Code session on your Mac, in any folder, so share only the projects you'd be happy for all of them to read.
:::
