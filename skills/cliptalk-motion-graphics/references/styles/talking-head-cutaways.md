# Talking head with cutaways (9:16)

`talking-head-cutaways` · Footage-led · 9:16 · original 37 s · 242 likes · made with Tesseract + GPT-6 Astra

**Best for:** creator video, founder update.

- Watch the original and copy its prompt: https://www.cliptalk.pro/claude-motion-graphics/a-talking-head-with-motion-cutaways
- Reference sheet (stills from the original, view it when you can): https://cdn.cliptalk.pro/cliptalk-assets-public/videos/claude-motion-graphics/contact-sheets/orenmeetsworld-2103589844597514745-sheet-1-1200.webp
- Creator: Oren John (@orenmeetsworld), https://x.com/orenmeetsworld/status/2103589844597514745

## The look

- **Look:** Talking-head vertical video in a real room. Cutaway panels drop in above the speaker: photo collages with small serif labels, tilted device mockups, glossy app icons, brushed gray studio backdrops with faint grid lines.
- **Type:** Word-by-word burned-in captions in the lower third, bold clean sans or elegant serif, key words in italic or bold.
- **Motion:** Punch-in zooms on the speaker, panels sliding down or springing in, icon pop-ins from blur to sharp, whip transitions, an on-screen cursor dragging. The speaker stays put while graphics change.
- **Pacing and sound:** A cutaway every 2 to 3 seconds, conversational and quick. Narrated on camera with captions, light beat and pop SFX.

## Building it

The original is built on clips: filmed, AI-generated or 3D-rendered. Code makes the graphics layer (type, cards, frames, captions, transitions) around the clips, placed with `<video data-start>` (runtime.md → Footage). Ask the user for their clips, or make them with an AI video or talking-avatar tool (audio.md → Cliptalk). Without clips, use the closest code-only style in the index instead and say so.

## Prompt (for Claude Motion or any chat without this skill)

```text
Make a 37-second 9:16 motion graphics video about [your website, product or topic]. Use my subject for all content, text and scenes. Match only the style below, not the subject of the reference.

Look: Talking-head vertical video in a real room. Cutaway panels drop in above the speaker: photo collages with small serif labels, tilted device mockups, glossy app icons, brushed gray studio backdrops with faint grid lines.
Type: Word-by-word burned-in captions in the lower third, bold clean sans or elegant serif, key words in italic or bold.
Motion: Punch-in zooms on the speaker, panels sliding down or springing in, icon pop-ins from blur to sharp, whip transitions, an on-screen cursor dragging. The speaker stays put while graphics change.
Pacing and sound: A cutaway every 2 to 3 seconds, conversational and quick. Narrated on camera with captions, light beat and pop SFX.
```
