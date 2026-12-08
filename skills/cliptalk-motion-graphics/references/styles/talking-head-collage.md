# Talking head with photo collage (9:16)

`talking-head-collage` · Footage-led · 9:16 · original 73 s · 214 likes · made with Tesseract

**Best for:** creator explainer.

- Watch the original and copy its prompt: https://www.cliptalk.pro/claude-motion-graphics/a-creator-explainer-with-kinetic-captions
- Reference sheet (stills from the original, view it when you can): https://cdn.cliptalk.pro/cliptalk-assets-public/videos/claude-motion-graphics/contact-sheets/vibemarketer-2102827275443982344-sheet-1-1200.webp
- Creator: J.B. (@VibeMarketer_), https://x.com/VibeMarketer_/status/2102827275443982344

## The look

- **Look:** Talking-head vertical video in a real room with a tall two-up photo collage panel at the top that changes each point, tiny serif label above it. Warm natural grade, muted sage backdrop.
- **Type:** Elegant high-contrast serif captions in white, word by word, centered mid-frame. Key words switch to italic or bold, one larger mixed roman and italic title card.
- **Motion:** Panels swap with quick hard cuts and slide-in reveals while the speaker stays fixed. Caption words pop with tiny scale and fade, occasional zoom punch on the speaker.
- **Pacing and sound:** A new panel every 2 to 3 seconds, steady educational rhythm. Narrated on camera with captions, soft low-key music.

## Building it

The original is built on clips: filmed, AI-generated or 3D-rendered. Code makes the graphics layer (type, cards, frames, captions, transitions) around the clips, placed with `<video data-start>` (runtime.md → Footage). Ask the user for their clips, or make them with an AI video or talking-avatar tool (audio.md → Cliptalk). Without clips, use the closest code-only style in the index instead and say so.

## Prompt (for Claude Motion or any chat without this skill)

```text
Make a 73-second 9:16 motion graphics video about [your website, product or topic]. Use my subject for all content, text and scenes. Match only the style below, not the subject of the reference.

Look: Talking-head vertical video in a real room with a tall two-up photo collage panel at the top that changes each point, tiny serif label above it. Warm natural grade, muted sage backdrop.
Type: Elegant high-contrast serif captions in white, word by word, centered mid-frame. Key words switch to italic or bold, one larger mixed roman and italic title card.
Motion: Panels swap with quick hard cuts and slide-in reveals while the speaker stays fixed. Caption words pop with tiny scale and fade, occasional zoom punch on the speaker.
Pacing and sound: A new panel every 2 to 3 seconds, steady educational rhythm. Narrated on camera with captions, soft low-key music.
```
