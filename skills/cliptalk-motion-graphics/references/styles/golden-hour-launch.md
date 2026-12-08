# Golden-hour product film

`golden-hour-launch` · Footage-led · 1:1 · original 29 s · 1.9k likes · made with Claude Opus 5.5

**Best for:** consumer app launch with lifestyle shots.

- Watch the original and copy its prompt: https://www.cliptalk.pro/claude-motion-graphics/develop-a-photo-print-app-launch
- Reference sheet (stills from the original, view it when you can): https://cdn.cliptalk.pro/cliptalk-assets-public/videos/claude-motion-graphics/contact-sheets/twoclipping-2103835273813496100-sheet-1-1200.webp
- Creator: zero (@twoclipping), https://x.com/twoclipping/status/2103835273813496100

## The look

- **Look:** A cinematic launch film. Pale-grey studio backgrounds alternate with rich golden-hour photographic scenes. Glassy orbs, device mockups, blue-lavender streak gradients, a visible cursor.
- **Type:** Tiny UI text and one massive black extended lowercase grotesk word with a full stop as the closing title.
- **Motion:** A pill morphs into a window, the image dollies through, a glass lens magnifies, the picture lands on a phone, camera pulls back to a device layout, match cuts to a real-world mockup.
- **Pacing and sound:** A scene every 2 to 3 seconds with smooth match cuts. Cinematic ambient score with whooshes and clicks. No narration.

## Building it

The original is built on clips: filmed, AI-generated or 3D-rendered. Code makes the graphics layer (type, cards, frames, captions, transitions) around the clips, placed with `<video data-start>` (runtime.md → Footage). Ask the user for their clips, or make them with an AI video or talking-avatar tool (audio.md → Cliptalk). Without clips, use the closest code-only style in the index instead and say so.

## Prompt (for Claude Motion or any chat without this skill)

```text
Make a 29-second 1:1 motion graphics video about [your website, product or topic]. Use my subject for all content, text and scenes. Match only the style below, not the subject of the reference.
Look: A cinematic launch film. Pale-grey studio backgrounds alternate with rich golden-hour photographic scenes. Glassy orbs, device mockups, blue-lavender streak gradients, a visible cursor.
Type: Tiny UI text and one massive black extended lowercase grotesk word with a full stop as the closing title.
Motion: A pill morphs into a window, the image dollies through, a glass lens magnifies, the picture lands on a phone, camera pulls back to a device layout, match cuts to a real-world mockup.
Pacing and sound: A scene every 2 to 3 seconds with smooth match cuts. Cinematic ambient score with whooshes and clicks. No narration.
```
