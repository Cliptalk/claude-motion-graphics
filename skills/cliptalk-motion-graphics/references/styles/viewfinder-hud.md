# Viewfinder HUD showreel

`viewfinder-hud` · Bold reels · 16:9 · original 15 s · 16.2k likes · made with Claude Opus 5.5

**Best for:** launch reel, personal or agency showreel.

- Watch the original and copy its prompt: https://www.cliptalk.pro/claude-motion-graphics/the-showreel-that-started-it
- Reference sheet (stills from the original, view it when you can): https://cdn.cliptalk.pro/cliptalk-assets-public/videos/claude-motion-graphics/contact-sheets/stephanlivera-2103315922098470926-sheet-1-1200.webp
- Creator: Stephan Livera (@stephanlivera), https://x.com/stephanlivera/status/2103315922098470926

## The look

- **Look:** Full-bleed color slides in near-black, cream, vermilion (#F04A35) and electric blue. Flat 2D with dot particles. A viewfinder HUD frames every slide with corner brackets and timecode.
- **Type:** Heavy wide grotesk caps filling the frame, light serif italic subtitle, tiny mono HUD labels. Words slam in with motion blur.
- **Motion:** Snappy overshoot easing, a dot morphing into shapes, pattern fields rippling in color waves, hard color-block cuts.
- **Pacing and sound:** A new beat every 1 to 1.5 seconds, punchy finale. Tight electronic beat with whooshes. No narration.

## Recipe

Read from the original frame by frame. Keep the system (the HUD, the grounds, the type, the moves). Replace every word and the subject with the user's.

### Tokens

```css
:root {
  --black: #111113; --cream: #F2EEE6; --vermilion: #F04A35; --blue: #2B35F0; --lime: #E4FF3A;
  --display: "Archivo", "Arial Black", sans-serif;   /* wide, 900, caps */
  --serif: "Instrument Serif", Georgia, serif;        /* italic, one line on the end card */
  --mono: "JetBrains Mono", ui-monospace, monospace;  /* the HUD */
}
```

```html
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,500..900&family=Instrument+Serif:ital@1&family=JetBrains+Mono:wght@500&display=block" rel="stylesheet">
```

- Wide slam words: `font: 900 230px/0.9 var(--display); font-stretch: 125%; letter-spacing: -0.01em; text-transform: uppercase`.
- Single-word beats ("IN.", "LINEAR."): `font-stretch: 100%`, 300–380 px, cream on black. The period is a vermilion circle.
- HUD labels: `500 15px var(--mono)`, caps, `letter-spacing: .14em`. The HUD is decoration, so its container carries `data-qa-ignore` (as in the markup below).
- Kickers that carry copy (`IN THE CLAUDE CHAT →`): mono caps at 40–48 px, not HUD size.
- Eases: `expo.out` for arrivals and `power3.in` for exits. `back.out(1.8)` only for the dot pops.

### Grounds: a new full-bleed color on every beat (hard cuts)

black (open) → vermilion (name slam) → blue (dot morph) → black (pattern field) → black (one word + period) → cream (bars) → lime (one-beat breath, almost empty) → black (one word) → vermilion (end card). One ground per beat. The HUD flips between cream and ink to stay readable.

### The viewfinder HUD (on every slide, never moves)

```html
<div id="hud" data-qa-ignore style="position:absolute;inset:0;color:var(--cream);pointer-events:none;font:500 15px var(--mono);letter-spacing:.14em;text-transform:uppercase">
  <i style="position:absolute;left:48px;top:48px;width:28px;height:28px;border-left:2px solid;border-top:2px solid"></i>
  <i style="position:absolute;right:48px;top:48px;width:28px;height:28px;border-right:2px solid;border-top:2px solid"></i>
  <i style="position:absolute;left:48px;bottom:48px;width:28px;height:28px;border-left:2px solid;border-bottom:2px solid"></i>
  <i style="position:absolute;right:48px;bottom:48px;width:28px;height:28px;border-right:2px solid;border-bottom:2px solid"></i>
  <span style="position:absolute;left:96px;top:58px">BRAND · MOTION REEL — 2026</span>
  <span id="hud-scene" style="position:absolute;right:96px;top:58px">01 — HOOK</span>
  <span id="hud-tc" style="position:absolute;left:96px;bottom:58px">00:00:00:00 · 30 FPS</span>
  <span style="position:absolute;right:96px;bottom:58px">120 BPM ■■□□</span>
  <i id="hud-line" style="position:absolute;left:96px;right:96px;bottom:86px;height:1px;background:currentColor;opacity:.35;transform-origin:0 50%"></i>
</div>
```

```js
const scenes = ["HOOK", "IDENTITY", "MORPHS", "SYSTEM", "KINETIC TYPE", "DATA", "BREATH", "PRINCIPLE", "END"]; // your beat names
Motion.onFrame((t) => {
  const f = Math.floor(t * 30), ff = String(f % 30).padStart(2, "0"), ss = String(Math.floor(t) % 60).padStart(2, "0");
  document.querySelector("#hud-tc").textContent = `00:00:${ss}:${ff} · 30 FPS`;
  const b = Motion.beats(); let i = 0; while (i + 1 < b.length && b[i + 1].t <= t) i++;
  document.querySelector("#hud-scene").textContent = `${String(i + 1).padStart(2, "0")} — ${scenes[i] || ""}`;
  document.querySelector("#hud-line").style.transform = `scaleX(${t / Motion.duration})`;
});
// flip the HUD to ink on light grounds: tl.set("#hud", { color: "#111113" }, "b6")
```

### Signature moves

**1. Wide slam with a smear:** the word lands stretched and blurred sideways, then snaps tight.

```js
tl.fromTo("#s2 .slam", { scaleX: 1.45, filter: "blur(16px)", opacity: 0 },
  { scaleX: 1, filter: "blur(0px)", opacity: 1, duration: 0.34, ease: "expo.out" }, "b2");
```

**2. A dot becomes everything:** one dot grows into a circle, and satellites pop onto a ring around it.

```js
tl.fromTo("#s3 .core", { scale: 0.06 }, { scale: 1, duration: 0.7, ease: "expo.out" }, "b3")
  .from("#s3 .sat", { scale: 0, duration: 0.35, ease: "back.out(1.8)", stagger: 0.04 }, "b3+=0.3")
  .to("#s3 .ring", { rotation: 30, duration: 1.8, ease: "none" }, "b3");
// .sat: 12 small cream dots placed on a circle (left/top from cos/sin), inside .ring (rotates around the stage center)
```

**3. Pattern field flipping in a wave:** truchet tiles (quarter-circle arcs) rotate 90° in a wave from the center.

```js
const cv = document.querySelector("#truchet"), g = cv.getContext("2d"); // <canvas id="truchet" width="1920" height="1080">
const T = 120, cols = 16, rows = 9, rnd = Motion.random(11), ez = gsap.parseEase("expo.inOut");
const base = Array.from({ length: cols * rows }, () => (rnd() < 0.5 ? 0 : 1));
const fieldStart = 5.4; // = the beat's label time
Motion.onFrame((t) => {
  g.clearRect(0, 0, cv.width, cv.height); g.strokeStyle = "#F2EEE6"; g.lineWidth = 22;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const d = Math.hypot(c - cols / 2 + 0.5, r - rows / 2 + 0.5);
    const k = ez(Math.min(1, Math.max(0, (t - fieldStart - 0.2 - d * 0.07) / 0.5)));
    g.save(); g.translate(c * T + T / 2, r * T + T / 2); g.rotate((base[r * cols + c] + k) * Math.PI / 2);
    g.beginPath(); g.arc(-T / 2, -T / 2, T / 2, 0, Math.PI / 2); g.stroke();
    g.beginPath(); g.arc(T / 2, T / 2, T / 2, Math.PI, Math.PI * 1.5); g.stroke();
    g.restore();
  }
});
```

**4. One word and a vermilion period:** a single huge word arrives in two halves (the word, then the dot pops 0.15 s later), with a tiny mono kicker above it (`ACCELERATE →`).

```js
tl.from("#s5 .word", { yPercent: 40, opacity: 0, duration: 0.4 }, "b5")
  .from("#s5 .dot", { scale: 0, duration: 0.3, ease: "back.out(2.2)" }, "b5+=0.15");
```

**5. Bars that rise with vertical blur** on a cream ground: blue blocks grow from the baseline, blurred while moving.

```js
tl.fromTo("#s6 .bar", { scaleY: 0, filter: "blur(10px)", transformOrigin: "50% 100%" },
  { scaleY: 1, filter: "blur(0px)", duration: 0.55, ease: "expo.out", stagger: 0.08 }, "b6");
```

**6. End card on vermilion:** a 12-spoke asterisk mark spins in (−90° → 0°) beside the wordmark slam. A serif italic line masks up beneath it, then a mono info row (`SHOWREEL 2026 · 15 SECONDS · EVERY FRAME WRITTEN IN CODE · AVAILABLE NOW`). Hold 1.5 s.

### Pacing

The original opens on a few black frames. Still land the first words by 0.3 s: the black can be the frame the first slam smears in from.

At 120 BPM, a beat is 0.5 s and a scene is 4 beats (2 s). Speed up to 2-beat scenes in the middle (the one-word beats), and let the end card hold 3–4 beats. Cuts land on the beat: label times = `i * 0.5`.

## Prompt (for Claude Motion or any chat without this skill)

```text
Make a 15-second 16:9 motion graphics video about [your website, product or topic]. Use my subject for all content, text and scenes. Match only the style below, not the subject of the reference.
Look: Full-bleed color slides in near-black, cream, vermilion (#F04A35) and electric blue. Flat 2D with dot particles. A viewfinder HUD frames every slide with corner brackets and timecode.
Type: Heavy wide grotesk caps filling the frame, light serif italic subtitle, tiny mono HUD labels. Words slam in with motion blur.
Motion: Snappy overshoot easing, a dot morphing into shapes, pattern fields rippling in color waves, hard color-block cuts.
Pacing and sound: A new beat every 1 to 1.5 seconds, punchy finale. Tight electronic beat with whooshes. No narration.
```
