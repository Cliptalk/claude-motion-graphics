#!/usr/bin/env node
// Build skills/cliptalk-motion-graphics/references/styles/ from the Cliptalk gallery data
// (web/data/claude-motion-graphics.ts in the Cliptalk app) plus the style map below.
//   node tools/build-styles.mjs /path/to/claude-motion-graphics.ts
// Hand-written recipe sections live in tools/recipes/<id>.md and are appended to the style file.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, rmSync } from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const out = path.join(root, "skills/cliptalk-motion-graphics/references/styles");
const src = readFileSync(process.argv[2], "utf8");
const items = [...src.matchAll(/^\s*(\{"slug".*\}),?\s*$/gm)].map((m) => JSON.parse(m[1]));
const CDN = "https://cdn.cliptalk.pro/cliptalk-assets-public/videos/claude-motion-graphics";
const PAGE = "https://www.cliptalk.pro/claude-motion-graphics";

const GROUPS = {
  bold: ["Bold reels", "Dark, HUD and color-block showreels: fast cuts, big type, one hot accent."],
  light: ["Clean product launches", "Light SaaS and app launches: real UI cards, soft shadows, one accent color."],
  drawn: ["Illustrated and editorial", "Paper, print, hand-drawn, pixel and retro worlds: texture is the look."],
  footage: ["Footage-led", "Built on filmed, AI-generated or 3D-rendered clips. This skill makes the graphics layer; the clips come from the user or an AI video tool (see audio.md)."],
};
// gallery pageSlug → [id, name, group, best for]
const MAP = {
  "the-showreel-that-started-it": ["viewfinder-hud", "Viewfinder HUD showreel", "bold", "launch reel, personal or agency showreel"],
  "one-prompt-twelve-hours-an-illustrated-ai-timeline": ["risograph-timeline", "Risograph timeline", "drawn", "history or timeline explainer, long story"],
  "i-make-it-loud-a-chrome-3d-showreel": ["chrome-acid-lime", "Chrome and acid lime", "bold", "creative or dev tool launch, showreel"],
  "how-the-one-prompt-videos-are-really-made": ["app-screen-capture", "Clean app screen capture", "footage", "product walkthrough of a web app"],
  "every-frame-a-15-second-resume-reel": ["color-field-hud", "Color-field HUD", "bold", "personal reel, portfolio, resume"],
  "muda-an-inference-startup-launch-in-a-minute": ["pastel-data-grid", "Pastel data grid", "light", "AI or infra startup launch, metrics"],
  "french-theory-from-an-80m-view-thread-to-a-film": ["parchment-essay", "Parchment essay", "drawn", "long-form essay, history, ideas"],
  "develop-a-photo-print-app-launch": ["golden-hour-launch", "Golden-hour product film", "footage", "consumer app launch with lifestyle shots"],
  "a-nature-reserve-brand-kit": ["live-action-brand-kit", "Live-action brand kit", "footage", "brand film, design process"],
  "a-robot-head-music-visualizer": ["3d-tech-demo", "3D tech demo", "footage", "hardware or AI demo with a 3D hero"],
  "i-make-things-move-animation-principles": ["sketchbook-annotations", "Sketchbook annotations", "drawn", "teaching, how-it-works, principles"],
  "a-gamma-product-video-step-by-step": ["product-walkthrough", "Step-by-step walkthrough", "footage", "long product tutorial"],
  "climbx-an-x-growth-copilot-launch": ["ember-emblem-saas", "Orange emblem SaaS", "bold", "SaaS or growth tool launch"],
  "timing-a-dark-precise-reel": ["dark-precise", "Dark precise", "bold", "dev or design tool, a precise brand"],
  "meet-peggy-an-app-launch-made-in-20-minutes": ["pastel-mascot-app", "Pastel mascot app", "light", "consumer app launch, friendly brand"],
  "xfastest-learn-what-moves-views": ["beige-terracotta-cards", "Beige and terracotta cards", "light", "creator tools, education product"],
  "spam-a-synthwave-photo-app-promo": ["synthwave-rec", "Synthwave REC", "bold", "photo or creative app promo, retro brand"],
  "superx-a-one-shot-launch-reel": ["ember-dark-cards", "Ember dark cards", "bold", "social or AI tool launch reel"],
  "tessel-a-calendar-launch-written-in-code": ["swiss-playhead", "Swiss playhead", "light", "productivity or calendar app, minimal B2B"],
  "five-business-use-cases-full-tutorial": ["tutorial-webcam", "Tutorial with webcam bubble", "footage", "long screen tutorial"],
  "post-bridge-create-once-post-everywhere": ["blueprint-orbit", "Blueprint orbit", "bold", "integrations, social scheduling, a hub product"],
  "motion-design-in-bauhaus-shapes": ["bauhaus-shapes", "Bauhaus shapes", "drawn", "design studio or brand reel"],
  "distilbook-from-pdf-to-explainer": ["hand-drawn-explainer", "Hand-drawn explainer", "drawn", "ed-tech, document-to-X, explainers"],
  "a-hot-orange-motion-reel": ["hot-orange-premium", "Hot orange premium", "bold", "premium showreel, brand reel"],
  "a-cinematic-essay-in-motion-type": ["cinematic-horizon-type", "Cinematic horizon type", "bold", "video essay, keynote opener"],
  "codepilot-a-desktop-ai-agent-promo": ["scifi-stipple", "Sci-fi stipple", "bold", "AI agent or dev tool promo"],
  "an-ai-workspace-launch-from-one-prompt": ["airy-saas-blue", "Airy SaaS blue", "light", "B2B SaaS launch"],
  "superx-make-every-post-move": ["crimson-glow-rec", "Crimson glow REC", "bold", "dramatic launch reel"],
  "tixfox-a-pixel-art-fox-sells-39-cent-tickets": ["neo-brutalist-pastel", "Neo-brutalist pastel", "light", "playful consumer product, mascot brand"],
  "a-reel-in-fifteen-seconds": ["bauhaus-tiles", "Bauhaus tiles", "drawn", "design-led reel"],
  "habitkit-a-vertical-app-update": ["vertical-app-glow", "Vertical app glow (9:16)", "light", "mobile app update, feature drop"],
  "ai-superpowers-a-newsletter-explainer": ["powder-blue-newsletter", "Powder-blue newsletter", "light", "newsletter, list or tips explainer"],
  "el-gato-prime-kinetic-typography": ["cut-paper-kinetic", "Cut-paper kinetic type (1:1)", "drawn", "kinetic typography, poster, event"],
  "from-a-cave-to-a-cyber-city": ["genre-shift-ai-scenes", "Genre-shifting AI scenes", "footage", "story, worldbuilding, evolution"],
  "typingmind-a-low-poly-logo-reveal": ["low-poly-logo-reveal", "Low-poly logo reveal", "bold", "logo sting, brand reveal"],
  "puppydog-a-product-video-tool-launch": ["pastel-mesh-demo", "Pastel mesh product demo", "light", "SaaS product demo"],
  "baguette-pro-a-bakery-launch-in-the-apple-style": ["apple-keynote", "Keynote minimal", "light", "premium or physical product"],
  "a-talking-head-with-motion-cutaways": ["talking-head-cutaways", "Talking head with cutaways (9:16)", "footage", "creator video, founder update"],
  "a-branding-agency-showreel": ["agency-montage", "Agency montage", "bold", "agency or studio showreel"],
  "cardio-q50-an-ecg-monitor-product-film": ["3d-product-film", "3D product film", "footage", "hardware or medical device"],
  "a-creator-explainer-with-kinetic-captions": ["talking-head-collage", "Talking head with photo collage (9:16)", "footage", "creator explainer"],
  "build-your-own-editor-retro-edition": ["retro-pc", "Retro PC", "drawn", "nostalgic dev tool or editor"],
  "makermap-one-shape-one-story": ["warm-gray-globe", "Warm gray globe UI (1:1)", "light", "maps, location or global product"],
  "how-many-apps-did-you-check-today": ["blush-notifications", "Blush notifications", "light", "5-second hook or teaser"],
  "a-captions-app-promo-cut": ["phone-before-after", "Phone before and after", "footage", "mobile editing or captions app"],
  "a-neon-glass-saas-promo": ["neon-glass", "Neon glass SaaS", "bold", "SaaS or AI tool promo"],
  "founderstack-pay-once-not-monthly": ["navy-to-indigo-flip", "Navy to indigo flip", "bold", "pricing, one-time deal, bundle"],
  "a-lip-gloss-beauty-ad": ["ugc-beauty-macro", "UGC beauty macro (9:16)", "footage", "beauty or cosmetics ad"],
  "ajustacv-pro-pricing-in-motion": ["royal-blue-pricing", "Royal blue pricing", "light", "pricing and plans, B2B"],
  "an-ai-support-agent-explainer": ["lavender-orb", "Lavender orb assistant", "light", "AI assistant or support explainer"],
  "a-body-scrub-ugc-ad": ["ugc-selfie-ad", "UGC selfie ad (9:16)", "footage", "DTC product ad"],
  "distilbook-the-water-cycle-hand-drawn": ["crayon-hand-drawn", "Crayon hand-drawn", "drawn", "kids or school explainer"],
  "a-creator-payouts-app-with-a-clay-mascot": ["saturated-vertical-cards", "Saturated vertical cards (9:16)", "light", "fintech or creator app"],
  "a-cinematic-burger-commercial": ["cinematic-food-ad", "Cinematic food ad", "footage", "restaurant or food"],
  "roof-inspection-explainer-with-3d-cutaways": ["cream-forest-lime", "Cream, forest and lime", "light", "services explainer, trades, local business"],
  "uneed-launch-get-seen-grow": ["ring-to-orange", "Ring to orange punch", "bold", "short launch reel, directory launch"],
  "muse-an-assistant-launch-remade": ["frosted-pastel-assistant", "Frosted pastel assistant", "light", "AI assistant launch"],
  "habitify-a-ui-micro-animation": ["ui-micro-interaction", "UI micro-interaction (1:1)", "light", "feature teaser, UI detail"],
  "a-pumpkins-tour-of-light-and-space": ["wordless-paper-space", "Wordless paper and space", "drawn", "brand fable, wordless story"],
  "mdfor-dev-markdown-but-fast": ["cream-terracotta-grain", "Cream and terracotta grain", "light", "dev tool, writing app"],
  "superx-mcp-60-replies-25-kept": ["red-outline-confetti", "Red outline confetti", "bold", "results or metrics reveal"],
  "weird-cats-a-pixel-art-site-launch": ["pixel-terminal", "Pixel terminal", "drawn", "indie, game or website launch"],
  "speed-ramps-and-masks-done-by-an-agent": ["speed-ramp-frame", "Speed-ramp frame (1:1)", "footage", "AI video tool demo"],
  "ultramock-a-launch-made-inside-the-app": ["photoreal-device-glow", "Photoreal device glow", "footage", "device or app showcase"],
};

const missing = items.filter((v) => !MAP[v.pageSlug]);
if (missing.length) { console.error("No style mapping for:", missing.map((v) => v.pageSlug).join(", ")); process.exit(1); }

const shape = (v) => { const r = v.width / v.height; return r > 1.2 ? "16:9" : r < 0.8 ? "9:16" : "1:1"; };
const likes = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n));
const styleLines = (p) => p.split("\n").filter((l) => /^(Look|Type|Motion|Pacing and sound):/.test(l));

if (existsSync(out)) for (const f of readdirSync(out)) if (f.endsWith(".md")) rmSync(path.join(out, f));
mkdirSync(out, { recursive: true });

const rows = { bold: [], light: [], drawn: [], footage: [] };
for (const v of items) {
  const [id, name, group, best] = MAP[v.pageSlug];
  const recipeFile = path.join(root, "tools/recipes", `${id}.md`);
  const recipe = existsSync(recipeFile) ? readFileSync(recipeFile, "utf8").trim() : null;
  const sheet = v.sheet.pages[0] ? `${CDN}/contact-sheets/${v.sheet.pages[0].file.replace(/\.webp$/, "-1200.webp")}` : null;
  const body = [
    `# ${name}`,
    "",
    `\`${id}\` · ${GROUPS[group][0]} · ${shape(v)} · original ${v.durationSec} s · ${likes(v.likes)} likes${v.madeWith ? ` · made with ${v.madeWith}` : ""}`,
    "",
    `**Best for:** ${best}.`,
    "",
    `- Watch the original and copy its prompt: ${PAGE}/${v.pageSlug}`,
    sheet ? `- Reference sheet (stills from the original, view it when you can): ${sheet}` : null,
    `- Creator: ${v.creator} (@${v.handle}), ${v.postUrl}`,
    "",
    "## The look",
    "",
    ...styleLines(v.prompt).map((l) => `- **${l.split(":")[0]}:**${l.slice(l.indexOf(":") + 1)}`),
    "",
    group === "footage"
      ? "## Building it\n\nThe original is built on clips: filmed, AI-generated or 3D-rendered. Code makes the graphics layer (type, cards, frames, captions, transitions) around the clips, placed with `<video data-start>` (runtime.md → Footage). Ask the user for their clips, or make them with an AI video or talking-avatar tool (audio.md → Cliptalk). Without clips, use the closest code-only style in the index instead and say so."
      : recipe
        ? recipe
        : "## Building it\n\nTurn the lines above into numbers before you build (SKILL.md step 2): 4–6 hex tokens, the two fonts from craft.md's table with pixel sizes, the entrance and move eases, and the beat length from *Pacing*. Then list the style's 3–4 signature moves from *Motion* and give each beat one of them. Keep the reference's rhythm and look, not its subject.",
    "",
    "## Prompt (for Claude Motion or any chat without this skill)",
    "",
    "```text",
    v.prompt,
    "```",
    "",
  ].filter((l) => l !== null);
  writeFileSync(path.join(out, `${id}.md`), body.join("\n"));
  rows[group].push({ id, name, shape: shape(v), best, likes: v.likes, recipe: !!recipe });
}

const index = [
  "# Style index",
  "",
  `${items.length} styles taken from the most-shared motion graphics made with Claude and other AI tools, ranked by likes on the original post. Each file has the look in words, the original video, a reference sheet of stills and a paste-ready prompt. Styles marked ★ have a full recipe (tokens, fonts and code for the signature moves).`,
  "",
  "Pick by the subject and the feeling, not the original's topic: a bakery can wear a sci-fi look. When the user names none, choose one and say which in one line, so they can ask for another. Browse them all as videos: " + PAGE,
  "",
];
for (const g of Object.keys(GROUPS)) {
  index.push(`## ${GROUPS[g][0]}`, "", GROUPS[g][1], "", "| Style | Shape | Best for |", "| --- | --- | --- |");
  for (const r of rows[g]) index.push(`| [\`${r.id}\`](${r.id}.md)${r.recipe ? " ★" : ""} ${r.name} | ${r.shape} | ${r.best} |`);
  index.push("");
}
writeFileSync(path.join(out, "INDEX.md"), index.join("\n"));
console.log(`wrote ${items.length} styles + INDEX.md to ${path.relative(root, out)}`);
