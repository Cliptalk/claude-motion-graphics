# Tutorial with webcam bubble

`tutorial-webcam` · Footage-led · 16:9 · original 1380 s · 715 likes · made with Claude Opus 5.5

**Best for:** long screen tutorial.

- Watch the original and copy its prompt: https://www.cliptalk.pro/claude-motion-graphics/five-business-use-cases-full-tutorial
- Reference sheet (stills from the original, view it when you can): https://cdn.cliptalk.pro/cliptalk-assets-public/videos/claude-motion-graphics/contact-sheets/moritzkremb-2103115037334262241-sheet-1-1200.webp
- Creator: Moritz Kremb (@moritzkremb), https://x.com/moritzkremb/status/2103115037334262241

## The look

- **Look:** Screen-recorded tutorial, full-screen browser and app captures, split layouts, a small round webcam bubble in a corner, real interface colors, blue highlight boxes.
- **Type:** Interface text plus clean bold lower-third chapter titles.
- **Motion:** Slow zooms on the discussed area, cursor pointing, highlight boxes drawing on, cuts between split and full screen, live typed prompts, jump cuts.
- **Pacing and sound:** New screen every 10 to 30 seconds. Narrated with captions, light background music.

## Building it

The original is built on clips: filmed, AI-generated or 3D-rendered. Code makes the graphics layer (type, cards, frames, captions, transitions) around the clips, placed with `<video data-start>` (runtime.md → Footage). Ask the user for their clips, or make them with an AI video or talking-avatar tool (audio.md → Cliptalk). Without clips, use the closest code-only style in the index instead and say so.

## Prompt (for Claude Motion or any chat without this skill)

```text
Make a 23-minute 16:9 motion graphics video about [your website, product or topic]. Use my subject for all content, text and scenes. Match only the style below, not the subject of the reference.
Look: Screen-recorded tutorial, full-screen browser and app captures, split layouts, a small round webcam bubble in a corner, real interface colors, blue highlight boxes.
Type: Interface text plus clean bold lower-third chapter titles.
Motion: Slow zooms on the discussed area, cursor pointing, highlight boxes drawing on, cuts between split and full screen, live typed prompts, jump cuts.
Pacing and sound: New screen every 10 to 30 seconds. Narrated with captions, light background music.
```
