# Live-action brand kit

`live-action-brand-kit` · Footage-led · 16:9 · original 73 s · 1.8k likes · made with Higgsfield + Opus 5.5

**Best for:** brand film, design process.

- Watch the original and copy its prompt: https://www.cliptalk.pro/claude-motion-graphics/a-nature-reserve-brand-kit
- Reference sheet (stills from the original, view it when you can): https://cdn.cliptalk.pro/cliptalk-assets-public/videos/claude-motion-graphics/contact-sheets/higgsfield-ai-2103839805360820589-sheet-1-1200.webp
- Creator: Higgsfield AI 🧩 (@higgsfield_ai), https://x.com/higgsfield_ai/status/2103839805360820589

## The look

- **Look:** Cinematic live-action footage cut with screen recordings of a chat composer and a dark editor timeline, plus flat layouts in deep green with cream, mustard and coral. Pixel mascots and sticker badges float over footage.
- **Type:** Chat-bubble sans, a chunky poster slab title, tiny caption labels, a centered caption line at the end.
- **Motion:** UI prompts typed over footage, objects popping in, whip-pan motion blur, a layout assembling piece by piece, a fade to white.
- **Pacing and sound:** A beat every 2 to 3 seconds. Cinematic score with light electronic pulse, whooshes, typing sounds. No narration.

## Building it

The original is built on clips: filmed, AI-generated or 3D-rendered. Code makes the graphics layer (type, cards, frames, captions, transitions) around the clips, placed with `<video data-start>` (runtime.md → Footage). Ask the user for their clips, or make them with an AI video or talking-avatar tool (audio.md → Cliptalk). Without clips, use the closest code-only style in the index instead and say so.

## Prompt (for Claude Motion or any chat without this skill)

```text
Make a 73-second 16:9 motion graphics video about [your website, product or topic]. Use my subject for all content, text and scenes. Match only the style below, not the subject of the reference.
Look: Cinematic live-action footage cut with screen recordings of a chat composer and a dark editor timeline, plus flat layouts in deep green with cream, mustard and coral. Pixel mascots and sticker badges float over footage.
Type: Chat-bubble sans, a chunky poster slab title, tiny caption labels, a centered caption line at the end.
Motion: UI prompts typed over footage, objects popping in, whip-pan motion blur, a layout assembling piece by piece, a fade to white.
Pacing and sound: A beat every 2 to 3 seconds. Cinematic score with light electronic pulse, whooshes, typing sounds. No narration.
```
