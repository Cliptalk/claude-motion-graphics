# Phone before and after

`phone-before-after` · Footage-led · 16:9 · original 15 s · 177 likes · made with Tesseract

**Best for:** mobile editing or captions app.

- Watch the original and copy its prompt: https://www.cliptalk.pro/claude-motion-graphics/a-captions-app-promo-cut
- Reference sheet (stills from the original, view it when you can): https://cdn.cliptalk.pro/cliptalk-assets-public/videos/claude-motion-graphics/contact-sheets/itsolelehmann-2102653764255551761-sheet-1-1200.webp
- Creator: Ole Lehmann (@itsolelehmann), https://x.com/itsolelehmann/status/2102653764255551761

## The look

- **Look:** Light pastel gradient of peach, white and sky blue with a small logo top left. Real handheld phone footage, tilted before and after phone cards, a live editing screen, warm outdoor bokeh. White pill labels with icons.
- **Type:** Rounded clean sans in white pill callouts, elegant italic serif subtitles inside footage, a large logo lockup at the end.
- **Motion:** Before and after cards tilt in with a scanning outline, a cursor clicks, footage blurs into a hand holding a phone, pills stack in one by one, quick zoom-outs, a mosaic of vertical clips, logo morphing in from a blob.
- **Pacing and sound:** A beat every 1 to 1.5 seconds, bright and polished. Upbeat pop-electronic music with tap and swoosh SFX, no narration.

## Building it

The original is built on clips: filmed, AI-generated or 3D-rendered. Code makes the graphics layer (type, cards, frames, captions, transitions) around the clips, placed with `<video data-start>` (runtime.md → Footage). Ask the user for their clips, or make them with an AI video or talking-avatar tool (audio.md → Cliptalk). Without clips, use the closest code-only style in the index instead and say so.

## Prompt (for Claude Motion or any chat without this skill)

```text
Make a 15-second 16:9 motion graphics video about [your website, product or topic]. Use my subject for all content, text and scenes. Match only the style below, not the subject of the reference.

Look: Light pastel gradient of peach, white and sky blue with a small logo top left. Real handheld phone footage, tilted before and after phone cards, a live editing screen, warm outdoor bokeh. White pill labels with icons.
Type: Rounded clean sans in white pill callouts, elegant italic serif subtitles inside footage, a large logo lockup at the end.
Motion: Before and after cards tilt in with a scanning outline, a cursor clicks, footage blurs into a hand holding a phone, pills stack in one by one, quick zoom-outs, a mosaic of vertical clips, logo morphing in from a blob.
Pacing and sound: A beat every 1 to 1.5 seconds, bright and polished. Upbeat pop-electronic music with tap and swoosh SFX, no narration.
```
