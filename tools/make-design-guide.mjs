// Builds design-guide/: a copy-ready kit (kit/img, kit/fonts) for wow.css, and the asset index (assets.json, ASSETS.md)
// from assets/manifest/*.json. Run from the repo root: node tools/make-design-guide.mjs
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("sharp");
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "design-guide");
const KIT = path.join(OUT, "kit");
const RAW = "https://raw.githubusercontent.com/realsimonmiller/t3-code-wow-theme-azeroth-world-of-warcraft/main/";
const FAMILIES = {
  vcontrols: "Controls: buttons, check boxes, radio buttons, edit boxes, drop-downs, tabs, scroll bars, highlights, cursors",
  vframes: "Frames and surfaces: dialog, tooltip, bubble and panel borders (nine-slices), whole windows, parchment, stone and marble tiles",
  vhud: "HUD: action bar, gryphons, experience, health, mana and cast bars, unit frames, minimap, raid marks, coins",
  vquest: "Quest marks and slots: ! and ?, gossip icons, map marks, item slots, reward frames",
  vicons: "Icons: 64x64 spell and item icons (scrolls, quills, gears, gems, spells)",
  vfx: "1.12 effects: low-health glow, star bursts, cooldown sweeps, glows, clouds",
  fx: "Later-era effects: level-up and boss banners, toasts, achievement alerts, proc glows, raid markers",
  made: "Made for the theme from game art",
};
const MADE = ["questlog-stone"];

// sprites wow.css uses as they are
const COPY = {
  vcontrols: ["red-button-up", "red-button-down", "red-button-disabled", "red-button-highlight-alpha", "close-up", "close-down", "close-highlight-alpha", "checkbox-up", "checkbox-check", "checkbox-highlight-alpha", "radio-normal", "radio-checked", "radio-highlight-alpha", "scroll-up-up", "scroll-up-down", "scroll-up-disabled", "scroll-down-up", "scroll-down-down", "scroll-down-disabled", "scroll-knob", "input", "tab-active", "tab-inactive", "tab-highlight-alpha", "listbox-highlight-alpha", "questlog-title-highlight-alpha", "horizontal-break", "slider-border-filled", "slider-thumb", "plus-up", "minus-up", "expand-arrow", "dropdown-button-up", "dropdown-button-down"],
  vframes: ["dialog-header-3", "parchment-tile", "stone-tile", "dark-tile", "marble-dark-tile", "statusbar-border", "questlog-ring"],
  vhud: ["xpbar-fill", "xpbar-fill-rested", "statusbar-health", "statusbar-mana", "castbar-fill", "castbar-border", "castbar-spark", "actionbar-slot", "gryphon-left", "gryphon-right", "coin-gold", "coin-silver", "coin-copper", "skull"],
  vquest: ["questlog-book-icon", "quest-available", "quest-active", "object-yellow", "object-red", "object-green", "object-blue", "dialog-alert", "quest-bullet", "item-slot-empty"],
  vfx: ["low-health", "starburst"],
};
// sprites cut to what the frames need (as the theme's src/art.json does): crop is [x, y, w, h]; trim keeps the outer n px of each border band
const DERIVED = {
  "frame-tooltip": { from: "vframes/tooltip-filled", trim: 8 },
  "frame-dialog": { from: "vframes/dialog-filled", trim: 16 },
  "frame-bubble": { from: "vframes/chat-bubble-filled", trim: 16 },
  "frame-dialog-gold": { from: "vframes/dialog-gold-filled", trim: 16 },
  "dropdown-field": { from: "vcontrols/dropdown", crop: [12, 17, 104, 28] },
  "dropdown-arrow": { from: "vcontrols/dropdown-button-up", crop: [2, 3, 27, 26] },
  "divider": { from: "vcontrols/dialog-divider", crop: [0, 0, 193, 16] },
};

const manifests = {};
for (const fam of Object.keys(FAMILIES)) manifests[fam] = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/manifest", fam + ".json"), "utf8"));
const byKey = new Map();
for (const [fam, list] of Object.entries(manifests)) for (const s of list) byKey.set(`${fam}/${s.name}`, s);

fs.rmSync(path.join(KIT, "img"), { recursive: true, force: true });
fs.mkdirSync(path.join(KIT, "img/icons"), { recursive: true });
fs.mkdirSync(path.join(KIT, "fonts"), { recursive: true });

for (const [fam, names] of Object.entries(COPY))
  for (const n of names) {
    const s = byKey.get(`${fam}/${n}`);
    if (!s) throw new Error(`no sprite ${fam}/${n}`);
    fs.copyFileSync(path.join(ROOT, s.file), path.join(KIT, "img", n + ".png"));
  }
for (const s of manifests.vicons) fs.copyFileSync(path.join(ROOT, s.file), path.join(KIT, "img/icons", s.name + ".png"));

for (const n of MADE) fs.copyFileSync(path.join(ROOT, byKey.get(`made/${n}`).file), path.join(KIT, "img", n + ".png"));
// the quest log window as one nine-slice: its top 72 rows (portrait ring, title bar, close socket, stone strip), the rails,
// and its bottom 63 (scroll socket, button bar); slice 72 89 63 138 as in the manifest's columns
{
  const f = path.join(ROOT, byKey.get("vframes/questlog-frame").file);
  const parts = [[0, 72], [196, 206], [402, 63]];
  const comp = [];
  let y = 0;
  for (const [top, height] of parts) {
    comp.push({ input: await sharp(f).extract({ left: 0, top, width: 351, height }).toBuffer(), left: 0, top: y });
    y += height;
  }
  await sharp({ create: { width: 351, height: y, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(comp).png({ compressionLevel: 9 }).toFile(path.join(KIT, "img/frame-questlog.png"));
}
for (const [name, o] of Object.entries(DERIVED)) {
  const s = byKey.get(o.from);
  let img = sharp(path.join(ROOT, s.file)).ensureAlpha();
  if (o.crop) {
    const [left, top, width, height] = o.crop;
    img = img.extract({ left, top, width, height });
  }
  if (o.trim) {
    const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
    const w = info.width, h = info.height, sl = s.slice, t = o.trim;
    const xs = [[0, t], [sl.left, w - sl.right], [w - t, w]];
    const ys = [[0, t], [sl.top, h - sl.bottom], [h - t, h]];
    const nw = xs.reduce((n, [a, b]) => n + b - a, 0), nh = ys.reduce((n, [a, b]) => n + b - a, 0);
    const out = Buffer.alloc(nw * nh * 4);
    let ty = 0;
    for (const [y0, y1] of ys)
      for (let y = y0; y < y1; y++, ty++) {
        let tx = 0;
        for (const [x0, x1] of xs) {
          data.copy(out, (ty * nw + tx) * 4, (y * w + x0) * 4, (y * w + x1) * 4);
          tx += x1 - x0;
        }
      }
    img = sharp(out, { raw: { width: nw, height: nh, channels: 4 } });
  }
  await img.png({ compressionLevel: 9 }).toFile(path.join(KIT, "img", name + ".png"));
}

fs.copyFileSync(path.join(ROOT, "assets/fonts/azeroth-ui.woff2"), path.join(KIT, "fonts/azeroth-ui.woff2"));
fs.copyFileSync(path.join(ROOT, "assets/fonts/README.md"), path.join(KIT, "fonts/README.md"));

// the index
const index = [];
for (const [fam, list] of Object.entries(manifests))
  for (const s of list)
    index.push({
      id: `${fam}/${s.name}`,
      file: s.file,
      url: RAW + s.file,
      w: s.w,
      h: s.h,
      kind: s.kind ?? "sprite",
      ...(s.slice ? { slice: s.slice } : {}),
      ...(s.source?.path ? { game: s.source.path } : {}),
      notes: s.notes ?? "",
    });
fs.writeFileSync(path.join(OUT, "assets.json"), JSON.stringify(index, null, 1) + "\n");

const cell = (v) => String(v).replace(/\|/g, "/").replace(/\s+/g, " ").trim();
let md = `# Asset catalogue\n\nEvery texture in the library: ${index.length} pictures, cut from the World of Warcraft 1.12 interface (and a few later effects), each at its native size. Generated by \`tools/make-design-guide.mjs\` from \`assets/manifest/\`; the same list is in [assets.json](assets.json) for scripts.\n\n`;
md += `- **Path** is relative to the repository root. Online, the picture is at \`${RAW}<path>\`.\n- **Kind**: *sprite* is drawn at its size; *nineslice* and *threeslice* are frames for CSS \`border-image\` (slice = top/right/bottom/left in px); *tile* and *surface* repeat as a background; *strip* is a sheet of animation frames.\n- Pictures named \`…-alpha\` are normal-blend copies of the game's additive glows: lay them over the base art on hover.\n- Contact sheets of the families are in [docs/contact-sheets](../docs/contact-sheets) (made locally, not in Git).\n\n`;
md += Object.entries(FAMILIES).map(([fam, d]) => `- [${fam}](#${fam}) (${manifests[fam].length}): ${d}`).join("\n") + "\n\n";
for (const [fam, d] of Object.entries(FAMILIES)) {
  md += `## ${fam}\n\n${d}.\n\n| Name | Size | Kind | Slice | What it is |\n| --- | --- | --- | --- | --- |\n`;
  for (const s of manifests[fam]) {
    const sl = s.slice ? [s.slice.top, s.slice.right, s.slice.bottom, s.slice.left].join("/") : "";
    md += `| [${s.name}](../${s.file}) | ${s.w}x${s.h} | ${s.kind ?? "sprite"} | ${sl} | ${cell(s.notes ?? "").slice(0, 160)} |\n`;
  }
  md += "\n";
}
fs.writeFileSync(path.join(OUT, "ASSETS.md"), md);
const n = fs.readdirSync(path.join(KIT, "img")).length - 1 + fs.readdirSync(path.join(KIT, "img/icons")).length;
console.log(`design-guide: ${index.length} assets indexed, ${n} pictures in the kit`);
