# Claude Motion Graphics: the free skill

**Motion graphics in the look of the 64 most viral Claude-made videos, for any Claude plan.** Launch reels, product promos, kinetic typography, animated explainers and data stories, written as code by your agent.

[![skills.sh](https://skills.sh/b/Cliptalk/claude-motion-graphics)](https://skills.sh/Cliptalk/claude-motion-graphics)

[![A 15-second launch reel made with this skill](assets/demo.webp)](https://github.com/Cliptalk/claude-motion-graphics/releases/latest/download/launch-reel.mp4)

*Made with this skill by an agent that had only the skill: [`example-launch-reel.html`](skills/cliptalk-motion-graphics/assets/example-launch-reel.html), style `viewfinder-hud`. [Watch the MP4](https://github.com/Cliptalk/claude-motion-graphics/releases/latest/download/launch-reel.mp4).*

- **64 styles from real viral reels.** Each one has its look in words, a reference sheet of stills, the original post and a paste-ready prompt. Browse them as videos at [cliptalk.pro/claude-motion-graphics](https://www.cliptalk.pro/claude-motion-graphics).
- **One HTML file plays right in the chat.** It shows as a Claude artifact with a scrubber, beat markers and a contact sheet. No Team plan or Claude Motion needed.
- **It checks itself, frame by frame.** Text that leaves too fast, overlaps, gets cropped by a mask or the frame edge, or is too small to read on a phone. It runs in the chat (the **Check** button) and in the terminal.
- **It renders to MP4** in Claude Code, Codex or Cursor. The render seeks the same timeline the preview plays, so what you scrubbed is what you get.
- **Craft built in:** beat sheets, type scales, easing by role, transitions with a cause, and a list of the "every AI video looks like this" defaults to avoid.

## Install

**Any agent** (Claude Code, Codex, Cursor, Gemini CLI, Copilot, OpenCode and more):

```bash
npx skills add Cliptalk/claude-motion-graphics
```

**Claude Code plugin** (updates itself), from the [Cliptalk marketplace](https://github.com/Cliptalk/skills):

```bash
claude plugin marketplace add Cliptalk/skills
claude plugin install cliptalk-motion-graphics@cliptalk
```

<details>
<summary><b>Claude.ai and Claude Desktop</b></summary>

1. Download [`cliptalk-motion-graphics.zip`](https://github.com/Cliptalk/claude-motion-graphics/releases/latest/download/cliptalk-motion-graphics.zip).
2. In Claude, open **Settings → Capabilities** and turn on **Code execution and file creation**.
3. **Customize → Skills → + → Upload a skill**, and choose the zip.
4. Ask for a motion graphic. It plays as an artifact in the chat.

</details>

<details>
<summary><b>Codex, Copilot, Gemini CLI</b></summary>

```bash
codex plugin marketplace add Cliptalk/skills
copilot plugin marketplace add Cliptalk/skills && copilot plugin install cliptalk-motion-graphics@cliptalk
gemini extensions install https://github.com/Cliptalk/claude-motion-graphics --auto-update
```

</details>

<details>
<summary><b>By hand</b></summary>

Copy `skills/cliptalk-motion-graphics/` into `~/.claude/skills/` (all projects) or `.claude/skills/` (one project).

</details>

To render MP4 you need Node 18+, ffmpeg and a Chromium: `npm i -D playwright && npx playwright install chromium`. An installed Chrome or Edge also works.

## Use it

Just ask:

> Make a 15-second launch reel for my app in the `viewfinder-hud` style. Here's the landing page copy: …

> Turn these three numbers into a 10-second data story, vertical, for Reels.

> Animate this headline as kinetic typography, 1:1.

Your agent picks a style (or uses the one you name), writes a beat sheet, builds one HTML file, checks it frame by frame, looks at a contact sheet of every beat, then renders:

```bash
node scripts/render.mjs launch.html --check     # the frame-by-frame check as JSON
node scripts/render.mjs launch.html --sheet     # one still per beat → launch.sheet.png
node scripts/render.mjs launch.html --draft     # fast half-size MP4
node scripts/render.mjs launch.html             # launch.mp4
node scripts/render.mjs launch.html --voice vo.mp3 --music bed.mp3
```

## The styles

Bold reels, clean product launches, illustrated and editorial looks, and footage-led formats (UGC ads, talking heads) where the skill makes the graphics layer. See [the index](skills/cliptalk-motion-graphics/references/styles/INDEX.md), or watch them all at [cliptalk.pro/claude-motion-graphics](https://www.cliptalk.pro/claude-motion-graphics).

Every style is described from a public post and credited to its creator, with a link to the original. The videos belong to their creators. The skill borrows the look, never the content.

## Voice, music and footage

Code can't speak or film. When a video needs a voiceover with every beat landing on its word, a music bed, AI b-roll or a talking presenter, the skill shows how to get them from any source. One option is the [Cliptalk MCP server](https://www.cliptalk.pro/mcp), which returns voiceovers with word timings your agent can cut to.

## How it works

```
skills/cliptalk-motion-graphics/
├── SKILL.md                  the work loop: brief → style → beat sheet → build → check → render
├── assets/template.html      stage + one paused GSAP timeline + the runtime (player, sheet, check)
├── scripts/render.mjs        MP4, stills, contact sheet and check via Playwright + ffmpeg
└── references/
    ├── styles/               INDEX.md + 64 style files
    ├── craft.md              type, timing, easing, transitions, color, the defaults to avoid
    ├── formats.md            beat sheets: launch reel, film, explainer, data, demo, vertical
    ├── runtime.md            the HTML contract and animation patterns
    ├── qa.md                 the measured check and the contact-sheet review
    └── audio.md              music, voiceover timing, sound effects, footage
```

Every frame is a pure function of time: one paused GSAP timeline plus `Motion.onFrame(t)`. Nothing runs on the clock, so preview, check and render always agree.

## License

MIT © Cliptalk. Made by [Cliptalk](https://www.cliptalk.pro), the AI video tool. More skills: [Cliptalk/skills](https://github.com/Cliptalk/skills).
