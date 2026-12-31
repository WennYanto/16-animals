// Sixteen little animals, all drawn for this site. Each one sits on (0, 0) and
// is about 270 units tall.
import { face } from "./face.js";

const r = (x, y, w, h, fill, rx = 8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${rx}"/>`;
const o = (cx, cy, rad, fill) => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${fill}"/>`;
const el = (cx, cy, rx, ry, fill) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const d = (path, fill) => `<path d="${path}" fill="${fill}"/>`;
const l = (path, stroke, w = 4) => `<path d="${path}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const p = (points, fill, w = 10) => `<polygon points="${points}" fill="${fill}" stroke="${fill}" stroke-width="${w}" stroke-linejoin="round"/>`;
const both = (inner) => `${inner}<g transform="scale(-1 1)">${inner}</g>`;
const at = (x, y, rot, inner) => `<g transform="translate(${x} ${y}) rotate(${rot})">${inner}</g>`;
const ring = (n, fn) => Array.from({ length: n }, (_, i) => fn(i, (360 / n) * i)).join("");
const heart = (x, y, s, fill) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 9C-20 -5 -12 -19 0 -9C12 -19 20 -5 0 9z" fill="${fill}"/>`;
const flower = (x, y, petal, mid) => at(x, y, 0, ring(5, (_, a) => `<g transform="rotate(${a})">${o(0, -8, 7, petal)}</g>`) + o(0, 0, 5, mid));

const INK = "#3b2a5c", CREAM = "#fff4e2", WHITE = "#ffffff", PINK = "#ff9dba", ROSE = "#f26d8f", SUN = "#ffd35c", AMBER = "#f7a83b";

// The shared sitting body. `arm` turns the arms outward, in degrees.
const sit = (fur, belly, { paw = fur, arm = 22 } = {}) =>
  both(el(32, -10, 27, 14, paw)) + el(0, -62, 60, 60, fur) + el(0, -54, 40, 44, belly) + both(at(46, -98, -arm, el(0, 22, 14, 30, fur)));
const head = (fur) => el(0, -168, 84, 68, fur);
const nose = (muzzle, color = INK) => el(0, -143, 32, 21, muzzle) + el(0, -155, 8, 5.5, color);
const look = face(0, -160, 1.75);

export const ANIMALS = {
  INTJ: () => // owl
    both(p("42,-216 70,-252 76,-198", "#6f5cb0")) + sit("#6f5cb0", "#cfc3f3", { paw: AMBER, arm: 8 }) + [[-18, -74], [0, -74], [18, -74], [-9, -56], [9, -56], [0, -38]].map(([x, y]) => l(`M${x - 6} ${y}q6 7 12 0`, "#6f5cb0", 4)).join("") +
    head("#6f5cb0") + both(o(34, -164, 40, CREAM)) + both(l("M6 -204Q36 -226 66 -206", "#55458f", 8)) + face(0, -164, 2).replace("M-6 5q6 8 12 0", "") + p("0,-138 -8,-152 8,-152", AMBER, 6),

  INTP: () => // octopus
    [[-78, -14, -34], [-42, -2, -14], [42, -2, 14], [78, -14, 34]].map(([x, y, k]) => l(`M${x * 0.45} -110Q${x * 1.05} -70 ${x} ${y - 10}q${k * 0.7} 12 ${k} -12`, "#ef7f94", 30)).join("") + l("M0 -100V-16", "#ef7f94", 32) + el(0, -156, 88, 84, "#ff9aa9") +
    [[-46, -214, 9], [-20, -226, 6], [50, -206, 10], [66, -182, 6]].map(([x, y, k]) => o(x, y, k, "#ffc0c8")).join("") + face(0, -148, 1.75) + both(`<circle cx="23" cy="-148" r="19" fill="none" stroke="${INK}" stroke-width="4.5"/>`) + l("M-4 -150Q0 -154 4 -150", INK, 4.5),

  ENTJ: () => // lion
    l("M50 -30Q104 -26 98 -78", "#f5bd58", 12) + o(97, -88, 15, "#d9813a") + sit("#f9cb6c", CREAM) + ring(14, (_, a) => `<g transform="rotate(${a} 0 -168)">${o(0, -248, 25, a % 2 ? "#d9813a" : "#e8944a")}</g>`) + o(0, -168, 82, "#e08a40") + both(o(56, -222, 19, "#f9cb6c") + o(56, -222, 10, PINK)) +
    el(0, -164, 72, 62, "#f9cb6c") + nose(CREAM) + look,

  ENTP: () => // fox
    d("M36 -20C112 -8 134 -76 98 -122C96 -84 66 -72 40 -60z", "#f58a4b") + d("M98 -122C122 -92 118 -62 100 -44C98 -66 92 -78 82 -88Q96 -100 98 -122z", CREAM) + both(p("26,-216 66,-258 76,-192", "#f58a4b", 14) + p("42,-214 63,-238 68,-202", INK, 6)) + sit("#f58a4b", CREAM, { paw: INK }) +
    head("#f58a4b") + d("M-80 -152C-60 -160 -30 -152 0 -166C30 -152 60 -160 80 -152C74 -118 40 -100 0 -100C-40 -100 -74 -118 -80 -152z", CREAM) + el(0, -155, 9, 6, INK) + look,

  INFJ: () => // deer
    both(l("M30 -224Q36 -254 62 -274M38 -246Q24 -256 22 -272M50 -262Q66 -260 76 -250", "#8d5f43", 9)) + both(at(84, -200, 62, el(0, 0, 17, 30, "#c98d63") + el(0, 2, 9, 19, "#ffd0c2"))) + sit("#c98d63", CREAM, { paw: "#8d5f43" }) + head("#c98d63") +
    [[-34, -216], [0, -224], [34, -216], [-16, -204], [18, -204]].map(([x, y]) => o(x, y, 6, CREAM)).join("") + nose(CREAM, "#8d5f43") + look + flower(-58, -212, PINK, SUN),

  INFP: () => // bunny
    at(-34, -218, -8, el(0, -38, 20, 52, "#f5eefc") + el(0, -36, 10, 38, PINK)) + at(34, -218, 10, el(0, -36, 20, 48, "#f5eefc") + el(0, -34, 10, 34, PINK)) + o(62, -34, 20, WHITE) + sit("#f5eefc", WHITE) + head("#f5eefc") + el(0, -155, 7, 5, ROSE) + look + heart(0, -58, 1.8, PINK),

  ENFJ: () => // elephant
    both(el(90, -170, 46, 58, "#8fb0dd") + el(92, -168, 29, 40, "#ffc4d3")) + sit("#8fb0dd", "#c4d8f2") + both(o(20, -6, 4, WHITE) + o(32, -4, 4, WHITE) + o(44, -6, 4, WHITE)) + head("#8fb0dd") + face(0, -170, 1.75).replace("M-6 5q6 8 12 0", "") + l("M0 -148Q-2 -108 26 -106Q48 -106 46 -128", "#7c9fd0", 24) + l("M-8 -136h16M-5 -122h18", "#6a8dbf", 4) + heart(62, -140, 1, ROSE),

  ENFP: () => // puppy
    l("M50 -34Q92 -44 92 -84", CREAM, 18) + l("M112 -92q8 -10 6 -22M116 -68q12 -4 18 -14", WHITE, 5) + sit(CREAM, WHITE) + head(CREAM) + d("M10 -230C60 -236 90 -200 82 -156C60 -136 24 -142 14 -168C8 -190 6 -212 10 -230z", "#e0a772") + both(d("M56 -224C96 -232 118 -180 104 -134C98 -118 80 -120 76 -138C74 -170 66 -196 50 -210z", "#b9774a")) + nose(WHITE) + look + d("M-7 -138h14v10a7 7 0 0 1 -14 0z", ROSE) + l("M-42 -106Q0 -84 42 -106", ROSE, 10) + o(0, -88, 10, SUN),

  ISTJ: () => // turtle
    el(0, -70, 94, 68, "#c78f55") + el(0, -74, 80, 56, "#e0b076") + both(l("M54 -118L42 -82L66 -50M42 -82H20", "#c78f55", 6)) + both(el(48, -10, 28, 15, "#7cc78a")) + el(0, -48, 46, 44, "#f3e2b3") + l("M-38 -58H38M-38 -36H38", "#dcc388", 4) + both(at(56, -88, -40, el(0, 20, 14, 26, "#7cc78a"))) + el(0, -168, 78, 66, "#8fd79b") + [[-34, -218], [-10, -226], [40, -212]].map(([x, y]) => o(x, y, 7, "#7cc78a")).join("") + look,

  ISTP: () => // cat
    l("M48 -26C104 -14 116 -70 88 -84C72 -92 66 -70 80 -66", "#6f7ea8", 17) + both(p("30,-220 68,-252 76,-196", "#8391ba", 14) + p("44,-216 64,-234 68,-206", PINK, 5)) + sit("#8391ba", "#dfe5f4", { paw: WHITE }) + head("#8391ba") + l("M0 -232V-212M-20 -229L-15 -212M20 -229L15 -212", "#5d6a94", 7) + nose("#dfe5f4", ROSE) + look + both(l("M58 -142L98 -150M58 -132L98 -128", WHITE, 4)),

  ESTJ: () => // rooster
    d("M44 -60C80 -150 130 -140 132 -112C108 -112 96 -96 92 -76z", "#3f9c94") + d("M44 -50C96 -112 142 -92 138 -66C116 -72 100 -58 90 -42z", ROSE) + d("M40 -36C92 -66 128 -44 120 -24C100 -32 80 -22 66 -16z", AMBER) + [-26, 0, 26].map((x, i) => o(x, -234 - (i === 1 ? 10 : 0), 21, "#ef5a68")).join("") +
    both(el(26, -8, 24, 11, AMBER)) + el(0, -66, 62, 60, WHITE) + both(at(50, -100, -14, el(0, 26, 17, 36, "#ffe3c4"))) + head(WHITE) + face(0, -166, 1.75).replace("M-6 5q6 8 12 0", "") + both(el(8, -122, 9, 14, "#ef5a68")) + p("-13,-150 13,-150 0,-136", AMBER, 8),

  ESTP: () => // tiger
    l("M50 -26C106 -20 112 -64 94 -98", "#ffa24d", 18) + l("M88 -36l10 14M96 -62l17 4M92 -84l16 -8", INK, 7) + both(o(60, -224, 23, "#ffa24d") + o(60, -224, 12, CREAM)) + sit("#ffa24d", CREAM) + both(l("M58 -74L42 -70M60 -54L44 -52", INK, 7)) + head("#ffa24d") + l("M0 -234V-210M-22 -230L-17 -210M22 -230L17 -210", INK, 8) + both(l("M82 -176L64 -172M83 -156L66 -156", INK, 7)) + nose(CREAM) + look,

  ISFJ: () => // penguin
    both(el(30, -8, 28, 12, AMBER)) + el(0, -70, 68, 68, "#46558f") + el(0, -58, 48, 54, WHITE) + both(at(56, -104, -26, el(0, 28, 15, 38, "#46558f"))) + head("#46558f") + both(el(30, -156, 38, 42, WHITE)) + el(0, -138, 46, 28, WHITE) + face(0, -160, 1.75).replace("M-6 5q6 8 12 0", "") + p("-11,-148 11,-148 0,-137", AMBER, 7) + r(-60, -116, 120, 21, ROSE, 10) + r(22, -108, 22, 48, ROSE, 9) + l("M24 -74h18", WHITE, 5),

  ISFP: () => // butterfly
    both(el(76, -128, 64, 56, "#a78bf0") + el(64, -52, 46, 40, "#ff9dba") + o(92, -138, 23, SUN) + o(108, -100, 10, "#8fd6f2") + o(66, -50, 17, "#8fe0c0")) + both(l("M20 -222Q26 -258 54 -262", INK, 6) + o(58, -262, 9, ROSE)) + el(0, -58, 27, 58, "#7a62c4") + l("M-22 -62H22M-21 -40H21M-15 -20H15", "#cbbdf7", 7) + el(0, -168, 70, 60, "#dccffb") + look,

  ESFJ: () => // bear
    both(o(62, -222, 27, "#b57f5a") + o(62, -222, 14, "#ffcfb5")) + both(el(32, -10, 29, 16, "#b57f5a") + el(34, -9, 14, 8, "#ffcfb5")) + el(0, -64, 66, 62, "#b57f5a") + el(0, -56, 44, 45, "#ecc9a6") + head("#b57f5a") + nose("#ecc9a6") + look + heart(0, -62, 3, ROSE) + both(at(56, -96, 34, el(0, 20, 15, 30, "#a87350"))),

  ESFP: () => // monkey
    l("M50 -24C112 -14 128 -76 98 -88C78 -94 74 -66 92 -66", "#9a664b", 13) + both(o(86, -168, 27, "#9a664b") + o(86, -168, 16, "#ffd3b0")) + sit("#9a664b", "#ffd3b0", { arm: 60 }) + head("#9a664b") + both(el(27, -172, 36, 36, "#ffd3b0")) + el(0, -140, 52, 32, "#ffd3b0") + look + p("-26,-228 26,-228 0,-282", "#8fd6f2", 6) + l("M-17 -240L14 -254M-8 -262L6 -268", WHITE, 6) + o(0, -286, 9, SUN) +
    [[-100, -238, ROSE], [-74, -270, SUN], [78, -262, ROSE], [106, -226, "#7fd6b4"]].map(([x, y, c]) => o(x, y, 7, c)).join(""),
};

/* ---------- backgrounds ---------- */

const BG = { NT: ["#cdc7f7", "#dcd8fb"], NF: ["#b3e6d3", "#c8eee0"], SJ: ["#ffdcae", "#ffe8c8"], SP: ["#ffc9d8", "#ffdbe5"], none: ["#cbe6fb", "#dcf0fd"] };
const teamId = (code) => (code[1] === "N" ? "N" + code[2] : "S" + code[3]);
export const teamColor = (code) => BG[teamId(code)][0];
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

const draw = (art, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="2" rx="88" ry="11" fill="#35285c" opacity=".16"/>${art}</g>`;
const svg = (box, inner, { label = "", size = "" } = {}) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box.join(" ")}" preserveAspectRatio="xMidYMax slice" ${size} ${label ? `role="img" aria-label="${label}"` : `aria-hidden="true"`}>${inner}</svg>`;

// box: [width, height]. cast: [[code, x, y, scale], ...]. The first animal gets the rays.
export function stage(box, cast, options = {}) {
  const [code, x, y, s] = cast[0];
  return svg(box, backdrop(teamId(code), ...box, options.cx ?? x, y - 150 * s) + cast.map(([c, ...pos]) => draw(ANIMALS[c](), ...pos)).join(""), options);
}

// The magic egg on the test page. It wakes up and cracks as you answer (progress 0 to 1).
const CRACKS = ["M-20 -262L-6 -240L-24 -222", "M-6 -240L18 -226L10 -206", "M96 -128L72 -118L80 -98L58 -88", "M-96 -120L-70 -112L-78 -92", "M18 -226L42 -214L38 -196", "M-24 -222L-46 -206L-40 -188", "M-70 -112L-52 -94L-60 -72", "M58 -88L62 -64L44 -52"];
export function mystery(box, x, y, s, progress) {
  const cracks = CRACKS.slice(0, Math.floor(progress * CRACKS.length)).map((c) => l(c, "#8a78c4", 5)).join("");
  const sparkle = ring(16, (i, a) => (i < Math.round(progress * 16) ? `<path d="M0 -150V${-164 - (i % 2) * 12}" transform="rotate(${a + 11})"/>` : ""));
  const egg = `<g transform="translate(0 -134)" stroke="${AMBER}" stroke-width="9" stroke-linecap="round">${sparkle}</g>` + d("M0 -266C62 -266 100 -168 100 -104C100 -38 56 0 0 0C-56 0 -100 -38 -100 -104C-100 -168 -62 -266 0 -266z", "#fff8ea") +
    [[-54, -176, 17, PINK], [44, -188, 13, "#a78bf0"], [66, -46, 16, "#8fe0c0"], [-56, -40, 14, SUN], [4, -34, 10, "#8fd6f2"], [-2, -196, 9, "#8fd6f2"]].map(([cx, cy, k, c]) => o(cx, cy, k, c)).join("") + face(0, -112, 1.9, { asleep: progress < 0.25 }) + cracks;
  return svg(box, backdrop("none", ...box, x, y - 134 * s) + draw(egg, x, y, s));
}
