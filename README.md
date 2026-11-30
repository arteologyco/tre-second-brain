# TRE Second Brain Kit

Free skills for your Obsidian second brain, from **The Real Estate Engineer**. They work in Obsidian with the free **Copilot** plugin and your own Claude (or ChatGPT/Codex) account. No Copilot Plus needed.

You "teach your AI a job once" by installing a skill, and from then on it does that job the same way every time.

| Skill | What it does |
| --- | --- |
| **install-skill** | Shop for skills on GitHub safely. It downloads a repo, explains each skill in plain words (what it does, what it installs, whether it sends anything online) and installs only the ones you pick. |
| **setup-youtube** | One-time setup for free YouTube capture. Installs **yt-dlp** and **Deno** in your home folder (no admin password), runs a test, and saves where they are. |
| **youtube-to-notes** | Paste a YouTube link and get a note: summary, key takeaways, how to use it, quotes and the full transcript, linked to your other notes. If YouTube blocks the download, it walks you through pasting the transcript instead. |
| **setup-browser** | Gives your AI hands in the browser with Playwright, for sites with no connector. For this vault only: a clean browser that keeps no logins and, if you choose, your real Chrome through the free Playwright Extension. Installs Node.js if needed. Never removes or changes browser tools you already have. |

## Before you start

- Obsidian with the **Copilot** plugin, connected to your **Claude** account (Build Your Second Brain, Part 2)
- A Mac. Windows instructions are included but haven't been tested yet: if something fails, post it in the community.

## Install (about 2 minutes)

1. Open a **new chat** in Copilot and paste this message:

```text
Install the skills from this GitHub repo:
https://github.com/arteologyco/tre-second-brain
into my Copilot skills folder (the "skills" folder next to "copilot-conversations"). Download it as a zip into a temporary folder outside my vault, so git isn't needed. Before you install, tell me in plain words what each skill does and what it will install on my computer, then wait for my yes. Copy each skill's whole folder. Don't change any other files.
```

2. Open **Settings → Copilot → Skills** and make sure the four new skills are switched on for **Claude**.
3. Start a **new chat** (an open chat won't see new skills), then run the setups:

```text
Run setup-youtube.
```

```text
Run setup-browser.
```

4. Try it:

```text
Use youtube-to-notes on https://www.youtube.com/watch?v=...
```

## What gets installed on your computer, and why

If you already have one of these programs, the kit uses yours instead of installing a second copy. New installs go in your home folder, and nothing needs an admin password.

| Program | From | Why | Where (if the kit installs it) |
| --- | --- | --- | --- |
| yt-dlp | [github.com/yt-dlp/yt-dlp](https://github.com/yt-dlp/yt-dlp) (official releases) | Downloads YouTube captions | `~/.local/bin/yt-dlp` |
| Deno | [deno.com](https://deno.com) (official installer) | Solves the JavaScript puzzle YouTube now puts in front of videos; also runs the caption cleaner | `~/.deno/bin/deno` |
| Node.js (only if missing) | [nodejs.org](https://nodejs.org) (official LTS) | Runs Playwright | `~/.local/node` |
| Playwright MCP | [github.com/microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) (Microsoft) | Browser control for your AI, for this vault only | Downloaded when first used |
| Playwright Extension (optional) | [Chrome Web Store](https://chromewebstore.google.com/detail/mmlmfjhmonkocbjadbfplnigmagldckm) (Microsoft) | Lets your AI use your real Chrome | Chrome |

The skills also add a `## Tools` section and a `## Browser` section (the safety rules, plus a record of what the kit added) to your vault's `AGENTS.md`.

**Be aware:**
- **Your AI provider sees what your AI reads**, as in any chat: transcripts, your notes, web pages.
- **Some parts download their latest version when they run.** yt-dlp updates, Deno's installer and `@playwright/mcp@latest` all fetch the current release from their official sources. This review covers the kit's own files, not those future versions.
- **Homebrew users:** updating a Homebrew yt-dlp can also update the programs it depends on, such as Python. setup-youtube asks before doing it.
- **Your real Chrome (playwright-chrome) is powerful.** It can open any site you're signed in to in that Chrome profile, and Microsoft notes it can read browser-wide data such as cookies. "Drafts only" is a rule your AI follows, not a lock. It's optional: use a separate Chrome profile with only the logins you need, or stick to the clean browser.

## Good to know

- **YouTube sometimes says no** ("HTTP Error 429: Too Many Requests"). It's a limit on your connection, not a broken setup, and it usually clears within a few hours. In the meantime, open the video on YouTube, click **...more → Show transcript**, copy it and paste it into the chat.
- **Keep yt-dlp up to date.** YouTube changes often, and old versions stop working. When a download fails, `youtube-to-notes` asks to update it. Running `setup-youtube` again also updates yt-dlp, and Deno if it's older than version 2.3. Node.js isn't updated automatically.
- **One video at a time.** A link copied from a playlist saves just that one video, not the whole playlist.
- **The browser is the last resort.** If an app has a connector (Gmail, Calendar, Drive), that's faster and more reliable. Your AI drafts; you approve anything that sends, posts or pays.

## More skills worth trying

Install these with **install-skill**: "Use install-skill on <link>". Install one repo at a time, and only the skills you'll use.

| Repo | Why |
| --- | --- |
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | Website conversion (CRO), showing up in AI search, SEO audits, copywriting, lead magnets and more. Pick 2–3. |
| [blader/humanizer](https://github.com/blader/humanizer) | Rewrites AI-sounding text so it reads like you. |

Already built in, so there's nothing to install: Copilot ships Obsidian's own skills (notes, Bases, Canvas), and your Claude account comes with Anthropic's skills, including **skill-creator**.

## Updating and removing

- **Update the kit:** paste the install message again and say "replace the existing ones".
- **Remove a skill:** switch it off in Settings → Copilot → Skills, then delete its folder from your Copilot skills folder.
- **Undo the setup safely:** don't delete things by hand. The kit may have used programs or browser tools you already had. Paste this into a new chat:

```text
Undo the TRE Second Brain Kit setup in this vault. Read the ## Tools and ## Browser sections of AGENTS.md first. Only remove things they say were installed or added by setup-youtube or setup-browser. Never remove anything marked "already on this computer" or "already set up before the kit". Show me the list and wait for my yes before removing anything.
```

## Licence

MIT. See [LICENSE](LICENSE).
