// Draws a landscape from five scores (0..100). Every feature is continuous, so a
// score of 55 looks different from a score of 95.
//   e: night -> dusk -> day      n: low hills -> peaks     t: trees -> buildings
//   j: winding river -> straight road                      w: cloudy -> clear
import { codeOf } from "./score.js";
import { LANDMARKS } from "./landmarks.js";

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const f = (n) => Math.round(n * 10) / 10;
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (c) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
export const mix = (a, b, t) => {
  const A = rgb(a), B = rgb(b);
  return hex(A.map((v, i) => lerp(v, B[i], clamp(t))));
};
const mix3 = (a, b, c, t) => (t < 0.5 ? mix(a, b, t * 2) : mix(b, c, t * 2 - 1));

const SKY = { top: ["#101a4a", "#4f4a8c", "#62bfe0"], low: ["#4b5aa3", "#ffa273", "#e2f3ea"] };
const LAND = {
  NT: ["#8c97cc", "#5a68aa", "#3a4583"], NF: ["#86b9b0", "#3f8c7a", "#1f6256"],
  ST: ["#dfae84", "#cb7a47", "#96502e"], SF: ["#cdd487", "#94ad45", "#5b7a2f"],
};

export function skyTop(e) { return mix3(...SKY.top, e / 100); }

// White or ink, whichever reads better on the part of the sky that holds text.
export function skyInk(e) {
  const bg = mix(skyTop(e), mix3(...SKY.low, e / 100), 0.2);
  const lum = (h) => rgb(h).map((v) => v / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  const L = lum(bg), D = lum("#14312f");
  return 1.05 / (L + 0.05) >= (L + 0.05) / (D + 0.05) ? "#ffffff" : "#14312f";
}

const PEAKS = [[60, 130, 170], [270, 175, 210], [500, 200, 200], [905, 262, 250], [1120, 215, 210], [690, 130, 170]];
const midY = (x) => 414 + 12 * Math.sin(x / 150 + 1) + 6 * Math.sin(x / 61);
const nearY = (x) => 520 + 20 * Math.cos((x - 600) / 190) + 5 * Math.sin(x / 47);

function ridge(n, quietLeft) {
  return (x) => {
    const smooth = 46 + 24 * Math.sin(x / 130 + 0.6) + 12 * Math.sin(x / 57);
    let jag = 0;
    for (const [px, h, w] of PEAKS) jag = Math.max(jag, h * (1 - Math.abs(x - px) / w));
    if (quietLeft) jag *= lerp(0.45, 1, clamp((x - 420) / 260));
    return 430 - ((1 - n) * smooth + n * (jag + 5 * Math.sin(x / 13)));
  };
}

function area(fn, step = 10) {
  let d = "M0 600";
  for (let x = 0; x <= 1200; x += step) d += `L${x} ${f(fn(x))}`;
  return d + "L1200 600Z";
}

function snowcap([px, h, w], fn, color, opacity) {
  const half = w * 0.2, pts = [];
  for (let x = px - half; x <= px + half; x += 5) pts.push([x, fn(x)]);
  const base = Math.max(pts[0][1], pts[pts.length - 1][1]);
  [0.55, 0.2, -0.15, -0.5].forEach((k, i) => pts.push([px + half * k, base + (i % 2 ? 10 : -12)]));
  return `<polygon points="${pts.map((p) => p.map(f).join()).join(" ")}" fill="${color}" opacity="${f(opacity)}"/>`;
}

function cloud(x, y, s, color, opacity) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="${color}" opacity="${f(opacity)}">
<rect x="-90" y="-14" width="180" height="34" rx="17"/><circle cx="-34" cy="-16" r="28"/><circle cx="14" cy="-28" r="38"/><circle cx="56" cy="-8" r="22"/></g>`;
}

function tree(x, y, s, n, c) {
  const pine = `<g opacity="${f(clamp(n * 4 - 1.5))}"><polygon points="0,-96 24,-48 -24,-48" fill="${c.leaf}"/><polygon points="0,-70 32,-12 -32,-12" fill="${c.leaf}"/></g>`;
  const round = `<g opacity="${f(clamp(2.5 - n * 4))}"><circle cy="-48" r="31" fill="${c.leaf}"/><circle cx="-9" cy="-55" r="15" fill="${c.leafLight}"/></g>`;
  return `<g transform="translate(${x} ${f(y)}) scale(${f(s * 100) / 100})"><rect x="-4" y="-20" width="8" height="24" fill="${c.wood}"/>${round}${pine}</g>`;
}

function building(x, y, s, i, c) {
  const h = [74, 112, 60, 92, 126][i % 5], w = [46, 36, 58, 42, 32][i % 5];
  const wall = [c.wall, c.shade, c.accent][i % 3];
  let win = "";
  for (let wy = -h + 14; wy < -16; wy += 20)
    for (const wx of [-w / 4 - 4, w / 4 - 4]) win += `<rect x="${f(wx)}" y="${wy}" width="8" height="10" fill="${c.lit}"/>`;
  const roof = i % 5 === 1 || i % 5 === 4
    ? `<rect x="${-w / 2 - 3}" y="${-h - 6}" width="${w + 6}" height="7" fill="${c.roof}"/>`
    : `<polygon points="${-w / 2 - 5},${-h} 0,${-h - 24} ${w / 2 + 5},${-h}" fill="${c.roof}"/>`;
  return `<g transform="translate(${x} ${f(y)}) scale(${f(s * 100) / 100})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h + 8}" fill="${wall}"/>${win}${roof}</g>`;
}

// [x, size, threshold]. A slot holds a building once t passes its threshold,
// otherwise a tree. Thresholds are shuffled so towns grow evenly.
const BACK = [[30, .7, .5], [92, .8, .2], [158, .72, .78], [226, .82, .35], [292, .7, .62], [356, .8, .12], [420, .74, .85], [482, .7, .42],
  [868, .74, .28], [930, .8, .7], [994, .72, .15], [1056, .82, .55], [1120, .74, .9], [1176, .8, .4]];
const FRONT = [[70, 1.25, .45], [210, 1.1, .75], [350, 1.15, .25], [925, 1.1, .6], [1040, 1.25, .33], [1150, 1.15, .82]];
// Fills the clearing where the landmark will stand, while there is no landmark yet.
const CLEARING = [[528, .7, .66], [676, .78, .48], [742, .84, .3], [808, .76, .58]];
const CLEARING_FRONT = [[775, 1.2, .44]];

function slots(list, yOf, n, t, c) {
  return list.map(([x, s, th], i) => {
    const b = clamp((t - th) * 14 + 0.5) * 2 - 1; // tree shrinks away, then the building grows
    return b < 0 ? tree(x, yOf(x) + 4, -b * s, n, c) : building(x, yOf(x) + 4, b * s, i, c);
  }).join("");
}

function path(j, colors) {
  const left = [], right = [], mid = [];
  for (let i = 0; i <= 44; i++) {
    const s = i / 44, y = lerp(604, midY(600) - 1, s), near = (1 - s) ** 1.25;
    const cx = 600 + (1 - j) * 210 * near * Math.sin(s ** 1.3 * Math.PI * 3.4) - (1 - s) * 30;
    const half = lerp(5, 78, near);
    left.push(`${f(cx - half)},${f(y)}`); right.unshift(`${f(cx + half)},${f(y)}`);
    mid.push([cx, y, near]);
  }
  let dashes = "";
  for (let i = 1; i < 40; i += 4) {
    const [a, ya, na] = mid[i], [b, yb, nb] = mid[i + 2];
    dashes += `<polygon points="${f(a - 4 * na)},${f(ya)} ${f(a + 4 * na)},${f(ya)} ${f(b + 4 * nb)},${f(yb)} ${f(b - 4 * nb)},${f(yb)}" fill="${colors.dash}"/>`;
  }
  return `<polygon points="${left.concat(right).join(" ")}" fill="${mix(colors.water, colors.road, clamp((j - 0.35) / 0.3))}"/><g opacity="${f(clamp((j - 0.5) * 3))}">${dashes}</g>`;
}

const STARS = Array.from({ length: 46 }, (_, i) => [(i * 263) % 1200, (i * 97) % 270, 1 + (i % 3) * 0.6]);
let uid = 0;

export const CROPS = { wide: [0, 0, 1200, 600], card: [300, 50, 720, 550], portrait: [440, 0, 480, 600], strip: [100, 100, 1000, 490], poster: [325, 0, 675, 600] };

export function scene(scores, { crop = "wide", landmark = true, quietLeft = false, label = "", size = "", orbY = 122, align = "YMax" } = {}) {
  const [e, n, t, j, w] = ["e", "n", "t", "j", "w"].map((k) => clamp(scores[k] / 100));
  const id = "sky" + ++uid;
  const dark = (c, k = 0.5) => mix(c, "#141c4a", k * (1 - e) ** 1.2);
  const land = (i, k) => dark(mix(mix(LAND.SF[i], LAND.ST[i], t), mix(LAND.NF[i], LAND.NT[i], t), n), k);
  const c = {
    wall: dark("#f7ecd8", .42), shade: dark("#d9c6a8", .45), accent: dark("#e0623c", .35), roof: dark("#7a3b32", .4),
    dark: dark("#33414f", .4), wood: dark("#7d5538", .4), leaf: dark(mix("#4d7a2c", "#1f6b55", n), .45), leafLight: dark("#86a83e", .45),
    lit: mix("#ffd66e", "#5f8699", clamp(e * 1.6 - 0.6)), sun: "#ffc83d", white: dark("#ffffff", .25), water: dark("#4aa3c7", .4),
  };
  const ridgeFn = ridge(n, quietLeft);
  const cloudColor = mix("#7480b5", "#ffffff", clamp(e * 1.3));
  const cl = clamp((0.75 - w) / 0.5);
  const orbR = lerp(38, 52, e);
  const box = CROPS[crop];
  const aria = label ? `role="img" aria-label="${label}"` : `aria-hidden="true"`;
  const code = codeOf(scores);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.join(" ")}" preserveAspectRatio="xMid${align} slice" ${size} ${aria}>
<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${skyTop(e * 100)}"/><stop offset=".3" stop-color="${mix(skyTop(e * 100), mix3(...SKY.low, e), .18)}"/><stop offset="1" stop-color="${mix3(...SKY.low, e)}"/></linearGradient>
<mask id="${id}m"><rect width="1200" height="600" fill="#fff"/><circle cx="${f(790 - 16 - Math.max(0, e - 0.3) * 800)}" cy="${f(orbY - 8)}" r="${f(orbR * 0.88)}" fill="#000"/></mask></defs>
<rect width="1200" height="430" fill="url(#${id})"/>
<g fill="#fff" opacity="${f(clamp(1 - e * 1.9))}">${STARS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${f(r)}"/>`).join("")}</g>
<circle cx="790" cy="${orbY}" r="${f(orbR)}" fill="${mix3("#f3f0dc", "#ffdf9a", "#ffc83d", e)}" mask="url(#${id}m)"/>
${[[655, 180, .9], [925, 120, 1.15], [1085, 205, .8], [500, 235, .62], [800, 232, .7]].map(([x, y, s], i) => cloud(x, y, s, cloudColor, clamp(cl * 1.6 - i * 0.12) * 0.94)).join("")}
<path d="${area(ridgeFn)}" fill="${land(0, .55)}"/>
${n > 0.5 ? PEAKS.slice(0, 5).filter(([x]) => !quietLeft || x > 600).map((p) => snowcap(p, ridgeFn, c.white, clamp((n - .5) * 3))).join("") : ""}
<path d="${area(midY)}" fill="${land(1, .55)}"/>
${slots(landmark ? BACK : BACK.concat(CLEARING), midY, n, t, c)}
<path d="${area(nearY)}" fill="${land(2, .55)}"/>
${path(j, { water: c.water, road: dark("#e9dcc3", .5), dash: dark("#b89f78", .5) })}
${landmark ? `<g transform="translate(745 500) scale(1.12)"><ellipse cy="3" rx="92" ry="9" fill="${land(2, .8)}"/>${LANDMARKS[code](c)}</g>` : ""}
${slots(landmark ? FRONT : FRONT.concat(CLEARING_FRONT), (x) => nearY(x) + 22, n, t, c)}
</svg>`;
}
