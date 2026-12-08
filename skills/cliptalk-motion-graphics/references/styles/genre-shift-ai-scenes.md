# Genre-shifting AI scenes

`genre-shift-ai-scenes` · Footage-led · 16:9 · original 46 s · 312 likes · made with Tesseract

**Best for:** story, worldbuilding, evolution.

- Watch the original and copy its prompt: https://www.cliptalk.pro/claude-motion-graphics/from-a-cave-to-a-cyber-city
- Reference sheet (stills from the original, view it when you can): https://cdn.cliptalk.pro/cliptalk-assets-public/videos/claude-motion-graphics/contact-sheets/trymirage-2102825183669006742-sheet-1-1200.webp
- Creator: Mirage (@trymirage), https://x.com/trymirage/status/2102825183669006742

## The look

- **Look:** Cinematic AI-rendered scenes that change genre each shot: dim concrete, sunlit futuristic, blueprint wireframe, sunset comic city, neon grid night. Floating glowing prompt bar at the bottom, HUD panels and keyframe tags overlaid.
- **Type:** Tiny monospace text typed live into the prompt bar, short small sans HUD labels. Nothing large.
- **Motion:** Each typed command visibly transforms the scene: a mask cuts an opening, wireframes fill with color, keyframe paths draw over a moving figure, speed ramp into blur. Neon glow outlines, camera pushes, final pull back to a retro CRT.
- **Pacing and sound:** A beat every 3 to 4 seconds, escalating. Cinematic synth pulse score with whooshes and clicks, no narration.

## Building it

The original is built on clips: filmed, AI-generated or 3D-rendered. Code makes the graphics layer (type, cards, frames, captions, transitions) around the clips, placed with `<video data-start>` (runtime.md → Footage). Ask the user for their clips, or make them with an AI video or talking-avatar tool (audio.md → Cliptalk). Without clips, use the closest code-only style in the index instead and say so.

## Prompt (for Claude Motion or any chat without this skill)

```text
Make a 46-second 16:9 motion graphics video about [your website, product or topic]. Use my subject for all content, text and scenes. Match only the style below, not the subject of the reference.

Look: Cinematic AI-rendered scenes that change genre each shot: dim concrete, sunlit futuristic, blueprint wireframe, sunset comic city, neon grid night. Floating glowing prompt bar at the bottom, HUD panels and keyframe tags overlaid.
Type: Tiny monospace text typed live into the prompt bar, short small sans HUD labels. Nothing large.
Motion: Each typed command visibly transforms the scene: a mask cuts an opening, wireframes fill with color, keyframe paths draw over a moving figure, speed ramp into blur. Neon glow outlines, camera pushes, final pull back to a retro CRT.
Pacing and sound: A beat every 3 to 4 seconds, escalating. Cinematic synth pulse score with whooshes and clicks, no narration.
```
