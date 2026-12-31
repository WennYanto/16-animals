// Draws a landscape from five scores (0..100). Every feature is continuous, so a
// score of 55 looks different from a score of 95.
//   e: night -> dusk -> day      n: low hills -> peaks     t: trees -> buildings
//   j: winding river -> straight road                      w: cloudy -> clear
import { codeOf } from "./score.js";
import { LANDMARKS } from "./landmarks.js";
import { face } from "./face.js";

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

const SKY = { top: ["#454a9c", "#7a68bd", "#8fd6f2"], low: ["#a996dc", "#ffb9a6", "#fff1da"] };
const LAND = {
  NT: ["#c9c4f4", "#a79ce6", "#8378d1"], NF: ["#b4e5d6", "#74caaf", "#48a58e"],
  ST: ["#ffd9b8", "#fab288", "#e58c63"], SF: ["#e6efa8", "#bfe071", "#93c253"],
};

export function skyTop(e) { return mix3(...SKY.top, e / 100); }

// White or ink, whichever reads better on the part of the sky that holds text.
export function skyInk(e) {
  const bg = mix(skyTop(e), mix3(...SKY.low, e / 100), 0.2);
  const lum = (h) => rgb(h).map((v) => v / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  const L = lum(bg), D = lum("#35285c");
  return 1.05 / (L + 0.05) >= (L + 0.05) / (D + 0.05) ? "#ffffff" : "#35285c";
}

const PEAKS = [[60, 130, 170], [270, 175, 210], [500, 200, 200], [905, 262, 250], [1120, 215, 210], [690, 130, 170]];
const midY = (x) => 414 + 12 * Math.sin(x / 150 + 1) + 6 * Math.sin(x / 61);
const nearY = (x) => 520 + 20 * Math.cos((x - 600) / 190) + 5 * Math.sin(x / 47);

function ridge(n, quietLeft) {
  return (x) => {
    const smooth = 46 + 24 * Math.sin(x / 130 + 0.6) + 12 * Math.sin(x / 57);
    let jag = 0;
    for (const [px, h, w] of PEAKS) { const u = Math.min(1, Math.abs(x - px) / w); jag = Math.max(jag, h * (0.5 + 0.5 * Math.cos(Math.PI * u))); }
    if (quietLeft) jag *= lerp(0.45, 1, clamp((x - 420) / 260));
    return 430 - ((1 - n) * smooth + n * (jag + 14));
  };
}

function area(fn, step = 10) {
  let d = "M0 600";
  for (let x = 0; x <= 1200; x += step) d += `L${x} ${f(fn(x))}`;
  return d + "L1200 600Z";
}

function snowcap([px, , w], fn, color, opacity) {
  const half = w * 0.3, step = half / 2;
  let d = "";
  for (let x = px - half; x <= px + half + 0.1; x += half / 10) d += `${d ? "L" : "M"}${f(x)} ${f(fn(x) - 0.5)}`;
  for (let i = 0; i < 4; i++) d += `a${f(step / 2)} ${f(step / 2)} 0 0 1 ${f(-step)} 0`;
  return `<path d="${d}z" fill="${color}" opacity="${f(opacity)}"/>`;
}

function cloud(x, y, s, color, opacity, asleep) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="${color}" opacity="${f(opacity)}">
<rect x="-90" y="-14" width="180" height="34" rx="17"/><circle cx="-34" cy="-16" r="28"/><circle cx="14" cy="-28" r="38"/><circle cx="56" cy="-8" r="22"/>${face(4, -10, 0.9, { asleep })}</g>`;
}

const blob = (points, fill) => `<polygon points="${points}" fill="${fill}" stroke="${fill}" stroke-width="12" stroke-linejoin="round"/>`;

function tree(x, y, s, n, c, happy) {
  const pine = `<g opacity="${f(clamp(n * 4 - 1.5))}">${blob("0,-98 18,-62 -18,-62", c.leafLight)}${blob("0,-76 27,-22 -27,-22", c.leafMid)}</g>`;
  const round = `<g opacity="${f(clamp(2.5 - n * 4))}"><circle cy="-52" r="35" fill="${c.leafMid}"/><circle cx="-11" cy="-64" r="14" fill="${c.leafLight}"/></g>`;
  return `<g transform="translate(${x} ${f(y)}) scale(${f(s * 100) / 100})"><rect x="-5" y="-22" width="10" height="26" rx="4" fill="${c.wood}"/>${round}${pine}${happy ? face(0, -40, 0.72, c.mood) : ""}</g>`;
}

function building(x, y, s, i, c, happy) {
  const h = happy ? [78, 96, 70][i % 3] : [74, 104, 60, 88, 112][i % 5], w = happy ? 56 : [46, 40, 56, 44, 40][i % 5];
  const wall = [c.wall, c.pink, c.sunWall][i % 3], roof = [c.accent, c.water, c.roof][i % 3];
  let win = "";
  if (!happy) for (let wy = -h + 14; wy < -16; wy += 22)
    for (const wx of [-w / 4 - 5, w / 4 - 5]) win += `<rect x="${f(wx)}" y="${wy}" width="10" height="12" rx="4" fill="${c.lit}"/>`;
  return `<g transform="translate(${x} ${f(y)}) scale(${f(s * 100) / 100})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h + 6}" rx="8" fill="${wall}"/>${win}<polygon points="${-w / 2},${-h} 0,${-h - 24} ${w / 2},${-h}" fill="${roof}" stroke="${roof}" stroke-width="9" stroke-linejoin="round"/>${happy ? face(0, -h * 0.55, 0.85, c.mood) : ""}</g>`;
}

// [x, size, threshold]. A slot holds a building once t passes its threshold,
// otherwise a tree. Thresholds are shuffled so towns grow evenly.
const BACK = [[30, .7, .5], [92, .8, .2], [158, .72, .78], [226, .82, .35], [292, .7, .62], [356, .8, .12], [420, .74, .85], [482, .7, .42],
  [868, .74, .28], [930, .8, .7], [994, .72, .15], [1056, .82, .55], [1120, .74, .9], [1176, .8, .4]];
const FRONT = [[70, 1.25, .45], [210, 1.1, .75], [350, 1.15, .25], [925, 1.1, .6], [1040, 1.25, .33], [1150, 1.15, .82]];
// Fills the clearing where the landmark will stand, while there is no landmark yet.
const CLEARING = [[528, .7, .66], [676, .78, .48], [742, .84, .3], [808, .76, .58]];
const CLEARING_FRONT = [[775, 1.2, .44]];

function slots(list, yOf, n, t, c, happy = false) {
  return list.map(([x, s, th], i) => {
    const b = clamp((t - th) * 14 + 0.5) * 2 - 1; // tree shrinks away, then the building grows
    return b < 0 ? tree(x, yOf(x) + 4, -b * s, n, c, happy) : building(x, yOf(x) + 4, b * s, i, c, happy);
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

function sunRays(e) {
  const k = clamp(e * 2 - 0.9);
  return k ? `<g opacity="${f(k)}" stroke="#ffd35c" stroke-width="9" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => `<path d="M0 -68V-78" transform="rotate(${i * 30})"/>`).join("")}</g>` : "";
}

function nightcap(e, r) {
  const k = clamp(1.6 - e * 4);
  return k ? `<g opacity="${f(k)}" transform="rotate(-18)"><path d="M${-r * 0.78} ${-r * 0.62}Q0 ${-r * 1.9} ${r * 1.15} ${-r * 0.95}Q${r * 0.7} ${-r} ${r * 0.78} ${-r * 0.62}z" fill="#8fc3ff"/><rect x="${-r * 0.92}" y="${-r * 0.78}" width="${r * 1.84}" height="15" rx="7.5" fill="#fff"/><circle cx="${r * 1.17}" cy="${-r * 0.93}" r="9" fill="#fff"/></g>` : "";
}

const STARS = Array.from({ length: 46 }, (_, i) => [(i * 263) % 1200, (i * 97) % 270, 1 + (i % 3) * 0.6]);
let uid = 0;

export const CROPS = { wide: [0, 0, 1200, 600], card: [300, 50, 720, 550], portrait: [440, 0, 480, 600], strip: [100, 100, 1000, 490], poster: [325, 0, 675, 600] };

export function scene(scores, { crop = "wide", landmark = true, quietLeft = false, label = "", size = "", orbY = 134, align = "YMax" } = {}) {
  const [e, n, t, j, w] = ["e", "n", "t", "j", "w"].map((k) => clamp(scores[k] / 100));
  const id = "sky" + ++uid;
  const tint = (c, k) => mix(c, "#2f2a72", k * (1 - e) ** 1.2);
  // Blending all four lands gives mud, so scores near the middle lean on a fresh green.
  const between = 16 * t * (1 - t) * n * (1 - n);
  const land = (i, k) => tint(mix(mix(mix(LAND.SF[i], LAND.ST[i], t), mix(LAND.NF[i], LAND.NT[i], t), n), ["#d3ecc4", "#aad9a0", "#82bf8c"][i], between * 0.75), k * 0.8);
  const palette = (night) => { const dark = (color, k) => tint(color, k * night); return {
    wall: dark("#fff4e2", .3), shade: dark("#ecd3b4", .32), accent: dark("#ff7f6b", .28), roof: dark("#b46a7c", .32), pink: dark("#ffb3c9", .28), sunWall: dark("#ffdf94", .3),
    dark: dark("#5a4a80", .35), wood: dark("#a87653", .32), leaf: dark(mix("#6fae3f", "#3f9c84", n), .32), leafMid: dark(mix("#86c452", "#55b498", n), .3), leafLight: dark(mix("#a9d96a", "#83d0b3", n), .3),
    lit: mix("#ffe28a", "#9fd4ea", clamp(e * 1.6 - 0.6)), glass: mix("#ffe28a", "#d5f3f5", clamp(e * 1.6 - 0.6)), sun: "#ffd35c", white: dark("#ffffff", .16), water: dark("#6cc5e8", .3),
    mood: { asleep: e < 0.42 },
  }; };
  const c = palette(1), glow = palette(0.4); // the landmark stays brighter at night
  const ridgeFn = ridge(n, quietLeft);
  const cloudColor = mix("#b9b1e6", "#ffffff", clamp(e * 1.3));
  const cl = clamp((0.75 - w) / 0.5);
  const orbR = lerp(46, 54, e);
  const box = CROPS[crop];
  const aria = label ? `role="img" aria-label="${label}"` : `aria-hidden="true"`;
  const code = codeOf(scores);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.join(" ")}" preserveAspectRatio="xMid${align} slice" ${size} ${aria}>
<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${skyTop(e * 100)}"/><stop offset=".3" stop-color="${mix(skyTop(e * 100), mix3(...SKY.low, e), .18)}"/><stop offset="1" stop-color="${mix3(...SKY.low, e)}"/></linearGradient></defs>
<rect width="1200" height="430" fill="url(#${id})"/>
<g fill="#fff" opacity="${f(clamp(1 - e * 1.9))}">${STARS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${f(r)}"/>`).join("")}</g>
<g transform="translate(790 ${orbY})">${sunRays(e)}<circle r="${f(orbR)}" fill="${mix3("#fff3cf", "#ffe3a1", "#ffd35c", e)}"/>${face(0, 2, 1.15, c.mood)}${nightcap(e, orbR)}</g>
${[[655, 180, .9], [975, 135, 1.05], [1085, 205, .8], [500, 235, .62], [330, 165, .8]].map(([x, y, s], i) => cloud(x, y, s, cloudColor, clamp(cl * 1.6 - i * 0.12) * 0.94, c.mood.asleep)).join("")}
<path d="${area(ridgeFn)}" fill="${land(0, .55)}"/>
${n > 0.5 ? PEAKS.slice(0, 5).filter(([x]) => !quietLeft || x > 600).map((p) => snowcap(p, ridgeFn, c.white, clamp((n - .5) * 3))).join("") : ""}
<path d="${area(midY)}" fill="${land(1, .55)}"/>
${slots(landmark ? BACK : BACK.concat(CLEARING), midY, n, t, c)}
<path d="${area(nearY)}" fill="${land(2, .55)}"/>
${path(j, { water: c.water, road: tint("#fff0d6", .34), dash: tint("#e6c79c", .34) })}
${landmark ? `<g transform="translate(745 500) scale(1.12)"><ellipse cy="3" rx="92" ry="9" fill="${land(2, .8)}"/>${LANDMARKS[code](glow)}</g>` : ""}
${slots(landmark ? FRONT : FRONT.concat(CLEARING_FRONT), (x) => nearY(x) + 22, n, t, c, true)}
</svg>`;
}
