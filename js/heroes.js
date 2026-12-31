// Personality stickers: one friendly object per type, saying what that type is
// like. They are our own drawings and do not show any Marvel character.
// Each is centered on x=0 and sits between y=-280 and y=-95.
import { face } from "./face.js";

const r = (x, y, w, h, fill, rx = 8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${rx}"/>`;
const o = (cx, cy, rad, fill) => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${fill}"/>`;
const el = (cx, cy, rx, ry, fill) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const d = (path, fill) => `<path d="${path}" fill="${fill}"/>`;
const l = (path, stroke, w = 4) => `<path d="${path}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const p = (points, fill, w = 8) => `<polygon points="${points}" fill="${fill}" stroke="${fill}" stroke-width="${w}" stroke-linejoin="round"/>`;
const fade = (opacity, inner) => `<g opacity="${opacity}">${inner}</g>`;
const both = (inner) => `${inner}<g transform="scale(-1 1)">${inner}</g>`;
const at = (x, y, s, inner, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${inner}</g>`;
const ring = (n, fn) => Array.from({ length: n }, (_, i) => fn(i, (360 / n) * i)).join("");
const STAR = "M0 -10L2.9 -4 9.5 -3.1 4.8 1.5 5.9 8.1 0 5 -5.9 8.1 -4.8 1.5 -9.5 -3.1 -2.9 -4z";
const star = (x, y, s, fill) => at(x, y, s, `<path d="${STAR}" fill="${fill}" stroke="${fill}" stroke-width="3" stroke-linejoin="round"/>`);
const heart = (x, y, s, fill) => at(x, y, s, d("M0 9C-20 -5 -12 -19 0 -9C12 -19 20 -5 0 9z", fill));

const C = { ink: "#35285c", sun: "#ffd35c", amber: "#f7b23b", pink: "#ff9dba", rose: "#f26d8f", mint: "#7fd6b4", teal: "#3f9c94", sky: "#8fd6f2", blue: "#5f8fe0", lilac: "#b7a6f0", plum: "#7a62c4", cream: "#fff4e2", white: "#ffffff", peach: "#ffb38a", coral: "#ff8a6b", silver: "#d9dfec", steel: "#8d97b5", brown: "#a87653" };

const arm = (side, angle, sleeve, glove) =>
  `<g transform="translate(${side * 34} -100) rotate(${-side * angle})">${r(-11, -6, 22, 52, sleeve, 11)}${o(0, 47, 13, glove)}</g>`;
const body = ({ suit, trim, boots = trim, glove = trim, arms = [30, 30], badge = "" }) =>
  both(r(6, -46, 25, 46, suit, 12) + r(3, -19, 31, 19, boots, 10)) + r(-40, -116, 80, 82, suit, 30) + r(-40, -56, 80, 11, trim, 5) + badge +
  arm(-1, arms[0], suit, glove) + arm(1, arms[1], suit, glove);
const cape = (color) => d("M-34 -114C-72 -74 -90 -34 -92 -8Q-70 4 -46 -6Q-23 6 0 -4Q23 6 46 -6Q70 4 92 -8C90 -34 72 -74 34 -114z", color);
const smile = face(0, -156, 1.7);

export const STICKERS = {
  INTJ: () => // thinks ahead
    both(p("44,-212 72,-246 76,-196", "#6f5cb0")) + el(0, -166, 82, 68, "#6f5cb0") + both(o(33, -162, 38, C.cream)) + both(l("M4 -196Q34 -218 64 -200", "#5a4a94", 7)) + face(0, -160, 1.9) .replace("M-6 5q6 8 12 0", "M0 4l-4 6h8z") + p("0,-150 -7,-141 7,-141", C.amber, 5),

  INTP: () => // solves puzzles
    r(-70, -226, 140, 124, C.peach, 26) + o(0, -234, 24, C.peach) + o(80, -166, 22, C.peach) + o(-70, -166, 20, C.coral) + fade(.4, r(-56, -216, 48, 12, C.white, 6)) + smile,

  ENTJ: () => // finds the way
    r(-14, -250, 28, 22, C.amber, 8) + o(0, -165, 76, C.amber) + o(0, -165, 63, C.cream) + ring(4, (_, a) => `<g transform="rotate(${a} 0 -165)">${r(-3, -224, 6, 13, C.ink, 3)}</g>`) + p("0,-212 9,-190 -9,-190", C.rose, 5) + smile,

  ENTP: () => // full of ideas
    ring(7, (i) => `<g transform="rotate(${-78 + i * 26} 0 -172)">${r(-4, -278, 8, 20, C.amber, 4)}</g>`) + o(0, -174, 72, "#ffe58c") + r(-32, -118, 64, 13, C.steel, 6) + r(-26, -108, 52, 11, C.silver, 5) + fade(.7, d("M-52 -196Q-42 -226 -16 -232Q-30 -216 -38 -190z", C.white)) + smile,

  INFJ: () => // quiet light
    o(0, -166, 74, "#ffefb8") + d("M-74 -166A74 74 0 0 1 20 -237A92 92 0 0 0 -38 -103A74 74 0 0 1 -74 -166z", "#ffdf85") + smile + star(66, -232, 1.1, C.sun),

  INFP: () => // daydreams
    o(-50, -150, 40, "#e8f3ff") + o(50, -150, 40, "#e8f3ff") + o(-28, -194, 42, "#e8f3ff") + o(30, -200, 46, "#e8f3ff") + r(-78, -168, 156, 58, "#e8f3ff", 29) + face(0, -152, 1.7) +
    fade(.95, l("M-104 -226A34 34 0 0 1 -48 -254", C.rose, 6) + l("M-96 -222A26 26 0 0 1 -52 -244", C.sun, 6) + l("M-88 -218A18 18 0 0 1 -56 -234", C.mint, 6)) + heart(92, -210, 1, C.pink),

  ENFJ: () => // warm
    ring(12, (_, a) => `<g transform="rotate(${a} 0 -166)">${p("-11,-236 11,-236 0,-258", a % 60 ? C.amber : C.peach, 7)}</g>`) + o(0, -166, 70, C.sun) + smile,

  ENFP: () => // full of joy
    p("-58,-206 58,-206 34,-112 -34,-112", C.sky, 22) + r(-72, -224, 144, 24, C.plum, 12) + [[-46, -240, C.rose], [-18, -254, C.sun], [14, -246, C.mint], [44, -256, C.peach], [70, -238, C.lilac], [-74, -252, C.sun], [94, -262, C.rose]].map(([x, y, c], i) => (i % 2 ? o(x, y, 7, c) : at(x, y, 1, r(-6, -6, 12, 12, c, 3), 25))).join("") + l("M-30 -236Q-44 -262 -30 -276M30 -236Q42 -258 28 -274", C.rose, 5) + smile,

  ISTJ: () => // always on time
    both(at(46, -232, 1, d("M-26 8A26 26 0 0 1 26 8z", C.rose), 32)) + l("M0 -240V-252", C.ink, 7) + o(0, -166, 75, C.rose) + o(0, -166, 61, C.cream) + ring(12, (i, a) => `<g transform="rotate(${a} 0 -166)">${r(-2, -223, 4, i % 3 ? 5 : 10, C.ink, 2)}</g>`) + l("M0 -188V-206M0 -188L14 -194", C.ink, 5) + smile,

  ISTP: () => // fixes things
    l("M-34 -214V-236Q-34 -246 -24 -246H24Q34 -246 34 -236V-214", C.ink, 10) + r(-82, -218, 164, 112, C.coral, 20) + r(-82, -200, 164, 10, "#d9654a", 3) + both(r(48, -206, 16, 22, C.sun, 5)) + face(0, -152, 1.7),

  ESTJ: () => // gets everyone moving
    o(-10, -164, 70, C.mint) + p("0,-226 84,-226 84,-188 40,-188", C.mint, 16) + r(76, -236, 20, 58, C.teal, 8) + o(-52, -218, 11, C.teal) + face(-10, -154, 1.7) + l("M108 -224L124 -232M110 -206H128M108 -188L124 -180", C.coral, 6),

  ESTP: () => // acts fast
    both(p("58,-146 84,-108 58,-112", C.coral, 10)) + d("M0 -272C54 -240 74 -190 66 -112Q0 -96 -66 -112C-74 -190 -54 -240 0 -272z", C.silver) + d("M0 -272C28 -256 47 -234 57 -208Q0 -192 -57 -208C-47 -234 -28 -256 0 -272z", C.coral) + smile,

  ISFJ: () => // takes care of people
    l("M-70 -196Q-116 -190 -106 -152Q-98 -130 -66 -138", C.sky, 14) + d("M62 -140Q92 -148 90 -196L112 -206Q116 -140 66 -112z", C.sky) + el(0, -162, 80, 60, C.sky) + el(0, -214, 46, 14, C.blue) + o(0, -234, 11, C.rose) + [-46, 0, 46].map((x) => at(x, -192, 1, ring(5, (_, a) => `<g transform="rotate(${a})">${o(0, -5, 4, C.white)}</g>`) + o(0, 0, 3, C.sun))).join("") + smile + fade(.8, l("M108 -222Q100 -234 110 -244Q118 -254 110 -264", C.white, 6)),

  ISFP: () => // creative
    d("M-8 -236C-66 -236 -88 -196 -82 -154C-76 -110 -34 -102 4 -104C30 -106 24 -118 44 -120C74 -122 88 -146 82 -176C74 -216 42 -236 -8 -236z", "#e7b98c") + [[-54, -194, C.rose], [-24, -214, C.sun], [12, -216, C.mint], [46, -200, C.sky], [62, -168, C.plum]].map(([x, y, c]) => o(x, y, 11, c)).join("") + smile,

  ESFJ: () => // sweet and generous
    p("-60,-168 60,-168 44,-108 -44,-108", C.peach, 14) + [-34, -12, 12, 34].map((x) => l(`M${x * 1.3} -170L${x} -106`, "#f79a6d", 4)).join("") + r(-82, -198, 164, 38, C.cream, 19) + r(-60, -226, 120, 38, C.cream, 19) + r(-34, -250, 68, 34, C.cream, 17) + o(0, -260, 13, C.rose) + [[-52, -184, C.sky], [-30, -210, C.rose], [30, -214, C.mint], [58, -182, C.plum], [2, -236, C.sun]].map(([x, y, c], i) => at(x, y, 1, r(-7, -2.5, 14, 5, c, 2.5), i * 40)).join("") + face(0, -146, 1.5),

  ESFP: () => // life of the party
    l("M0 -240V-262", C.steel, 5) + o(0, -166, 74, C.lilac) + `<g fill="none" stroke="#fff" stroke-width="3" opacity=".55"><ellipse cy="-166" rx="26" ry="74"/><ellipse cy="-166" rx="54" ry="74"/><path d="M-74 -166H74M-64 -202H64M-64 -130H64"/></g>` + [[-40, -212, C.sky], [14, -216, C.pink], [44, -184, C.sun], [-62, -178, C.mint]].map(([x, y, c]) => r(x - 9, y - 8, 18, 15, c, 4)).join("") + el(0, -152, 50, 26, C.lilac) + smile + star(-92, -226, 1.1, C.sun) + star(-104, -176, .7, C.pink) + star(98, -214, .8, C.sun),
};

/* ---------- comic backgrounds ---------- */

const BG = { NT: ["#cdc7f7", "#dcd8fb"], NF: ["#b3e6d3", "#c8eee0"], ST: ["#ffd2ab", "#ffe0c5"], SF: ["#ffc9d8", "#ffdbe5"], none: ["#cbe6fb", "#dcf0fd"] };
const familyId = (code) => code[1] === "N" ? "N" + code[2] : "S" + code[2];
export const teamColor = (code) => BG[familyId(code)][0];
const f = (v) => Math.round(v * 10) / 10;

function backdrop(bg, w, h, cx, cy) {
  const [base, light] = BG[bg], R = w + h;
  let rays = "", dots = "";
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2, b = a + Math.PI / 14;
    rays += `M${cx} ${cy}L${f(cx + R * Math.cos(a))} ${f(cy + R * Math.sin(a))}L${f(cx + R * Math.cos(b))} ${f(cy + R * Math.sin(b))}z`;
  }
  for (let y = 0; y < 7; y++) for (let x = 0; x < 16; x++) {
    const rad = 7 - y * 0.95 - x * 0.2;
    if (rad > 0.8) dots += `<circle cx="${f(w - x * 24 - (y % 2) * 12)}" cy="${y * 21}" r="${f(rad)}"/>`;
  }
  return `<rect width="${w}" height="${h}" fill="${base}"/><path d="${rays}" fill="${light}"/><g fill="#fff" opacity=".75">${dots}</g>`;
}

const draw = (art, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
const svg = (box, inner, { label = "", size = "" } = {}) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box.join(" ")}" preserveAspectRatio="xMidYMax slice" ${size} ${label ? `role="img" aria-label="${label}"` : `aria-hidden="true"`}>${inner}</svg>`;

// The name in fat comic letters under the sticker, one word per line.
function comicName(name) {
  const words = name.split(" "), size = Math.min(words.length > 1 ? 58 : 74, 480 / Math.max(...words.map((w) => w.length)));
  return `<g transform="rotate(-4 0 -40)" font-family="Fredoka, sans-serif" font-weight="700" font-size="${f(size)}" text-anchor="middle" fill="#fff" stroke="#35285c" stroke-width="14" stroke-linejoin="round" paint-order="stroke">${words.map((w, i) => `<text y="${words.length > 1 ? -62 + i * 50 : -20}">${w}</text>`).join("")}</g>`;
}

// box: [width, height]. cast: [[code, x, y, scale, name?], ...]. The first one gets the rays.
export function stage(box, cast, options = {}) {
  const [code, x, y, s] = cast[0];
  return svg(box, backdrop(familyId(code), ...box, options.cx ?? x, y - 150 * s) + cast.map(([c, cx, cy, k, name]) =>
    draw((name ? "" : `<ellipse cy="-84" rx="58" ry="8" fill="#35285c" opacity=".16"/>`) + STICKERS[c]() + (name ? comicName(name) : ""), cx, cy, k)).join(""), options);
}

// A hidden figure for the test page. The glow grows with every answer (energy 0 to 1).
export function mystery(box, x, y, s, energy) {
  const dark = "#4a3d78";
  const rays = ring(20, (i, a) => (i < Math.round(energy * 20) ? `<path d="M0 -146V${-164 - (i % 2) * 14}" transform="rotate(${a + 9})"/>` : ""));
  const badge = `<text y="-62" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" font-size="32" fill="${C.sun}">?</text>`;
  return svg(box, backdrop("none", ...box, x, y - 150 * s) + draw(
    `<g transform="translate(0 -142)" stroke="${C.amber}" stroke-width="10" stroke-linecap="round">${rays}</g>` + fade(f(0.25 + energy * 0.6), o(0, -142, 136, "#fff6cf")) +
    cape("#3d3168") + body({ suit: dark, trim: "#5c4d92", badge }) + o(0, -166, 74, dark) + face(0, -156, 1.7, { ink: "#ffffff" }), x, y, s));
}
