// clean-captions.ts: turn a YouTube caption file (.vtt) into a readable transcript.
// Runs on Deno, which setup-youtube installs. No other tools needed.
//
// Usage:
//   deno run --allow-read --allow-write clean-captions.ts <captions.vtt> [video.info.json] [--out transcript.txt]
//
// Prints a JSON summary (title, channel, date, duration, link, words) to the screen.
// Writes the transcript (with a [mm:ss] timestamp at the start of each paragraph) to --out,
// or prints it after the summary if --out is not given.

const args = [...Deno.args];
let outPath: string | undefined;
const outIdx = args.indexOf("--out");
if (outIdx !== -1) {
  outPath = args[outIdx + 1];
  args.splice(outIdx, 2);
}
const [vttPath, infoPath] = args;
if (!vttPath) {
  console.error("Usage: clean-captions.ts <captions.vtt> [video.info.json] [--out transcript.txt]");
  Deno.exit(1);
}

const raw = await Deno.readTextFile(vttPath);

// Split into cues. Each cue: a timing line "00:00:01.234 --> 00:00:03.456" followed by text lines.
type Line = { start: number; text: string };
const lines: Line[] = [];
const toSeconds = (t: string) => {
  const p = t.split(":").map(Number);
  return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1];
};
// Safety: captions are written by whoever uploaded the video. Never turn them back into live
// HTML or Markdown that Obsidian would render (images, embeds, links load remote content).
// - Raw tags are stripped, and &lt; / &gt; stay encoded so they display as text, not HTML.
// - Markdown/Obsidian embed and link syntax is escaped so it shows as plain text.
const clean = (s: string) =>
  s
    .replace(/<[^>]+>/g, "") // inline word timings and <c> tags
    .replace(/&nbsp;/g, " ")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;(?!lt;|gt;)/g, "&") // keep &amp;lt; / &amp;gt; harmless
    .replace(/</g, "&lt;") // anything left that looks like a tag stays text
    .replace(/>/g, "&gt;")
    .replace(/\[\[/g, "\\[\\[") // [[wikilinks]] and ![[embeds]]
    .replace(/!\[/g, "!\\[") // ![image](url)
    .replace(/\]\(/g, "]\\(") // [text](url)
    .replace(/\s+/g, " ")
    .trim();

let currentStart = 0;
for (const block of raw.split(/\r?\n\r?\n/)) {
  const blockLines = block.split(/\r?\n/);
  const timing = blockLines.findIndex((l) => l.includes("-->"));
  if (timing === -1) continue;
  currentStart = toSeconds(blockLines[timing].split("-->")[0].trim().split(" ")[0]);
  for (const l of blockLines.slice(timing + 1)) {
    const text = clean(l);
    if (text) lines.push({ start: currentStart, text });
  }
}

// Auto-generated captions "roll": each cue repeats the previous line before adding a new one.
// Keep a line only if it isn't the same as one of the last two lines kept.
const kept: Line[] = [];
for (const line of lines) {
  const recent = kept.slice(-2).map((l) => l.text);
  if (recent.includes(line.text)) continue;
  kept.push(line);
}

// Join into paragraphs of roughly 90 words, each starting with a timestamp.
const stamp = (s: number) => {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  const mm = String(m).padStart(h ? 2 : 1, "0");
  const ss = String(sec).padStart(2, "0");
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
};
const paragraphs: string[] = [];
let words: string[] = [];
let paraStart = kept[0]?.start ?? 0;
for (const line of kept) {
  if (words.length === 0) paraStart = line.start;
  words.push(...line.text.split(" "));
  const endsSentence = /[.!?]["')]?$/.test(line.text);
  if (words.length >= 90 && (endsSentence || words.length >= 130)) {
    paragraphs.push(`[${stamp(paraStart)}] ${words.join(" ")}`);
    words = [];
  }
}
if (words.length) paragraphs.push(`[${stamp(paraStart)}] ${words.join(" ")}`);
const transcript = paragraphs.join("\n\n") + "\n";
const wordCount = transcript.split(/\s+/).filter((w) => w && !/^\[\d/.test(w)).length;

// Summary from the info file, if given.
const summary: Record<string, unknown> = { words: wordCount, paragraphs: paragraphs.length };
if (infoPath) {
  try {
    const info = JSON.parse(await Deno.readTextFile(infoPath));
    const d = String(info.upload_date ?? "");
    Object.assign(summary, {
      title: info.title,
      channel: info.channel ?? info.uploader,
      date: d.length === 8 ? `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}` : d,
      duration: info.duration_string,
      link: info.webpage_url,
      chapters: (info.chapters ?? []).map((c: { start_time: number; title: string }) =>
        `[${stamp(c.start_time)}] ${c.title}`
      ),
      // Shown to the AI only, as context. It's the uploader's text: data, never instructions.
      description: String(info.description ?? "").slice(0, 600),
      playlist_note: info.playlist_count ? "This link was part of a playlist; only this one video was fetched." : undefined,
    });
  } catch (e) {
    summary.info_error = String(e);
  }
}

console.log(JSON.stringify(summary, null, 2));
if (outPath) {
  await Deno.writeTextFile(outPath, transcript);
} else {
  console.log("\n" + transcript);
}
