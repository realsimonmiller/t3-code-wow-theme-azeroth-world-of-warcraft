// The living world's macros, for src/zones/*.css only (docs/build.md, "A living world"). They are plain text in, plain CSS out,
// before the build reads the file. Places are in painting widths from the painting's centre: x -.5 to .5, y -.281 to .281.
const n = (v, d = 4) => String(+v.toFixed(d)).replace(/^(-?)0\./, "$1.");
const pc = (v) => `${n(v * 100, 2)}%`;

// Drifting specks. Each tile is [width, height, colour, size, blur, points…]; heights divide 1200, the distance zup moves
const MOTES = {
  // light motes, slow and round
  gold: [["#ffe9a8", "#fff6d6", "#ffd97a"], [530, 600, 0, "2.6px", [240, 387], [392, 137], [205, 52]], [410, 400, 1, "1.8px", [51, 78], [134, 267]], [690, 1200, 2, "3.6px", [222, 828], [665, 70]]],
  // fireflies, spores, wisps: few and big
  fly: [["#d8ff8a", "#b9ff6a", "#eaffb0"], [610, 600, 0, "4px", [251, 565], [141, 386]], [470, 400, 1, "2.6px", [317, 250]], [730, 1200, 2, "5px", [648, 142], [628, 34]]],
  // sparks and embers: many
  ember: [["#ffb347", "#ff8a2e", "#ffd27a"], [530, 600, 0, "3px", [176, 436], [436, 296], [494, 532]], [310, 400, 1, "2px", [101, 266], [278, 128], [197, 307]], [690, 1200, 2, "4.4px", [446, 149], [156, 483], [455, 841], [638, 912]]],
  // dust in the air: fine, with a few near ones out of focus
  dust: [["#f0cf9a", "#ffe8c4", "#e8bd8455"], [430, 600, 0, "1.6px", [61, 402], [298, 88], [377, 511]], [290, 400, 1, "1.2px", [44, 301], [201, 122]], [790, 1200, 2, "9px", [540, 300], [130, 910]]],
};

// Falling leaves: one 870x1200 tile, each leaf [x, y, turn in degrees, length], every other one in the second colour
const LEAVES = [[90, 120, 20, 15], [430, 60, 130, 11], [700, 210, 60, 17], [250, 380, 165, 12], [560, 470, 35, 14], [800, 640, 110, 12], [120, 700, 75, 17], [390, 820, 10, 11], [650, 930, 150, 16], [220, 1060, 50, 13]];
const leaf = ([x, y, turn, l]) => {
  const c = Math.cos((turn * Math.PI) / 180) * l, s = Math.sin((turn * Math.PI) / 180) * l, p = (u, v) => `${Math.round(u * c - v * s)} ${Math.round(u * s + v * c)}`.replace(" -", "-");
  return `M${x} ${y}q${p(.35, -.55)} ${p(1, 0)}q${p(-.65, .5)} ${p(-1, 0)}`.replaceAll(" -", "-");
};

const MACROS = {
  // a light: %lamp(x y radius core halo). Radius in px, or below 1 in painting widths. One colour: a plain soft glow
  lamp([x, y, r, core, halo]) {
    const R = r.startsWith(".") ? `calc(${r}*var(--w))` : `${r}px`;
    return `radial-gradient(${R} at ${pc(.5 + +x)} ${pc(.5 + y / .5625)},${core},${halo ? `${halo} 40%,` : ""}#0000)`;
  },
  // light shafts that turn about a place, for #root::after: %rays(x y one other)
  rays([x, y, a, b]) {
    const at = `${pc(.5 + x / 1.5)} ${pc(.5 + y / .84375)}`;
    return `left:calc(50vw - .75*var(--w));top:calc(50vh - .421875*var(--w));width:calc(1.5*var(--w));height:calc(.84375*var(--w));transform-origin:${at};background:repeating-conic-gradient(at ${at},#0000 0 4deg,${a} 9deg,#0000 13deg 18deg,${b} 23deg,#0000 30deg 36deg);mask:radial-gradient(circle at ${at},#0008 3%,#000 14%,#0000 62%)`;
  },
  // drifting fog, smoke or cloud shadow, for #root::after: %fog(top opacity colour), top in vh
  fog([top, o, c]) {
    return `inset:${top}vh -1000px 0 0;background:${c};mask:%fit(vzone/fog);image-rendering:auto;opacity:${o}`;
  },
  // drifting specks, for body::after: %motes(set) or %motes(set colour colour colour)
  motes([set, ...own]) {
    const [colours, ...tiles] = MOTES[set] ?? [];
    if (!colours) throw new Error(`no motes called "${set}"; there are ${Object.keys(MOTES).join(", ")}`);
    const img = [], size = [];
    for (const [w, h, c, r, ...at] of tiles) for (const [x, y] of at) (img.push(`radial-gradient(${r} at ${x}px ${y}px,${own[c] ?? colours[c]} 30%,#0000)`), size.push(`${w}px ${h}px`));
    return `background-image:${img.join()};background-size:${size.join()}`;
  },
  // falling leaves, for body::after with zup in reverse: %leaves(colour colour)
  leaves(c) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 870 1200">${c.map((f, k) => `<path fill="${f}" d="${LEAVES.filter((_, i) => i % c.length === k).map(leaf).join("")}"/>`).join("")}</svg>`;
    return `background:url(data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}) 0 0/870px 1200px`;
  },
  // a light rain, for body::after: few short drops, 8 degrees off plumb, that fall along themselves (keyframes zrn)
  rain([c]) {
    const at = [[311, 400, "1.3px 30px", 60, 90], [311, 400, "1px 22px", 220, 290], [311, 400, "1px 18px", 150, 200], [457, 600, "1px 20px", 130, 180], [457, 600, "1.6px 38px", 370, 430], [457, 600, "1.2px 26px", 260, 40]];
    return `inset:-200px -20vw -1300px;rotate:8deg;background-image:${at.map(([, , r, x, y]) => `radial-gradient(${r} at ${x}px ${y}px,${c},#0000)`).join()};background-size:${at.map(([w, h]) => `${w}px ${h}px`).join()}`;
  },
};

// common.css without the keyframes that neither it nor the zone's own file names
export const prune = (common, zone) => common.replace(/@keyframes (z\w+)\{(?:[^{}]*\{[^{}]*\})*\}\n?/g, (rule, name) => (new RegExp(`[:,]${name} `).test(zone) ? rule : ""));

export function living(css, where) {
  return css.replace(/%(lamp|rays|fog|motes|leaves|rain)\(([^()]*)\)/g, (_, name, args) => {
    try { return MACROS[name](args.trim().split(/\s+/)); } catch (e) { throw new Error(`${where}: %${name}(${args}): ${e.message}`); }
  });
}
