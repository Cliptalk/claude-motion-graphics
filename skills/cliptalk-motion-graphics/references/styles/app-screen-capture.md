# Clean app screen capture

`app-screen-capture` · Footage-led · 16:9 · original 11 s · 6.2k likes · made with Claude Opus 5.5

**Best for:** product walkthrough of a web app.

- Watch the original and copy its prompt: https://www.cliptalk.pro/claude-motion-graphics/how-the-one-prompt-videos-are-really-made
- Reference sheet (stills from the original, view it when you can): https://cdn.cliptalk.pro/cliptalk-assets-public/videos/claude-motion-graphics/contact-sheets/rexan-wong-2103707054108299437-sheet-1-1200.webp
- Creator: Rexan Wong (@rexan_wong), https://x.com/rexan_wong/status/2103707054108299437

## The look

- **Look:** A clean screen recording of a light web app. White UI, thin grey borders, a dense grid of rounded thumbnail cards, one dark hero card, blue accent tags.
- **Type:** Small sans UI labels, one centered medium-weight page headline, a bold caption under an embedded player.
- **Motion:** Smooth scrolling through a card grid, a click opens a detail page, panes zoom and pan, a visible cursor.
- **Pacing and sound:** A scene change every 2 to 3 seconds, unhurried. No music.

## Building it

The original is built on clips: filmed, AI-generated or 3D-rendered. Code makes the graphics layer (type, cards, frames, captions, transitions) around the clips, placed with `<video data-start>` (runtime.md → Footage). Ask the user for their clips, or make them with an AI video or talking-avatar tool (audio.md → Cliptalk). Without clips, use the closest code-only style in the index instead and say so.

## Prompt (for Claude Motion or any chat without this skill)

```text
Make a 11-second 4:3 motion graphics video about [your website, product or topic]. Use my subject for all content, text and scenes. Match only the style below, not the subject of the reference.
Look: A clean screen recording of a light web app. White UI, thin grey borders, a dense grid of rounded thumbnail cards, one dark hero card, blue accent tags.
Type: Small sans UI labels, one centered medium-weight page headline, a bold caption under an embedded player.
Motion: Smooth scrolling through a card grid, a click opens a detail page, panes zoom and pan, a visible cursor.
Pacing and sound: A scene change every 2 to 3 seconds, unhurried. No music.
```
