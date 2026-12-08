# Formats: beat sheets that work

Write the beat sheet as a table before building:

| # | Start | Len | On screen (one sentence a stranger could picture) | Words | Motion | Cut into next |
| --- | --- | --- | --- | --- | --- | --- |

These shapes are starting points. Bend them to the material, but keep the rhythm rules from `craft.md`.

## Launch reel: 15 s, 16:9 (the default)

The shape of most viral Claude reels: a fast run of single ideas, then the name.

| # | Start | Len | Beat |
| --- | --- | --- | --- |
| 1 | 0.0 | 1.2 | **Hook:** the problem or the promise in 2–4 words, slammed in |
| 2 | 1.2 | 1.3 | Twist or tension: a second line that flips the first |
| 3 | 2.5 | 1.5 | The product appears: logo mark, app window or hero object |
| 4–8 | 4.0 | 1.2–1.5 each | One feature or proof per beat: a UI moment, a number counting up, a before/after, a cursor click |
| 9 | 11.0 | 1.5 | The payoff: a big number, a result or a short testimonial line |
| 10 | 12.5 | 2.5 | **Logo + CTA/URL**, held still |

Rhythm: accelerate through beats 4–8, then let beat 10 breathe.

## Launch film: 30–60 s, 16:9

Three acts: **problem** (20%), **product** (60%, 3–5 features, each 4–8 s with 2–3 beats inside), **proof + CTA** (20%). Change palette or ground between acts with a wipe, and keep everything else cut-based.

## Explainer: 30–90 s

- One idea per scene. A scene builds in 2–4 beats: the claim, the visual that proves it, the takeaway word.
- Beats every 2–4 s. Text stays on screen longer, because viewers are learning.
- Build diagrams step by step (draw the line, then the label, then the arrow). Never show a finished diagram at once.
- With a voiceover, each beat lands on its word (`audio.md`). Without one, every scene needs one on-screen line that carries it.

## Data story: 10–20 s

- One number per beat, huge (200–320 px), counting up over 0.8–1.5 s with `power2.out`, its label small beneath.
- Charts draw themselves: bars grow from the baseline, lines draw, the key bar gets the accent.
- End on the one number that matters most, held.

## App or UI demo: 15–30 s

- Rebuild the key screens in HTML with the real copy, or frame real screenshots. Don't invent a UI.
- Move a cursor along a path, click with a squash, and have the UI respond (state change, toast, counter).
- Zoom into the part that matters (`scale` on a `.cam` wrapper), then pull back out. One zoom a beat at most.

## Kinetic typography: 10–30 s

- The words *are* the picture. Size encodes emphasis, so the key word is 2–3× the rest.
- Vary the entrance per line (slam, mask up, typed, split chars). Keep one ease family.
- Beats follow the phrasing of the line as spoken aloud, even without audio.

## Logo reveal / sting: 3–6 s

- One idea: a shape becomes the mark (match cut), lines draw into it, or tiles assemble.
- About 70% of the time is the build, and about 30% is the held mark with the wordmark under it.

## Vertical (9:16) for Reels, TikTok and Shorts

- 1080×1920. Keep key text out of the top 12% and the bottom 20% (that's where the feed UI sits).
- Stack, don't shrink: type at the same pixel sizes as 16:9, in more lines.
- Hook in the first 0.3 s matters even more here.

## Lengths

Reels and social posts: 7–15 s. Launch films: 30–60 s. Explainers: 30–90 s. Anything longer is a series of these: plan it as chapters and build one chapter per file.
