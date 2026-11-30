# TRE Second Brain Kit

Free skills for your Obsidian second brain, from **The Real Estate Engineer**. They work in Obsidian with the free **Copilot** plugin and your own Claude (or ChatGPT/Codex) account. No Copilot Plus needed.

You "teach your AI a job once" by installing a skill, and from then on it does that job the same way every time.

| Skill | What it does |
| --- | --- |
| **install-skill** | Shop for skills on GitHub safely. It downloads a repo, explains each skill in plain words (what it does, what it installs, whether it sends anything online) and installs only the ones you pick. |
| **setup-youtube** | One-time setup for free YouTube capture. Installs **yt-dlp** and **Deno** in your home folder (no admin password), runs a test, and saves where they are. |
| **youtube-to-notes** | Paste a YouTube link and get a note: summary, key takeaways, how to use it, quotes and the full transcript, linked to your other notes. If YouTube blocks the download, it walks you through pasting the transcript instead. |
| **setup-browser** | Gives your AI hands in the browser with Playwright, for sites with no connector. Sets up its own clean browser **and** your real Chrome through the free Playwright Extension. Installs Node.js if needed. |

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

Everything goes in your home folder. Nothing needs an admin password, and nothing is sent anywhere except the downloads listed here.

| Program | From | Why | Where |
| --- | --- | --- | --- |
| yt-dlp | [github.com/yt-dlp/yt-dlp](https://github.com/yt-dlp/yt-dlp) (official releases) | Downloads YouTube captions | `~/.local/bin/yt-dlp` |
| Deno | [deno.com](https://deno.com) (official installer) | Solves the JavaScript puzzle YouTube now puts in front of videos; also runs the caption cleaner | `~/.deno/bin/deno` |
| Node.js (only if missing) | [nodejs.org](https://nodejs.org) (official LTS) | Runs Playwright | `~/.local/node` |
| Playwright MCP | [github.com/microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) (Microsoft) | Browser control for your AI | Downloaded when first used |
| Playwright Extension | [Chrome Web Store](https://chromewebstore.google.com/detail/mmlmfjhmonkocbjadbfplnigmagldckm) (Microsoft) | Lets your AI work in the Chrome tabs you share | Chrome |

The skills also add a `## Tools` section and a `## Browser` section (the safety rules) to your vault's `AGENTS.md`.

## Good to know

- **YouTube sometimes says no** ("HTTP Error 429: Too Many Requests"). It's a limit on your connection, not a broken setup, and it usually clears within a few hours. In the meantime, open the video on YouTube, click **...more → Show transcript**, copy it and paste it into the chat.
- **Keep yt-dlp up to date.** YouTube changes often, and old versions stop working. `youtube-to-notes` updates it when a download fails, and running `setup-youtube` again updates everything.
- **The browser is the last resort.** If an app has a connector (Gmail, Calendar, Drive), that's faster and more reliable. Your AI drafts; you approve anything that sends, posts or pays.

## More skills worth trying

Install these with **install-skill**: "Use install-skill on <link>". Install one repo at a time, and only the skills you'll use.

| Repo | Why |
| --- | --- |
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | Website conversion (CRO), showing up in AI search, SEO audits, copywriting, lead magnets and more. Pick 2–3. |
| [blader/humanizer](https://github.com/blader/humanizer) | Rewrites AI-sounding text so it reads like you. |
| [Jakeschincariol/instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) | Reels, carousels and captions for Instagram. It writes, you post. Start with `ig-reel`, `ig-carousel` and `ig-caption`. |
| [nidhinjs/prompt-master](https://github.com/nidhinjs/prompt-master) | Writes the right prompt for any AI tool: images, video, ChatGPT. |

Already built in, so there's nothing to install: Copilot ships Obsidian's own skills (notes, Bases, Canvas), and your Claude account comes with Anthropic's skills, including **skill-creator**.

## Updating and removing

- **Update the kit:** paste the install message again and say "replace the existing ones".
- **Remove a skill:** switch it off in Settings → Copilot → Skills, then delete its folder from your Copilot skills folder.
- **Remove the programs:** delete `~/.local/bin/yt-dlp`, `~/.deno` and `~/.local/node`. To remove the browser tools, ask your AI to run `claude mcp remove playwright -s user` and `claude mcp remove playwright-chrome -s user`.

## Licence

MIT. See [LICENSE](LICENSE).
