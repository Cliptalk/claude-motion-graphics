# The HTML contract and animation patterns

Start every video from `assets/template.html`. Edit the `<style>` block, the `#stage` markup and the last `<script>`. Keep the `motion-runtime` block as it is: the player, the Sheet, the Check and `render.mjs` all depend on it.

## The contract

```js
Motion.setup({ width: 1920, height: 1080, fps: 30, duration: 15 }); // 9:16 → 1080×1920, 1:1 → 1080×1080
const tl = Motion.timeline();          // the ONE paused GSAP timeline (default ease expo.out, 0.6 s)
tl.addLabel("hook", 0);                 // labels are the beats: Sheet stills, Check, scrubber ticks
Motion.onFrame((t) => { /* runs after every seek: counters, canvas, typed text */ });
```

Why it's built this way: the preview, the Sheet, the Check and the MP4 all call `Motion.seek(t)`, and nothing else moves the picture. So whatever the scrubber shows is exactly what renders. That only holds if every visual is a pure function of time:

- **Every tween goes on `tl`.** A loose `gsap.to()` runs on the wall clock. It looks fine in preview and renders frozen or wrong. Check flags it as `stray-tweens`.
- **No CSS `animation`, `transition` or `@keyframes`, and no `setTimeout`, `setInterval` or `requestAnimationFrame` loops.** None of them follow `seek`.
- **No `Math.random()` or `Date`.** Use `const rand = Motion.random(7)`, which gives the same numbers every load.
- **No timeline callbacks** (`onUpdate`, `onComplete`, `call()`). Seeking skips them. Put that logic in `Motion.onFrame`.
- **Size in stage pixels.** The stage is always exactly `width × height` px, and the player scales it to fit the window. Use absolute positioning or flex/grid inside scenes. Don't use `vw`/`vh`.
- **Fonts:** one Google Fonts `<link>` with `display=block`. The runtime waits for fonts before the first frame. Always give a fallback stack.
- **Assets:** images by URL or data URI. In chat artifacts, external images may be blocked, so prefer inline SVG for logos and shapes. Use `data-start` on `<video>` (see Footage).

## Scenes and cuts

Give each scene a full-stage `<div class="scene">`. Show one at a time with `autoAlpha` sets, so cuts are hard and exact:

```js
gsap.set(".scene", { autoAlpha: 0 });   // before building the timeline: all hidden
tl.addLabel("b1", 0).set("#s1", { autoAlpha: 1 }, "b1")
  .addLabel("b2", 1.4).set("#s1", { autoAlpha: 0 }, "b2").set("#s2", { autoAlpha: 1 }, "b2");
```

A **wipe** happens *inside* a beat, not across two scenes faded together:

```js
// color-block wipe: a full-stage panel sweeps across, the next scene is revealed under it
tl.fromTo("#wipe", { xPercent: -100 }, { xPercent: 0, duration: 0.35, ease: "power3.in" }, "b3-=0.35")
  .set("#s2", { autoAlpha: 0 }, "b3").set("#s3", { autoAlpha: 1 }, "b3")
  .to("#wipe", { xPercent: 100, duration: 0.4, ease: "power3.out" }, "b3");
```

A **match cut**: the element that ends one scene, such as a dot, a card or a word, is at the same place and size where the next scene begins. Use the same element or a twin.

## Kinetic type

```js
const words = Motion.split("#s1 .title", "words");        // or "chars"
tl.from(words, { yPercent: 110, opacity: 0, duration: 0.55, stagger: 0.07 }, "b1");
// line-mask reveal: wrap the line in a box with overflow:hidden, then slide the text up into it
tl.from("#s2 .line > span", { yPercent: 100, duration: 0.6, stagger: 0.08 }, "b2");
// slam: a word lands big and settles
tl.fromTo("#s3 .slam", { scale: 1.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2)" }, "b3");
// one word changes in place: the old word is gone before the new one reads
tl.to("#w-old", { yPercent: -100, opacity: 0, duration: 0.25, ease: "power3.in" }, "b4")
  .from("#w-new", { yPercent: 100, opacity: 0, duration: 0.45 }, "b4+=0.2");
```

## Typed text

```js
const full = "Make it move.", typed = document.querySelector("#typed");
const start = 2.0, cps = 18; // characters per second
Motion.onFrame((t) => { typed.textContent = full.slice(0, Math.max(0, Math.floor((t - start) * cps))); });
```

## Counters and stats

```js
const n = { v: 0 }, el = document.querySelector("#stat");
tl.to(n, { v: 12840, duration: 1.2, ease: "power2.out" }, "b5");
Motion.onFrame(() => { el.textContent = Math.round(n.v).toLocaleString("en-US"); });
// style: font-variant-numeric: tabular-nums, so the digits don't jitter
```

## Charts and lines

```js
// bars grow from the baseline
tl.from("#chart .bar", { scaleY: 0, transformOrigin: "50% 100%", duration: 0.6, stagger: 0.06, ease: "power3.out" }, "b6");
// an SVG path draws itself
const p = document.querySelector("#line path"), L = p.getTotalLength();
gsap.set(p, { strokeDasharray: L, strokeDashoffset: L });
tl.to(p, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, "b7");
```

## Masks and reveals

```js
tl.fromTo("#shot", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.7, ease: "expo.inOut" }, "b8");
tl.fromTo("#circle", { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", duration: 0.8 }, "b9");
```

## UI cards, cursor and clicks

```js
tl.from("#s4 .card", { y: 80, opacity: 0, rotationX: -18, transformPerspective: 1200, duration: 0.7, stagger: 0.1 }, "b4")
  .to("#cursor", { x: 820, y: 540, duration: 0.6, ease: "power2.inOut" }, "b4+=0.5")
  .to("#cursor", { scale: 0.85, duration: 0.08, yoyo: true, repeat: 1 }, ">")   // the click
  .to("#s4 .btn", { scale: 0.96, duration: 0.08, yoyo: true, repeat: 1 }, "<");
```

Build UI in HTML and CSS, never as a screenshot of a UI you invented. Use real copy from the user's product. If the user gives a screenshot, frame it in a device or window and move the frame. Don't redraw it.

## Camera moves

```js
// wrap a scene's content in .cam; push in slowly across the beat (linear, 3-8%)
tl.fromTo("#s2 .cam", { scale: 1 }, { scale: 1.06, duration: 2.4, ease: "none" }, "b2");
// whip pan between scenes: blur and travel, cut at the middle
tl.to("#s2 .cam", { xPercent: -30, filter: "blur(18px)", duration: 0.18, ease: "power2.in" }, "b3-=0.18");
```

## Particles, dots and generative fields (canvas, pure function of t)

```js
const cv = document.querySelector("#field"), cx = cv.getContext("2d");
const rand = Motion.random(42), dots = Array.from({ length: 160 }, () => ({ x: rand(), y: rand(), r: 2 + rand() * 4, s: 0.2 + rand() }));
Motion.onFrame((t) => {
  cx.clearRect(0, 0, cv.width, cv.height);
  for (const d of dots) {
    const x = ((d.x + t * 0.02 * d.s) % 1) * cv.width, y = d.y * cv.height + Math.sin(t * 2 + d.x * 9) * 12;
    cx.beginPath(); cx.arc(x, y, d.r, 0, Math.PI * 2); cx.fillStyle = "rgba(244,241,234,.6)"; cx.fill();
  }
});
// <canvas id="field" width="1920" height="1080" style="position:absolute;inset:0"></canvas>
```

## Grain and texture

Film grain and paper texture keep flat color from looking digital. They also hide gradient banding in H.264.

```html
<svg width="0" height="0" style="position:absolute"><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .09 0"/></filter></svg>
<div id="grain" style="position:absolute;inset:-50%;filter:url(#grain);pointer-events:none"></div>
```

```js
Motion.onFrame((t) => { const f = Math.floor(t * 12); document.querySelector("#grain").style.transform = `translate(${(f * 37) % 50}px, ${(f * 53) % 50}px)`; }); // boils 12×/s
```

## Footage

```html
<video id="clip" src="clip.mp4" data-start="3.0" muted playsinline preload="auto" style="position:absolute;..."></video>
```

`data-start` is the stage time the clip's first frame shows at. The runtime seeks it along with the timeline, and the renderer waits for each video frame. Show and hide it with `autoAlpha` on the timeline like any element. Always mute it: audio is muxed at render (see `audio.md`).

## Formats

| Format | `setup` | Notes |
| --- | --- | --- |
| 16:9 | 1920×1080 | Default. Big type left, visual right works. |
| 9:16 | 1080×1920 | Keep the bottom 20% and top 12% free of key text: that's where the feed UI sits. Stack vertically. |
| 1:1 | 1080×1080 | Center-weighted compositions. |
| 4:5 | 1080×1350 | Feed ads. |

## Debug in chat

`?t=3.2` opens the player paused at 3.2 s. `?paused` opens it paused at 0. Arrow keys step one frame (Shift+arrow: one second), space plays and pauses, and Esc closes overlays.
