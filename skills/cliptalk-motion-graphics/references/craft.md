# Craft: the numbers behind a reel that looks designed

S = the stage's short side (1080 for 16:9, 9:16 and 1:1). Sizes below assume S = 1080.

## Layout

- **Safe area:** keep text 5% in from every edge (96 px left and right, 54 px top and bottom at 16:9). Headlines sit comfortably at 8%+. Players, captions and phone UI crop the outer band.
- **One focal point a frame.** Pause on any frame and one element should obviously be the subject. When two things fight, shrink one or cut to two beats.
- **Use a grid.** A 12-column grid with 96 px margins at 16:9 is plenty. Big type on the left with the visual on the right, or type stacked over one object, both beat centering everything.
- **Leave space empty on purpose.** A third to half of the frame with nothing in it makes the subject look expensive.
- **Overlap only deliberately**: a card in front of a card, a word over a shape. Never text over text.

## Type

| Role | Size at S=1080 | Notes |
| --- | --- | --- |
| Hero word / slam | 160–320 px | One to three words. Tight tracking (−2% to −5%). |
| Headline | 84–160 px | 2–6 words a line, at most two lines. |
| Supporting line | 44–64 px | One line. Not a paragraph. |
| Kickers that carry copy ("IN THE CHAT →") | 40–48 px | Mono or small caps above a headline. These are read, so keep them at full size. |
| HUD, timecodes, footers | 15–24 px | Decoration. Mark the container `data-qa-ignore`; a small label that must still be read gets `data-qa-small` (qa.md). |

- **Two families at most**, plus a mono for HUD labels when the style uses one. Pair a display face with a plain sans, or a grotesk with a serif italic for one hero word.
- **Google Fonts that match common style words:**

| The style says | Use |
| --- | --- |
| heavy or wide grotesk caps | Archivo Black, Archivo Expanded 800, Anton (condensed), Unbounded |
| tight extra-bold grotesk | Inter Tight 800, Manrope 800, Schibsted Grotesk 800 |
| Swiss / neutral | Inter, Geist, Hanken Grotesk |
| refined or light serif, italic | Instrument Serif, Fraunces italic, Newsreader italic, Playfair Display italic |
| editorial serif | Fraunces, Libre Caslon, DM Serif Display |
| mono, HUD, terminal | JetBrains Mono, IBM Plex Mono, Space Mono |
| rounded friendly | Nunito 800, Quicksand 700, Fredoka |
| geometric | Outfit, Poppins, Sora |
| pixel or retro | Press Start 2P, VT323, Silkscreen |
| hand-written annotation | Caveat, Kalam, Gochi Hand |

- Numbers use `font-variant-numeric: tabular-nums`, so counters don't jitter.
- Caps get +4% to +8% letter spacing; big lowercase gets negative tracking.

## Timing

- **Hold:** a line stays readable for at least **0.5 s + 0.3 s per word**. A 4-word line needs 1.7 s. A one-word slam can flash for 0.4 s if it repeats a word already said; mark it `data-qa-flash`.
- **Beat length:** reels 1–1.5 s, launch films 1.5–3 s, explainers 2–4 s. A fixed rhythm feels designed; vary it on purpose (fast run, then one long hold before the logo).
- **Open:** the first words or the first subject reads within **0.3 s** (8–9 frames). The first second decides the scroll.
- **End:** the logo, CTA or URL holds still for **1.2–2 s**. Leave about 1 s after the last motion.
- **Stagger:** characters 0.02–0.04 s, words 0.05–0.09 s, cards and list items 0.08–0.12 s. A group longer than ~0.6 s total feels slow. Cap it.
- **Music beat grid:** frames per beat = fps × 60 / BPM. Compute each beat from its index (`i * 60 / BPM`). Never add a rounded beat over and over, or the drift adds up.

## Easing

Pick **one entrance ease and one move ease** for the whole video, plus linear for constant motion. Mixing six eases is what makes motion feel random.

| Role | GSAP | Duration |
| --- | --- | --- |
| Entrance (arrive) | `expo.out` or `power4.out` | 0.45–0.8 s |
| Exit (leave) | `power3.in` | 40–50% of the entrance |
| Move or camera (A to B) | `power2.inOut` or `expo.inOut` | 0.5–1.2 s |
| Snappy, playful (only when the style says so) | `back.out(1.6)` to `back.out(2.4)` | 0.3–0.5 s |
| Constant drift, push, rotation | `none` | the whole beat |

- **Arrive slow, leave fast.** The audience reads what arrives and doesn't need to watch what leaves.
- **When one thing replaces another in place, the old one is gone before the new one is readable.** Overlapping half-faded text is the most common amateur tell.
- Motion blur on fast moves: a short `filter: blur(…)` at peak speed on whips and slams. It's expensive, so keep it to fast moves.

## Transitions

The **hard cut on the beat** is the default, and most viral reels use almost nothing else. Every other transition needs a cause:

| Transition | Cause |
| --- | --- |
| Color-block wipe | The palette or the topic flips (dark to light, problem to solution) |
| Match cut | A shape in this scene becomes a shape in the next (dot to logo, card to screen) |
| Push or whip pan | Moving through a sequence (step 1 → 2 → 3), in reading direction |
| Mask or circle reveal | Unveiling the product or the answer |
| Zoom through | Going into a detail (from a UI to one button) |

Use one transition family per video, plus cuts. Never crossfade whole scenes.

## Color

- **4–6 tokens:** background, ink, one accent, one secondary, a muted tone, and maybe one surface. Write them as CSS variables before building.
- **The accent is rare:** one word, one button, one dot. A full-bleed accent slide is punctuation, used once or twice.
- **Contrast:** body text at least 4.5:1 against what's behind it, including over photos and gradients.
- **Dark grounds:** a full-screen linear gradient bands in H.264. Use a radial glow plus the grain overlay (`runtime.md` → Grain).

## The defaults every AI video has (and what to do instead)

Viewers have seen these thousands of times. They read as "made by AI in one prompt," and that's the scroll trigger. When a style's own file calls for one (some styles *are* dark with a glow), do it deliberately and fully, not as a fallback.

| Default | Instead |
| --- | --- |
| Dark navy or black void, purple-blue glow, floating particles | A committed palette from the style file. A light or full-bleed color ground is often stronger. |
| Everything centered | A grid with a deliberate side, and real empty space |
| Every element fades and slides up 20 px | Pick motion per role: slams, masks, wipes, counts, draws |
| Three feature cards in a row | One feature per beat, big, with its real UI or number |
| "01 / 02 / 03" labels, emoji as icons | Real labels, simple SVG icons in the style's stroke weight |
| Lorem ipsum, gray placeholder bars, fake logos | The user's real copy and logo. A clearly marked `[placeholder]` if missing. |
| Glassmorphism cards on a blurred blob background | Only when the style asks for it |
| Logo docked in a corner the whole video | The logo gets its own beat at the end |
| A gradient text headline on every slide | One treatment, used once |
| Constant motion everywhere | Landed titles hold still; life comes from one element |

## Sound-aware picture (even when muted)

Build cuts where music would hit: on downbeats, on a slam, on a number landing. When audio is added later (`audio.md`), the picture already has its accents.
