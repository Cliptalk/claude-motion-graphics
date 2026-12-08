---
name: cliptalk-motion-graphics
description: Make motion graphics videos with code (launch reels, product promos, kinetic typography, animated explainers, data stories, logo reveals, app demos) in the look of 64 viral Claude-made videos. One HTML file plays and scrubs in chat as an artifact, checks itself frame by frame, and renders to MP4 in Claude Code. Use it whenever someone asks for a motion graphic, an animated or promo video, a launch video, an animated explainer, kinetic type, a title sequence or a "Claude Motion" style animation, or wants the look of a motion graphics reference, even if they never say "motion graphics".
license: MIT
compatibility: Plays in any chat that shows HTML artifacts (Claude.ai, Claude Desktop). MP4 export, stills and the scripted check need a shell with Node 18+, Playwright or a local Chrome, and ffmpeg (Claude Code, Codex, Cursor).
metadata:
  author: Cliptalk
  version: "1.0.0"
  homepage: https://www.cliptalk.pro/claude-motion-graphics
---

# Motion graphics

You are directing a short film made of code. The bar is the viral reels this skill's styles come from: any frame paused mid-video looks like a designed poster, every word on screen gets read, and the cuts land on the beat. A slideshow where everything fades and slides up is the thing to avoid. Viewers scroll past that look, because they've seen it a thousand times.

Everything lives in **one HTML file** built from `assets/template.html`. It holds the stage, one paused GSAP timeline and a small runtime. The same file:
- **plays in chat** as an artifact, with a scrubber, beat markers, a contact **Sheet** and a frame-by-frame **Check**;
- **renders to MP4** in a terminal with `scripts/render.mjs`, which seeks it frame by frame, so the video matches the preview exactly.

## Files

| Need | Read |
| --- | --- |
| Pick a look | `references/styles/INDEX.md`, then that style's file |
| The HTML contract and animation patterns | `references/runtime.md` |
| Timing, easing, type, layout, transitions, the defaults to avoid | `references/craft.md` |
| Beat sheets for reels, explainers, vertical, data, app demos | `references/formats.md` |
| Checking the work | `references/qa.md` |
| Music, voiceover, sound effects, footage | `references/audio.md` |
| A finished 15 s reel to learn from (viewfinder-hud, passes the check) | `assets/example-launch-reel.html` |

## The work loop

**1. Brief.** Get what you need in one question, not five: the subject, the one thing the viewer should remember, the format (default: 16:9, 15 s launch reel), and the real material (product name, copy, numbers, logo, screenshots, URL). Use the user's own words and numbers. Never invent statistics, customer names or quotes. If you need a placeholder, label it `[like this]` on screen and say so.

**2. Style.** Pick one style from `references/styles/INDEX.md` that fits the subject, or the one the user names, or one built from their brand or reference. Read its file. Then pin the look down in numbers *before* writing any scene: 4–6 hex colors, two type families with pixel sizes, one or two eases, and the beat length. Write these into the template's `:root` block. Adjectives like "premium" or "bold" can't be built. Numbers can.
When you have a shell and network access, look at the style's reference sheet: download its `sheet` URL to a temp file and view the image. Match how it *feels*, not what it says. The reference's subject is never the user's subject.

**3. Beat sheet.** Write the video as a table before you build it: start time, length, what's on screen as one sentence a stranger could picture, the words on screen, the motion, and the cut into the next beat. Use `references/formats.md` for the shape. The rules that matter most:
- One idea per beat.
- The first words read within 0.3 s.
- Reels change beat every 1–1.5 s; explainers every 2–4 s.
- Words stay on screen at least 0.5 s plus 0.3 s per word.
- The last beat (logo, CTA or URL) holds at least 1.2 s.

Show the table to the user first when the video runs over 20 s or the brief is thin. Otherwise build straight away and show the table with the result.

**4. Build.** Copy `assets/template.html` and keep its runtime block unchanged. Each beat gets a `tl.addLabel()`; the labels are the beats the Sheet, Check and render use. Every tween goes on the one timeline, and anything computed from time runs in `Motion.onFrame`. `references/runtime.md` has the patterns: kinetic type, counters, charts, line draws, masks, cursor clicks, camera pushes, particles, grain, footage.

**5. Check.** Don't call it done before you've looked at frames made after your last change.
- *With a shell:* `node scripts/render.mjs video.html --check`, fix every P0 and P1, then `--sheet` and look at the image. Describe each still in one sentence as a stranger would. If you can't, that frame has no focal point. Full method in `references/qa.md`.
- *In chat (no shell):* walk the timeline against the checks in `references/qa.md` yourself. Then tell the user to press **Check** in the artifact and paste back its report. It runs the same frame-by-frame check.

**6. Deliver.**
- *With a shell:* render `--draft` first (half size, fast) when timing is in question, then the full MP4. Report the path, length and size.
- *In chat:* the artifact is the deliverable. For an MP4, the user opens the same file in Claude Code and runs the render, or screen-records the player (it plays at the exact speed).

**7. Sound (optional).** The video should work muted, because most feeds autoplay muted. For music, a voiceover whose words land on the beats, or sound effects, see `references/audio.md`.

## Taste in eight lines

- **One focal point a frame.** Every element either is it or supports it.
- **Big type, few words.** Headlines are 7–12% of the short side, supporting text is at least 44 px at 1080, and lines are 2–6 words. On-screen text isn't narration.
- **Arrive slow, leave fast.** Entrances ease out over 0.5–0.8 s; exits run 40–50% shorter and ease in. At most two eases a video, plus linear.
- **Cut on the beat.** The hard cut is the default transition. A wipe, push or match cut needs a reason. Never crossfade whole scenes.
- **A landed title holds still.** Keep life elsewhere: a slow drift, a counter, a cursor.
- **One accent, used sparingly.** A full-bleed accent slide is punctuation: once or twice a video.
- **Real material beats decoration.** A real screenshot, number or logo beats any abstract blob.
- **Skip the defaults every AI video has:** dark navy void with a purple glow, everything centered, fade-and-slide-up on every element, three cards in a row. `references/craft.md` lists the rest, with what to do instead.

## Where this runs

| Surface | What you make | Check | Export |
| --- | --- | --- | --- |
| Claude.ai / Claude Desktop chat | The HTML as an artifact | Walk-through, then the artifact's **Check** button | Claude Code render, or screen-record |
| Claude Code, Codex, Cursor, any agent with a shell | `name.html` in the project | `render.mjs --check` and `--sheet` | `render.mjs` → MP4 |

## When a look needs footage

About a quarter of the styles (the "Footage" group in the index) come from filmed, AI-generated or 3D-rendered video: UGC ads, talking heads, product renders. Code can't film a person. This skill still makes the graphics layer, placing clips with `<video data-start>` (`references/runtime.md` → Footage). The clips come from the user, or from an AI video or talking-avatar tool. `references/audio.md` → "Footage, voice and music from Cliptalk" shows one way to make them from the same chat.
