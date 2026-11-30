---
name: setup-browser
description: Give your AI hands in the browser with Playwright, for websites that have no connector. Sets up two browsers - "playwright" (its own clean browser, no logins) and "playwright-chrome" (your real Chrome, with your logins, through the free Playwright Extension) - installing Node.js first if needed, without admin rights. Run when the user says /setup-browser, "set up Playwright", "let my AI use the browser", or "control my browser".
metadata:
  copilot-enabled-agents: claude,codex
---

# Set up browser control (Playwright)

You're giving the person's AI "hands": the ability to open web pages, click, type and read what's on screen. It's for websites that have **no connector**: a listing site, a CRM's web page, a website backend.

Connectors are still better when one exists, because they're faster and more reliable. The browser is the last resort.

The person is probably not technical. Keep messages short and plain, and never ask them to open Terminal.

## Step 1: Explain, then wait for a yes

Tell them in plain words:
- You'll set up two browsers for their AI:
  - **playwright**: its own clean browser, with no logins. Safe for public websites.
  - **playwright-chrome**: their **real Chrome**, with their logins, through the free **Playwright Extension** from Microsoft. It only touches tabs they let it use.
- It needs **Node.js** (free). You'll install it in their home folder if it's missing, with no admin password.
- The safety rule they're agreeing to: the AI drafts, it doesn't send. Anything that sends, posts, books or pays waits for their yes.

Wait for a yes.

**This works for Claude in Copilot.** Codex sets up browser tools differently. If they use Codex, say so and stop.

## Step 2: Node.js

Check for Node 20 or newer: `node --version`, then `~/.local/node/bin/node`, `/opt/homebrew/bin/node`, `/usr/local/bin/node`. Note the full path of the folder that holds `node` and `npx`; this is the **Node folder**.

If it's missing or older than 20, install the current LTS version in the home folder.

**Mac/Linux:**
1. Read `https://nodejs.org/dist/index.json` and take the first entry whose `lts` isn't `false`. That's the version, e.g. `v24.x.y`.
2. Work out the platform: `darwin` or `linux`, and `arm64` (Apple Silicon) or `x64` (Intel), from `uname -sm`.
3. Install:
   ```bash
   mkdir -p ~/.local/node
   curl -fL "https://nodejs.org/dist/<version>/node-<version>-<platform>-<arch>.tar.gz" | tar -xz -C ~/.local/node --strip-components 1
   ```
4. The Node folder is `~/.local/node/bin`, written as its full path (`/Users/<name>/.local/node/bin`).

**Windows (PowerShell):** download `https://nodejs.org/dist/<version>/node-<version>-win-x64.zip`, extract it to `$env:USERPROFILE\.local\node`, and use that folder as the Node folder.

## Step 3: Find the `claude` command

Copilot's Claude reads its browser tools from Claude Code's settings, so you add them with the `claude` command. Find it:
- `command -v claude`, then `~/.local/bin/claude`, `~/.claude/local/claude`, `~/.npm-global/bin/claude`
- Mac, Claude desktop app's own copy:
  ```bash
  ls -td ~/Library/Application\ Support/Claude/claude-code/*/*/claude.app/Contents/MacOS/claude | head -1
  ```
- Windows: `Get-Command claude`, then `$env:USERPROFILE\.local\bin\claude.exe`

If you can't find it, ask them to check **Settings → Copilot → Agents → Claude** for the path Copilot uses.

## Step 4: Add the two browsers

Snapshots and screenshots go to a folder **outside the vault**, so the vault stays clean: `~/.playwright-mcp-output` (Windows: `$env:USERPROFILE\.playwright-mcp-output`).

First check whether either name already exists (`claude mcp get playwright`, `claude mcp get playwright-chrome`). Skip any that do and tell them.

Mac/Linux (full paths everywhere, because Obsidian may start without the usual search path):
```bash
"<claude>" mcp add --scope user playwright -e PATH="<Node folder>:/usr/bin:/bin" -- "<Node folder>/npx" -y @playwright/mcp@latest --output-dir "$HOME/.playwright-mcp-output"

"<claude>" mcp add --scope user playwright-chrome -e PATH="<Node folder>:/usr/bin:/bin" -- "<Node folder>/npx" -y @playwright/mcp@latest --extension --output-dir "$HOME/.playwright-mcp-output"
```

Windows: the same two commands, using `"<Node folder>\npx.cmd"` and `-e PATH="<Node folder>;C:\Windows\System32"`.

Check both with `"<claude>" mcp get <name>`. Each should say **Connected**.

## Step 5: The Chrome extension

For **playwright-chrome**, they install the free extension in Chrome:

> Open Chrome and go to: https://chromewebstore.google.com/detail/mmlmfjhmonkocbjadbfplnigmagldckm
> Click **Add to Chrome**, then **Add extension**. It's called **Playwright Extension**, from Microsoft.

The first time the AI uses it, Chrome asks which tab to share. They pick the tab, and the AI works only there. Tabs it controls are grouped and coloured, so they can see them.

## Step 6: Write the browser rules into AGENTS.md

Add or replace a section called `## Browser` in the vault's `AGENTS.md`, keeping everything else as it is:

```markdown
## Browser

- Use a connector when one exists. Use the browser only for sites with no connector.
- `playwright` is a clean browser with no logins: use it for public websites.
- `playwright-chrome` is my real Chrome with my logins: use it only when I ask, or when a site needs me to be signed in.
- Drafts only. Never press send, post, publish, book, buy or pay without my clear yes for that exact action.
- Never type passwords. If a site needs me to sign in, stop and ask me to do it.
```

## Step 7: Test it, in a new chat

Tell them: **start a new chat**, because a chat that's already open won't see the new tools. Then try:
- `Use playwright to open example.com and tell me the page title.`
- `Use playwright-chrome to open a new tab with my Google Calendar and tell me what's on tomorrow.` (Chrome asks which tab to share the first time.)

If the tools don't appear in the new chat, quit and reopen Obsidian once.
