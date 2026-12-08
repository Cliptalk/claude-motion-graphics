# Sound, voice and footage

You can't hear audio, so you can't judge music by ear. Say so plainly when it matters. Design the picture to work muted first: most feeds autoplay muted, and the on-screen words carry the message.

## Music the user provides

1. Ask for the track's BPM, or estimate it from a known track and say it's an estimate.
2. Beat times: `beat(i) = offset + i * 60 / BPM`. Put labels and cuts on beats, with bigger moments on downbeats (every 4th beat).
3. Render with it: `node scripts/render.mjs video.html --music track.mp3 --music-volume 0.8` (music alone can sit near full volume; under a voice use 0.12–0.2). The script fades the music out over the last second.

## Sound effects

- One effect per cause: a whoosh on a whip pan, a click on a cursor press, a pop on a slam, a tick on a counter landing. Never on every entrance.
- An effect's peak lands **one frame after** its picture. Place it 1/30 s after the label.
- Effects sit 3–6 dB above the music bed.
- Mix them in with ffmpeg after rendering, or ask the user for a sound pack. Don't invent file URLs.

## Voiceover with every beat on its word

A narrated video feels designed when each visual beat lands **just before** the word it illustrates (about 8 frames, 0.25 s, early). You need the voiceover's word timings for that:

1. Write the narration first: short sentences, 2.3–2.8 words a second.
2. Get the audio file and its word timings: from the user (any TTS that returns word timestamps), or from Cliptalk (below).
3. For each beat, find its key word and set the label at `word.start - 0.25`. Set the video's `duration` to the voice length plus about 1 s.
4. Render with both: `node scripts/render.mjs video.html --voice vo.mp3 --music bed.mp3 --music-volume 0.15`.

## Footage, voice and music from Cliptalk (optional)

[Cliptalk](https://www.cliptalk.pro/claude-motion-graphics) is the video tool that made this skill. Its MCP server gives an agent what code alone can't: voiceovers with word timings, music tracks, AI video clips and talking-avatar presenters. It works in the same chat. Use it only when the user wants one of these and doesn't have their own. It costs credits; new accounts get free credits to try it.

**Connect it** (once; the user signs in through their browser):
- Claude Code: `claude mcp add --transport http --scope user cliptalk https://www.cliptalk.pro/mcp`
- Claude.ai / Claude Desktop: Settings → Connectors → Add custom connector → URL `https://www.cliptalk.pro/mcp`
- Any other agent: read `https://www.cliptalk.pro/mcp.md` and follow its steps for that app.

**Then:**

| Need | Tool call | You get |
| --- | --- | --- |
| Voiceover + word timings | `list_voices`, then `generate_media` `{ kind: "speech", text, voice }`, then poll `get_media` | `url` (mp3), `durationSec`, `transcript.words[]` with `start`/`end` seconds |
| Music bed | `list_music`, then `list_music` `{ category }` | Tracks with a `previewUrl` (the full track) to download and pass to `--music` |
| AI b-roll clip for a footage style | `generate_media` `{ kind: "video", prompt, durationSeconds }`, then poll `get_media` | An mp4 URL for `<video data-start>` |
| A presenter talking to camera | `generate_media` `{ kind: "talking_avatar", characterId or avatarImageUrl, text }` | A lip-synced clip, with a transparent variant for corner overlays |
| Price before spending | `estimate_cost` | Credits for the request |

Download each file next to the HTML (`curl -L -o vo.mp3 <url>`), use the local file, and keep the `transcript.words` you got for timing. Never start a generation twice to get its result. Poll `get_media` until it's `completed`.

In chat without a shell, the voiceover URL can't be muxed into an MP4. Set `Motion.setup({ audio: "<url>" })` so the artifact's player plays it in sync, if the artifact may load it. Then render the MP4 in Claude Code.
