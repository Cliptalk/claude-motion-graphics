# Step-by-step walkthrough

`product-walkthrough` · Footage-led · 16:9 · original 165 s · 1.4k likes · made with Pexo

**Best for:** long product tutorial.

- Watch the original and copy its prompt: https://www.cliptalk.pro/claude-motion-graphics/a-gamma-product-video-step-by-step
- Reference sheet (stills from the original, view it when you can): https://cdn.cliptalk.pro/cliptalk-assets-public/videos/claude-motion-graphics/contact-sheets/heykazitarek-2102524119510397209-sheet-1-1200.webp
- Creator: Kazi Tarek (@Heykazitarek), https://x.com/Heykazitarek/status/2102524119510397209

## The look

- **Look:** A screen recording walkthrough of an AI workspace. Clean white and grey UI panels, chat threads, browser tabs, a media timeline, with full-frame finished clips intercut and a small watermark bottom right.
- **Type:** Native UI sans text, plus a bold white sentence caption with shadow at the bottom of intercut clips.
- **Motion:** Cursor clicks and typing, smooth scrolling, checklist steps ticking off, a spinner then a generated video plays, a zoom into a timeline, an annotation circle.
- **Pacing and sound:** A new view every 3 to 5 seconds, calm. Narrated with captions over a light ambient track.

## Building it

The original is built on clips: filmed, AI-generated or 3D-rendered. Code makes the graphics layer (type, cards, frames, captions, transitions) around the clips, placed with `<video data-start>` (runtime.md → Footage). Ask the user for their clips, or make them with an AI video or talking-avatar tool (audio.md → Cliptalk). Without clips, use the closest code-only style in the index instead and say so.

## Prompt (for Claude Motion or any chat without this skill)

```text
Make a 165-second 16:9 motion graphics video about [your website, product or topic]. Use my subject for all content, text and scenes. Match only the style below, not the subject of the reference.
Look: A screen recording walkthrough of an AI workspace. Clean white and grey UI panels, chat threads, browser tabs, a media timeline, with full-frame finished clips intercut and a small watermark bottom right.
Type: Native UI sans text, plus a bold white sentence caption with shadow at the bottom of intercut clips.
Motion: Cursor clicks and typing, smooth scrolling, checklist steps ticking off, a spinner then a generated video plays, a zoom into a timeline, an annotation circle.
Pacing and sound: A new view every 3 to 5 seconds, calm. Narrated with captions over a light ambient track.
```
