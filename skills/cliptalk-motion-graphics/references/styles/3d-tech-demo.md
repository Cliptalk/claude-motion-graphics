# 3D tech demo

`3d-tech-demo` · Footage-led · 16:9 · original 28 s · 1.7k likes · made with Opus 5.5 + Blender

**Best for:** hardware or AI demo with a 3D hero.

- Watch the original and copy its prompt: https://www.cliptalk.pro/claude-motion-graphics/a-robot-head-music-visualizer
- Reference sheet (stills from the original, view it when you can): https://cdn.cliptalk.pro/cliptalk-assets-public/videos/claude-motion-graphics/contact-sheets/kaolti-2103887665305391343-sheet-1-1200.webp
- Creator: Zsolt Kacso (@kaolti), https://x.com/kaolti/status/2103887665305391343

## The look

- **Look:** A dark tech-demo screen recording. A glossy white and black 3D hero model rotates in the left pane with gold glow streaks, holographic callouts and a circular HUD ring, beside a tall panel of tiny sliders and toggles. Amber and black.
- **Type:** Tiny UI type only: mono labels, slider names, value readouts, an orange badge.
- **Motion:** The model constantly rotates and glitches with slice offsets, parts explode outward and reassemble, glow trails streak, sliders move live, the camera orbits.
- **Pacing and sound:** One continuous shot, no cuts. Dark cinematic electronic music with glitch hits. No narration.

## Building it

The original is built on clips: filmed, AI-generated or 3D-rendered. Code makes the graphics layer (type, cards, frames, captions, transitions) around the clips, placed with `<video data-start>` (runtime.md → Footage). Ask the user for their clips, or make them with an AI video or talking-avatar tool (audio.md → Cliptalk). Without clips, use the closest code-only style in the index instead and say so.

## Prompt (for Claude Motion or any chat without this skill)

```text
Make a 28-second 16:9 motion graphics video about [your website, product or topic]. Use my subject for all content, text and scenes. Match only the style below, not the subject of the reference.
Look: A dark tech-demo screen recording. A glossy white and black 3D hero model rotates in the left pane with gold glow streaks, holographic callouts and a circular HUD ring, beside a tall panel of tiny sliders and toggles. Amber and black.
Type: Tiny UI type only: mono labels, slider names, value readouts, an orange badge.
Motion: The model constantly rotates and glitches with slice offsets, parts explode outward and reassemble, glow trails streak, sliders move live, the camera orbits.
Pacing and sound: One continuous shot, no cuts. Dark cinematic electronic music with glitch hits. No narration.
```
