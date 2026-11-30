---
name: setup-youtube
description: One-time setup so your AI can read YouTube videos for free. Installs yt-dlp (a YouTube downloader) and Deno (the puzzle-solver YouTube now requires) in your home folder without admin rights, updates yt-dlp, runs a test video, and writes the tool locations into AGENTS.md. Run when the user says /setup-youtube, "set up YouTube", "install yt-dlp", or when youtube-to-notes reports the tools are missing or YouTube downloads keep failing.
metadata:
  copilot-enabled-agents: claude,codex
---

# Set up YouTube capture

You are setting up two free programs so the `youtube-to-notes` skill can read YouTube videos:

- **yt-dlp**: a free, open-source program that downloads things from YouTube, including captions. From github.com/yt-dlp/yt-dlp.
- **Deno**: a free program that runs JavaScript outside a web browser. YouTube now puts small JavaScript puzzles in front of its videos. A browser solves them without you noticing; yt-dlp hands them to Deno. From deno.com.

The person you're helping is probably not technical. Talk in plain words, keep every message short, and never ask them to open Terminal themselves.

## Step 1: Explain, then wait for a yes

Before installing anything, tell them in 4–6 short lines:
- what you'll install (yt-dlp and Deno), where (their home folder: `~/.local/bin` and `~/.deno`), and that no admin password is needed
- that both are free and open source
- that you'll run one short test video and save the tool locations in AGENTS.md
- that if they already have yt-dlp, you'll use it and update it

Then wait for them to say yes. If they're in Plan mode, this is the plan.

## Step 2: Check what's already there

Work out the operating system first (`uname -sm` on Mac/Linux; on Windows use PowerShell and `$env:PROCESSOR_ARCHITECTURE`).

Look for each tool before installing it:
- Mac/Linux: `command -v yt-dlp deno`, then `~/.local/bin/yt-dlp`, `~/.deno/bin/deno`, `/opt/homebrew/bin/…`, `/usr/local/bin/…`
- Windows: `Get-Command yt-dlp, deno -ErrorAction SilentlyContinue`, then `$env:USERPROFILE\.local\bin\yt-dlp.exe` and `$env:USERPROFILE\.deno\bin\deno.exe`

Use what's already installed. Note each tool's full path, because later chats may not have the same search path (PATH) you have now. Also note, for each tool, whether it was **already on this computer** or **installed by setup-youtube**. Step 6 records this, so that undoing the kit later never removes something they had before.

## Step 3: Install what's missing

### Mac or Linux

**Deno** (installs to `~/.deno/bin/deno`, no admin, doesn't edit their shell files):
```bash
curl -fsSL https://deno.land/install.sh | sh -s -- -y --no-modify-path
```

**yt-dlp** (a single file from yt-dlp's official GitHub releases):
```bash
mkdir -p ~/.local/bin
# Mac (works on both Apple Silicon and Intel):
curl -fL -o ~/.local/bin/yt-dlp https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp_macos
# Linux instead:
# curl -fL -o ~/.local/bin/yt-dlp https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp_linux
chmod +x ~/.local/bin/yt-dlp
```
If macOS later refuses to run it ("cannot be opened" / "unidentified developer"), clear the download flag: `xattr -d com.apple.quarantine ~/.local/bin/yt-dlp`. The first run can take 10–20 seconds while it unpacks; that's normal.

### Windows (PowerShell, no admin)

> Windows support is new. If any step fails, tell the person exactly what failed so they can post it in the community.

**Deno:**
```powershell
irm https://deno.land/install.ps1 | iex
```
**yt-dlp:**
```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.local\bin" | Out-Null
Invoke-WebRequest -Uri https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp.exe -OutFile "$env:USERPROFILE\.local\bin\yt-dlp.exe"
```

## Step 4: Make sure yt-dlp is up to date

YouTube changes its puzzle often, and older yt-dlp versions stop working. Update every time this skill runs:
- Downloaded from GitHub (the usual case): `<yt-dlp path> -U`. This only updates yt-dlp.
- Installed with Homebrew: `brew upgrade yt-dlp`. **Ask first.** Homebrew also updates the programs yt-dlp depends on, and that can include a new version of Python, which changes what `python3` runs on their computer. Say this in one line and wait for a yes. If they say no, skip the update and carry on.
- Installed with pip: `python3 -m pip install -U "yt-dlp[default]"`. Ask first, for the same reason.

After any Homebrew or pip update, tell them in one line what else it changed, if anything (for example "it also installed Python 3.x").

Update Deno only if it's older than version 2.3: `<deno path> upgrade`.

## Step 5: Test it

Use a temporary folder outside the vault (Mac/Linux: `mktemp -d`; Windows: a new folder under `$env:TEMP`). Run, with the full paths you found:
```bash
"<yt-dlp>" --no-playlist --js-runtimes "deno:<deno>" --skip-download --write-info-json --write-subs --write-auto-subs --sub-langs "en,en-orig" --sub-format vtt -o "%(id)s.%(ext)s" "https://www.youtube.com/watch?v=jNQXAC9IVRw"
```
It passes if a `.vtt` caption file and an `.info.json` file appear. Delete the temporary folder afterwards.

If it fails:
- **"HTTP Error 429: Too Many Requests"**: YouTube is limiting requests from this connection. Setup still worked. Tell them it usually clears within a few hours, and that `youtube-to-notes` can always use a pasted transcript instead.
- **"No supported JavaScript runtime"**: the Deno path is wrong. Re-check Step 2.
- **Anything else**: run `"<yt-dlp>" -U` once and try again. If it still fails, show them the last 5 lines of the error in plain words.

## Step 6: Save the tool locations in AGENTS.md

Open `AGENTS.md` at the top of the vault (create it if it doesn't exist). Add or replace a section called `## Tools`, keeping everything else exactly as it is:

```markdown
## Tools

Set up by setup-youtube on YYYY-MM-DD. Always use these full paths.

- yt-dlp: /full/path/to/yt-dlp (installed by setup-youtube | already on this computer, via Homebrew/pip/other)
- Deno: /full/path/to/deno (installed by setup-youtube | already on this computer, via Homebrew/other)
- YouTube commands always include `--no-playlist --js-runtimes "deno:<Deno path above>"`.
- If YouTube downloads start failing, update yt-dlp first: `<yt-dlp path> -U` for a GitHub download, `brew upgrade yt-dlp` for Homebrew (ask first; it can update Python too).
```

Fill in the brackets with what's actually true. The "installed by" notes are what make undoing the kit safe.

If the vault has a `CLAUDE.md` that doesn't already point to AGENTS.md, leave it alone and just mention it.

## Step 7: Tell them it's done

In 3–4 lines: what's installed and where, whether the test video worked, and the next step:
> Try it: "Use youtube-to-notes on [paste a YouTube link]"
