# Speed-ramp frame (1:1)

`speed-ramp-frame` · Footage-led · 1:1 · original 11 s · 101 likes · made with Tesseract

**Best for:** AI video tool demo.

- Watch the original and copy its prompt: https://www.cliptalk.pro/claude-motion-graphics/speed-ramps-and-masks-done-by-an-agent
- Reference sheet (stills from the original, view it when you can): https://cdn.cliptalk.pro/cliptalk-assets-public/videos/claude-motion-graphics/contact-sheets/abxxai-2102826435484475711-sheet-1-1200.webp
- Creator: Abdul Shakoor (@abxxai), https://x.com/abxxai/status/2102826435484475711

## The look

- **Look:** Dark charcoal background, one photo-real clip inside a rounded-corner frame, a white rounded chat prompt bar below with a blue send button, fine film grain that increases.
- **Type:** Small sans prompt text typed letter by letter, no other type.
- **Motion:** The clip starts full-bleed then shrinks into the frame with heavy motion blur, prompt text types and is replaced, footage ramps from fast to ultra slow motion, grain and turbulent displacement build.
- **Pacing and sound:** One escalating beat, ambient whoosh sounds and a low bass hit, no music, no voiceover.

## Building it

The original is built on clips: filmed, AI-generated or 3D-rendered. Code makes the graphics layer (type, cards, frames, captions, transitions) around the clips, placed with `<video data-start>` (runtime.md → Footage). Ask the user for their clips, or make them with an AI video or talking-avatar tool (audio.md → Cliptalk). Without clips, use the closest code-only style in the index instead and say so.

## Prompt (for Claude Motion or any chat without this skill)

```text
Make a 11-second 1:1 motion graphics video about [your website, product or topic]. Use my subject for all content, text and scenes. Match only the style below, not the subject of the reference.

Look: Dark charcoal background, one photo-real clip inside a rounded-corner frame, a white rounded chat prompt bar below with a blue send button, fine film grain that increases.
Type: Small sans prompt text typed letter by letter, no other type.
Motion: The clip starts full-bleed then shrinks into the frame with heavy motion blur, prompt text types and is replaced, footage ramps from fast to ultra slow motion, grain and turbulent displacement build.
Pacing and sound: One escalating beat, ambient whoosh sounds and a low bass hit, no music, no voiceover.
```
