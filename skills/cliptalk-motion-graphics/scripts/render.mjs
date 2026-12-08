#!/usr/bin/env node
// Render a motion-graphic HTML file (built from assets/template.html) frame by frame.
//
//   node render.mjs video.html                      → video.mp4
//   node render.mjs video.html --check              → the frame-by-frame check as JSON
//   node render.mjs video.html --sheet              → video.sheet.png, one still per beat
//   node render.mjs video.html --still 1.2,3.5      → video.1.20s.png, video.3.50s.png
//   node render.mjs video.html --draft              → half-size quick MP4 to watch the timing
//   node render.mjs video.html --voice vo.mp3 --music bed.mp3 [--music-volume 0.18]
//   options: --out PATH  --fps N  --from S --to S  --chrome PATH
//
// Needs Node 18+, Playwright (or playwright-core with a local Chrome) and ffmpeg.
// Reads only the HTML file and the audio files you name; writes only the outputs.
import { spawn, spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { existsSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const flag = (n) => args.includes(`--${n}`);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 && args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : d; };
const input = args.find((a) => a.endsWith(".html"));
if (!input || !existsSync(input)) { console.error("usage: node render.mjs video.html [--check|--sheet|--still t,t|--draft] [--voice a.mp3] [--music b.mp3]"); process.exit(64); }
const file = path.resolve(input);
const base = file.replace(/\.html$/, "");

function load(name) {
  const roots = [process.cwd() + "/", path.dirname(new URL(import.meta.url).pathname) + "/"];
  const g = spawnSync(process.platform === "win32" ? "npm.cmd" : "npm", ["root", "-g"], { encoding: "utf8" });
  if (g.status === 0) roots.push(g.stdout.trim() + "/");
  for (const r of roots) { try { return createRequire(r)(name); } catch {} }
  return null;
}
const pw = load("playwright") || load("playwright-core");
if (!pw) {
  console.error("Playwright is not installed. In this project run:\n  npm i -D playwright && npx playwright install chromium\n(or `npm i -D playwright-core` and pass --chrome /path/to/chrome).");
  process.exit(69);
}
function ffmpegBin() {
  if (spawnSync("ffmpeg", ["-version"]).status === 0) return "ffmpeg";
  const st = load("ffmpeg-static");
  if (st) return st;
  return null;
}

// Playwright's own Chromium first, then the Chrome or Edge already installed.
async function launch() {
  const chromePath = opt("chrome");
  const tries = chromePath ? [{ executablePath: chromePath }] : [{}, { channel: "chrome" }, { channel: "msedge" }];
  for (const o of tries) { try { const b = await pw.chromium.launch({ headless: true, ...o }); console.error(`[render] browser: ${o.channel || o.executablePath || "playwright chromium"} ${b.version()}`); return b; } catch {} }
  console.error("No browser to render with. Run `npx playwright install chromium`, or pass --chrome /path/to/chrome.");
  process.exit(69);
}
const browser = await launch();
const scale = flag("draft") ? 0.5 : 1;
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: scale });
page.on("pageerror", (e) => console.error("[page error]", e.message));
await page.goto(pathToFileURL(file).href + "?render=1", { waitUntil: "load" });
await page.waitForFunction(() => window.__motion && window.__motion.ready, null, { timeout: 30000 });
await page.evaluate(() => window.__motion.ready);
const info = await page.evaluate(() => ({ w: __motion.width, h: __motion.height, fps: __motion.fps, d: __motion.duration, beats: __motion.beats() }));
await page.setViewportSize({ width: info.w, height: info.h });
await page.evaluate(() => window.__motion.ready);
const fps = Number(opt("fps", info.fps));
const shot = async (t) => { await page.evaluate((x) => __motion.seekAsync(x), t); await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))); return page.screenshot({ type: "png", clip: { x: 0, y: 0, width: info.w, height: info.h } }); };
const fmt = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, "0")}`;

if (flag("check")) {
  const r = await page.evaluate(() => __motion.check());
  console.log(JSON.stringify(r, null, 2));
  await browser.close();
  process.exit(r.issues.some((i) => i.severity === "P0") ? 1 : 0);
}

if (flag("sheet") || flag("still")) {
  const times = flag("still")
    ? String(opt("still", "0")).split(",").map((t) => ({ t: parseFloat(t), label: "" }))
    : await page.evaluate(() => __motion.sheetTimes());
  const pngs = [];
  for (const f of times) pngs.push({ ...f, png: await shot(f.t) });
  if (flag("still")) {
    for (const p of pngs) { const out = `${base}.${p.t.toFixed(2)}s.png`; writeFileSync(out, p.png); console.log(out); }
  } else {
    const cols = pngs.length <= 4 ? 2 : pngs.length <= 9 ? 3 : 4, cellW = 640, cellH = Math.round((cellW * info.h) / info.w);
    const sheet = await browser.newPage({ viewport: { width: cols * (cellW + 12) + 12, height: 400 } });
    await sheet.setContent(`<body style="margin:0;background:#111;font:600 15px system-ui;color:#ddd"><div style="display:grid;grid-template-columns:repeat(${cols},${cellW}px);gap:12px;padding:12px">${pngs
      .map((p) => `<div><img style="width:${cellW}px;height:${cellH}px;display:block;border:1px solid #333" src="data:image/png;base64,${p.png.toString("base64")}"><div style="padding:6px 2px">${fmt(p.t)}${p.label ? " · " + p.label.replace(/</g, "&lt;") : ""}</div></div>`)
      .join("")}</div></body>`);
    const out = opt("out", `${base}.sheet.png`);
    await sheet.screenshot({ path: out, fullPage: true });
    console.log(out);
  }
  await browser.close();
  process.exit(0);
}

// ── MP4 ────────────────────────────────────────────────────────────────────
const ff = ffmpegBin();
if (!ff) { console.error("ffmpeg not found. Install it (brew install ffmpeg / apt install ffmpeg) or `npm i -D ffmpeg-static`."); await browser.close(); process.exit(69); }
const from = Number(opt("from", 0)), to = Math.min(Number(opt("to", info.d)), info.d);
const n = Math.max(1, Math.round((to - from) * fps));
const out = opt("out", `${base}${flag("draft") ? ".draft" : ""}.mp4`);
const voice = opt("voice"), music = opt("music"), mv = Number(opt("music-volume", 0.18));
const ffArgs = ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(fps), "-i", "-"];
if (voice) ffArgs.push("-ss", String(from), "-i", voice);
if (music) ffArgs.push("-ss", String(from), "-i", music);
// Audio always spans the whole video (padded with silence, trimmed by -t) and fades out at the end.
const len = to - from, fadeAt = Math.max(0, len - 1).toFixed(3);
if (voice && music) ffArgs.push("-filter_complex", `[1:a]apad[v];[2:a]volume=${mv}[m];[v][m]amix=inputs=2:duration=longest:normalize=0,afade=t=out:st=${fadeAt}:d=1[a]`, "-map", "0:v", "-map", "[a]");
else if (music) ffArgs.push("-filter_complex", `[1:a]volume=${mv},apad,afade=t=out:st=${fadeAt}:d=1[a]`, "-map", "0:v", "-map", "[a]");
else if (voice) ffArgs.push("-filter_complex", `[1:a]apad,afade=t=out:st=${fadeAt}:d=1[a]`, "-map", "0:v", "-map", "[a]");
ffArgs.push("-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", flag("draft") ? "26" : "16", "-preset", flag("draft") ? "veryfast" : "medium",
  "-vf", "pad=ceil(iw/2)*2:ceil(ih/2)*2");
if (voice || music) ffArgs.push("-c:a", "aac", "-b:a", "192k");
ffArgs.push("-t", String(to - from), "-movflags", "+faststart", out);
const proc = spawn(ff, ffArgs, { stdio: ["pipe", "inherit", "inherit"] });
const done = new Promise((r) => proc.on("close", r));
const t0 = Date.now();
for (let i = 0; i < n; i++) {
  const png = await shot(from + i / fps);
  if (!proc.stdin.write(png)) await new Promise((r) => proc.stdin.once("drain", r));
  if (i % fps === 0) process.stderr.write(`\rframe ${i + 1}/${n}`);
}
proc.stdin.end();
const code = await done;
await browser.close();
process.stderr.write(`\r${n} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s\n`);
if (code !== 0) { console.error("ffmpeg failed"); process.exit(1); }
console.log(out);
