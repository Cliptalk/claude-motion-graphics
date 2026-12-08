# Checking the work

Two checks, in this order: the **measured check** catches what breaks, and the **look** catches what's dull. Never say it's done before both have run on the latest version.

## 1. The measured check

The same check runs in both places:
- **Shell:** `node scripts/render.mjs video.html --check` prints JSON and exits 1 on any P0.
- **Chat:** the user presses **Check** in the artifact, then **Copy report for Claude**, and pastes the report back.

It seeks every 0.1 s through the whole video and measures:

| Rule | Severity | Means | Usual fix |
| --- | --- | --- | --- |
| `stray-tweens` | P0 | A tween isn't on `Motion.timeline()` | Move it onto `tl` |
| `css-animation` | P0 | A CSS animation or transition is running | Drive it from `tl` or `onFrame` |
| `no-timeline` | P0 | `Motion.timeline()` was never called | Build on it |
| `cut-off` | P0 | The timeline runs past `duration` | Raise `duration` or tighten beats |
| `clipped` | P0 | Text runs off the frame | Smaller type, fewer words, move it in |
| `text-cropped` | P1 | A mask, `clip-path` or `overflow: hidden` box keeps hiding part of the text after it has settled | Widen the box, or let the reveal finish |
| `too-fast-to-read` | P1 | Text left before 0.5 s + 0.3 s/word | Hold longer, or cut words |
| `text-overlap` | P1 | Two text blocks overlap ≥ 0.3 s | Exit the old one before the new one enters, or move one |
| `outside-safe-area` | P1 | Settled text in the outer 5% | Move it in. Mark deliberate edge labels `data-qa-edge`. |
| `text-too-small` | P1 | Renders under 2.6% of the short side (28 px at 1080) for 0.3 s+ | Bigger, or mark it (see below) |
| `small-copy` | P2 | A line of 3+ words under 40 px | Lines that carry copy read best at 44 px+ |
| `slow-open` | P1 | No words on screen by 0.3 s | Bring the first beat forward, unless the open is a deliberate picture |
| `dead-ending` | P1 | Nothing moves for the last ~1.5 s+ before the end | End on the last beat plus a ~1 s hold |
| `dead-stretch` | P2 | Nothing changes for over 2.5 s mid-video | Add one living element, or cut the hold |
| `slow-beat`, `no-beats` | P2 | A beat lasts over 4 s, or no labels | Label beats, split long ones |

Fix every P0 and P1. P2 is a judgment call: say what you left and why.

The check reads text the way a viewer does: split word and letter spans count as one line, symbols like `·`, `→` and `$` aren't words, and text hidden by a mask counts as hidden. Mark deliberate choices on the element or an ancestor. The marks are for real choices, not for silencing the check:

| Mark | Means | Skips |
| --- | --- | --- |
| `data-qa-ignore` | Decoration nobody has to read: HUD labels, timecodes, background type, texture | Every text check |
| `data-qa-small` | A small label that is still meant to be read | `text-too-small`, `small-copy` |
| `data-qa-flash` | A deliberate flash of a word already said | `too-fast-to-read` |
| `data-qa-edge` | Text placed at the edge on purpose | `outside-safe-area` |

## 2. The look (the contact sheet)

- **Shell:** `node scripts/render.mjs video.html --sheet` writes `video.sheet.png`, one still near the end of each beat (once it has landed), and the last beat 0.2 s before the end. View that image.
- **Chat:** you can't see the artifact. Walk the timeline in your head beat by beat with the questions below, and ask the user to open **Sheet** if something is uncertain.

For each still, answer as a stranger would:

1. **Describe it in one sentence.** If you can't, there's no focal point. Remove things until there is one.
2. **Would it work as a poster?** Look for balance, empty space and one clear subject.
3. **Is it the style?** Compare it with the style file or the reference sheet: palette, type, density. Has it drifted toward the generic defaults in `craft.md`?
4. **Is anything placeholder-looking?** Gray bars, lorem ipsum, fake logos and blank cards all need to go.
5. **Phone test:** look at the sheet scaled down to about 360 px wide. Can you still read every word? If not, it's too small.

Then look *across* the stills:

- **Variety:** are three stills in a row the same composition? Change the layout, scale or ground.
- **Rhythm:** do the beat times in the labels match the rhythm the format wants?
- **Continuity:** do the palette and type hold across scenes? Do changes happen only on purpose (an act break, the accent slide)?

Write the problems down, fix them in priority order, then re-run both checks. Don't score the video out of 10, because a score finds nothing to fix. List concrete changes instead.

## 3. Watch it once at speed

- **Shell:** `node scripts/render.mjs video.html --draft` makes a fast half-size MP4. Check the duration with `ffprobe`. If you can view video frames, spot-check `--still 0.3,7.5,14` around tricky moments.
- **Chat:** ask the user to watch the artifact once and say where it felt slow or rushed.

Timing problems only show at speed: a beat that's right in a still can still rush past. When the user says "too fast", lengthen holds, not entrances.
