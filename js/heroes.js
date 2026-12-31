// An original team of sixteen little heroes. Each one has an everyday object or
// a piece of sky for a head. They stand on (0, 0) and are about 270 units tall.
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

export const HEROES = {
  INTJ: () => cape(C.plum) + body({ suit: "#5a4a94", trim: C.sun, badge: star(0, -84, 1.5, C.sun) }) + // night owl with a star map
    both(p("44,-212 72,-246 76,-196", "#6f5cb0")) + el(0, -166, 82, 68, "#6f5cb0") + both(o(33, -162, 38, C.cream)) + both(l("M4 -196Q34 -218 64 -200", "#5a4a94", 7)) + face(0, -160, 1.9) .replace("M-6 5q6 8 12 0", "M0 4l-4 6h8z") + p("0,-150 -7,-141 7,-141", C.amber, 5) +
    at(88, -72, 1, r(-9, -34, 40, 48, C.cream, 6) + star(4, -20, .5, C.amber) + star(20, -4, .5, C.amber) + l("M4 -20L20 -4", C.lilac, 2.5), 10),

  INTP: () => cape(C.sky) + body({ suit: C.blue, trim: C.cream, badge: `<text y="-66" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" font-size="34" fill="#fff4e2">?</text>` }) + // puzzle piece
    r(-70, -226, 140, 124, C.mint, 26) + o(0, -234, 24, C.mint) + o(80, -166, 22, C.mint) + o(-70, -166, 20, C.teal) + fade(.4, r(-56, -216, 48, 12, C.white, 6)) + smile,

  ENTJ: () => cape(C.coral) + body({ suit: C.ink, trim: C.sun, arms: [30, 70], badge: p("0,-96 7,-82 0,-68 -7,-82", C.coral, 4) }) + // compass
    r(-14, -250, 28, 22, C.amber, 8) + o(0, -165, 76, C.amber) + o(0, -165, 63, C.cream) + ring(4, (_, a) => `<g transform="rotate(${a} 0 -165)">${r(-3, -224, 6, 13, C.ink, 3)}</g>`) + p("0,-212 9,-190 -9,-190", C.rose, 5) + smile +
    at(86, -84, 1, l("M0 10V-62", C.brown, 6) + d("M3 -62Q24 -74 44 -60V-30Q24 -44 3 -32z", C.coral)),

  ENTP: () => cape(C.sun) + body({ suit: C.teal, trim: C.sun, arms: [30, 110], badge: d("M5 -100L-13 -78H-1L-6 -64L13 -86H1z", C.sun) }) + // light bulb
    ring(7, (i) => `<g transform="rotate(${-78 + i * 26} 0 -172)">${r(-4, -278, 8, 20, C.amber, 4)}</g>`) + o(0, -174, 72, "#ffe58c") + r(-32, -118, 64, 13, C.steel, 6) + r(-26, -108, 52, 11, C.silver, 5) + fade(.7, d("M-52 -196Q-42 -226 -16 -232Q-30 -216 -38 -190z", C.white)) + smile,

  INFJ: () => cape("#4c4a8f") + body({ suit: C.lilac, trim: C.ink, arms: [30, 64], badge: heart(0, -82, 1.3, C.cream) }) + // moon with a lantern
    o(0, -166, 74, "#ffefb8") + d("M-74 -166A74 74 0 0 1 20 -237A92 92 0 0 0 -38 -103A74 74 0 0 1 -74 -166z", "#ffdf85") + smile + star(66, -232, 1.1, C.sun) +
    at(86, -72, 1, l("M-12 -8Q0 -28 12 -8", C.ink, 4) + fade(.4, o(0, 12, 36, C.sun)) + r(-17, -8, 34, 40, C.sun, 9) + r(-20, -11, 40, 9, C.ink, 4) + r(-20, 26, 40, 9, C.ink, 4)),

  INFP: () => cape(C.pink) + body({ suit: C.lilac, trim: C.pink, badge: star(0, -84, 1.4, C.cream) }) + // dream cloud
    o(-50, -150, 40, "#e8f3ff") + o(50, -150, 40, "#e8f3ff") + o(-28, -194, 42, "#e8f3ff") + o(30, -200, 46, "#e8f3ff") + r(-78, -168, 156, 58, "#e8f3ff", 29) + face(0, -152, 1.7) +
    fade(.95, l("M-104 -226A34 34 0 0 1 -48 -254", C.rose, 6) + l("M-96 -222A26 26 0 0 1 -52 -244", C.sun, 6) + l("M-88 -218A18 18 0 0 1 -56 -234", C.mint, 6)) + heart(92, -210, 1, C.pink),

  ENFJ: () => cape(C.coral) + body({ suit: C.sun, trim: C.coral, arms: [78, 78], badge: heart(0, -82, 1.4, C.coral) }) + // sun with open arms
    ring(12, (_, a) => `<g transform="rotate(${a} 0 -166)">${p("-11,-236 11,-236 0,-258", a % 60 ? C.amber : C.peach, 7)}</g>`) + o(0, -166, 70, C.sun) + smile,

  ENFP: () => cape(C.mint) + body({ suit: C.rose, trim: C.sun, arms: [120, 70], badge: star(0, -84, 1.5, C.sun) }) + // party popper
    p("-58,-206 58,-206 34,-112 -34,-112", C.sky, 22) + r(-72, -224, 144, 24, C.plum, 12) + [[-46, -240, C.rose], [-18, -254, C.sun], [14, -246, C.mint], [44, -256, C.peach], [70, -238, C.lilac], [-74, -252, C.sun], [94, -262, C.rose]].map(([x, y, c], i) => (i % 2 ? o(x, y, 7, c) : at(x, y, 1, r(-6, -6, 12, 12, c, 3), 25))).join("") + l("M-30 -236Q-44 -262 -30 -276M30 -236Q42 -258 28 -274", C.rose, 5) + smile,

  ISTJ: () => cape(C.blue) + body({ suit: C.steel, trim: C.ink, badge: l("M-12 -84L-3 -74L14 -96", C.cream, 7) }) + // alarm clock
    both(at(46, -232, 1, d("M-26 8A26 26 0 0 1 26 8z", C.rose), 32)) + l("M0 -240V-252", C.ink, 7) + o(0, -166, 75, C.rose) + o(0, -166, 61, C.cream) + ring(12, (i, a) => `<g transform="rotate(${a} 0 -166)">${r(-2, -223, 4, i % 3 ? 5 : 10, C.ink, 2)}</g>`) + l("M0 -188V-206M0 -188L14 -194", C.ink, 5) + smile,

  ISTP: () => cape(C.steel) + body({ suit: "#4d6a8f", trim: C.amber, arms: [30, 62], badge: at(0, -84, 1, ring(6, (_, a) => `<g transform="rotate(${a})">${r(-4, -15, 8, 9, C.amber, 2)}</g>`) + o(0, 0, 10, C.amber) + o(0, 0, 4, "#4d6a8f")) }) + // toolbox
    l("M-34 -214V-236Q-34 -246 -24 -246H24Q34 -246 34 -236V-214", C.ink, 10) + r(-82, -218, 164, 112, C.coral, 20) + r(-82, -200, 164, 10, "#d9654a", 3) + both(r(48, -206, 16, 22, C.sun, 5)) + face(0, -152, 1.7) +
    at(90, -76, 1, r(-6, -44, 12, 66, C.silver, 5) + d("M-18 -72V-54A18 18 0 0 0 18 -54V-72L8 -58H-8z", C.silver), 18),

  ESTJ: () => cape(C.sun) + body({ suit: C.blue, trim: C.white, arms: [30, 74], badge: r(-15, -100, 30, 34, C.cream, 5) + l("M-8 -90H8M-8 -82H8M-8 -74H2", C.blue, 3) }) + // whistle
    o(-10, -164, 70, C.mint) + p("0,-226 84,-226 84,-188 40,-188", C.mint, 16) + r(76, -236, 20, 58, C.teal, 8) + o(-52, -218, 11, C.teal) + face(-10, -154, 1.7) + l("M108 -224L124 -232M110 -206H128M108 -188L124 -180", C.coral, 6),

  ESTP: () => cape(C.rose) + both(p("8,-2 32,-2 20,18", C.amber, 5)) + body({ suit: C.ink, trim: C.coral, arms: [70, 100], badge: d("M5 -100L-13 -78H-1L-6 -64L13 -86H1z", C.coral) }) + // rocket on skates
    both(p("58,-146 84,-108 58,-112", C.coral, 10)) + d("M0 -272C54 -240 74 -190 66 -112Q0 -96 -66 -112C-74 -190 -54 -240 0 -272z", C.silver) + d("M0 -272C28 -256 47 -234 57 -208Q0 -192 -57 -208C-47 -234 -28 -256 0 -272z", C.coral) + smile,

  ISFJ: () => cape(C.pink) + body({ suit: C.mint, trim: C.cream, badge: heart(0, -82, 1.4, C.rose) }) + // teapot
    l("M-70 -196Q-116 -190 -106 -152Q-98 -130 -66 -138", C.sky, 14) + d("M62 -140Q92 -148 90 -196L112 -206Q116 -140 66 -112z", C.sky) + el(0, -162, 80, 60, C.sky) + el(0, -214, 46, 14, C.blue) + o(0, -234, 11, C.rose) + [-46, 0, 46].map((x) => at(x, -192, 1, ring(5, (_, a) => `<g transform="rotate(${a})">${o(0, -5, 4, C.white)}</g>`) + o(0, 0, 3, C.sun))).join("") + smile + fade(.8, l("M108 -222Q100 -234 110 -244Q118 -254 110 -264", C.white, 6)),

  ISFP: () => cape(C.lilac) + body({ suit: C.cream, trim: C.plum, arms: [30, 66], badge: [[-16, -92, C.rose], [6, -98, C.sun], [18, -78, C.mint], [-6, -74, C.blue]].map(([x, y, c]) => o(x, y, 7, c)).join("") }) + // paint palette
    d("M-8 -236C-66 -236 -88 -196 -82 -154C-76 -110 -34 -102 4 -104C30 -106 24 -118 44 -120C74 -122 88 -146 82 -176C74 -216 42 -236 -8 -236z", "#e7b98c") + [[-54, -194, C.rose], [-24, -214, C.sun], [12, -216, C.mint], [46, -200, C.sky], [62, -168, C.plum]].map(([x, y, c]) => o(x, y, 11, c)).join("") + smile +
    at(88, -74, 1, r(-5, -46, 10, 66, C.brown, 5) + r(-7, -56, 14, 14, C.silver, 3) + d("M-9 -56Q-12 -76 0 -90Q12 -76 9 -56z", C.rose), 14),

  ESFJ: () => cape(C.sun) + body({ suit: C.pink, trim: C.white, arms: [66, 66], badge: heart(0, -82, 1.4, C.white) }) + // cupcake
    p("-60,-168 60,-168 44,-108 -44,-108", C.peach, 14) + [-34, -12, 12, 34].map((x) => l(`M${x * 1.3} -170L${x} -106`, "#f79a6d", 4)).join("") + r(-82, -198, 164, 38, C.cream, 19) + r(-60, -226, 120, 38, C.cream, 19) + r(-34, -250, 68, 34, C.cream, 17) + o(0, -260, 13, C.rose) + [[-52, -184, C.sky], [-30, -210, C.rose], [30, -214, C.mint], [58, -182, C.plum], [2, -236, C.sun]].map(([x, y, c], i) => at(x, y, 1, r(-7, -2.5, 14, 5, c, 2.5), i * 40)).join("") + face(0, -146, 1.5),

  ESFP: () => cape(C.plum) + body({ suit: C.rose, trim: C.sun, arms: [30, 100], badge: star(0, -84, 1.5, C.sun) }) + // disco ball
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

const draw = (art, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="2" rx="86" ry="11" fill="#35285c" opacity=".18"/>${art}</g>`;
const svg = (box, inner, { label = "", size = "" } = {}) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box.join(" ")}" preserveAspectRatio="xMidYMax slice" ${size} ${label ? `role="img" aria-label="${label}"` : `aria-hidden="true"`}>${inner}</svg>`;

// box: [width, height]. cast: [[code, x, y, scale], ...]. The first hero gets the rays.
export function stage(box, cast, options = {}) {
  const [code, x, y, s] = cast[0];
  return svg(box, backdrop(familyId(code), ...box, options.cx ?? x, y - 150 * s) + cast.map(([c, ...pos]) => draw(HEROES[c](), ...pos)).join(""), options);
}

// A masked stranger for the test page. The glow grows with every answer (energy 0 to 1).
export function mystery(box, x, y, s, energy) {
  const dark = "#4a3d78";
  const rays = ring(20, (i, a) => (i < Math.round(energy * 20) ? `<path d="M0 -146V${-164 - (i % 2) * 14}" transform="rotate(${a + 9})"/>` : ""));
  const badge = `<text y="-62" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" font-size="32" fill="${C.sun}">?</text>`;
  return svg(box, backdrop("none", ...box, x, y - 150 * s) + draw(
    `<g transform="translate(0 -142)" stroke="${C.amber}" stroke-width="10" stroke-linecap="round">${rays}</g>` + fade(f(0.25 + energy * 0.6), o(0, -142, 136, "#fff6cf")) +
    cape("#3d3168") + body({ suit: dark, trim: "#5c4d92", badge }) + o(0, -166, 74, dark) + face(0, -156, 1.7, { ink: "#ffffff" }), x, y, s));
}
