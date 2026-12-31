// One little character per place. Each stands on y=0, is roughly 160 units tall
// and takes its colors from the scene, so it gets darker at night like the rest.
import { face } from "./face.js";

const r = (x, y, w, h, fill, rx = 5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${rx}"/>`;
const p = (points, fill, round = 6) => `<polygon points="${points}" fill="${fill}" stroke="${fill}" stroke-width="${round}" stroke-linejoin="round"/>`;
const o = (cx, cy, rad, fill) => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${fill}"/>`;
const d = (path, fill) => `<path d="${path}" fill="${fill}"/>`;
const l = (path, stroke, w = 4) => `<path d="${path}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const fade = (opacity, inner) => `<g opacity="${opacity}">${inner}</g>`;
const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const flower = (x, y, petal, mid) => times(5, (i) => o(Math.round(x + 5 * Math.cos(i * 1.257)), Math.round(y + 5 * Math.sin(i * 1.257)), 4, petal)) + o(x, y, 3, mid);
const heart = (x, y, s, fill) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 6C-14 -4 -8 -14 0 -7C8 -14 14 -4 0 6z" fill="${fill}"/>`;

export const LANDMARKS = {
  INTJ: (c) => // star tower
    d("M-52 -76a52 52 0 0 1 104 0z", c.accent) + `<g transform="rotate(38 14 -104)">${r(2, -152, 24, 58, c.white, 8)}${r(-1, -156, 30, 12, c.sun, 6)}</g>` +
    r(-50, -72, 100, 74, c.wall, 16) + r(-58, -82, 116, 15, c.dark, 7) + face(0, -40, 1.1) + p("-44,-146 -40,-137 -31,-137 -38,-131 -35,-122 -44,-127 -53,-122 -50,-131 -57,-137 -48,-137", c.sun, 3),

  INTP: (c) => // windmill
    p("-36,0 36,0 25,-96 -25,-96", c.wall, 10) + d("M-32 -96a32 30 0 0 1 64 0z", c.accent) +
    `<g transform="translate(0 -108) rotate(45)">${times(4, (i) => `<g transform="rotate(${i * 90})">${r(-2.5, -62, 5, 62, c.wood, 2)}${r(1, -62, 19, 42, c.white, 6)}</g>`)}</g>` + o(0, -108, 8, c.sun) + face(0, -42, 0.98),

  ENTJ: (c) => // a happy train on a bridge
    times(4, (i) => d(`M${-104 + i * 52} 0v-62h52v62h-9v-22a17 17 0 0 0 -34 0v22z`, c.wall)) + r(-108, -72, 216, 14, c.shade, 6) +
    r(-100, -112, 56, 36, c.water, 9) + r(-92, -104, 16, 14, c.lit, 4) + r(-68, -104, 16, 14, c.lit, 4) + r(-46, -84, 14, 5, c.dark, 2) +
    r(30, -146, 14, 24, c.dark, 4) + fade(.75, o(38, -160, 9, c.white) + o(26, -174, 12, c.white)) + r(-34, -128, 92, 52, c.accent, 18) + face(14, -104, 0.95) + times(5, (i) => o(-88 + i * 34, -75, 8, c.dark)),

  ENTP: (c) => // signpost
    r(-6, -160, 12, 160, c.wood, 5) + p("-46,-152 46,-152 64,-128 46,-104 -46,-104", c.accent) + face(2, -132, 0.95) +
    p("40,-88 -40,-88 -56,-75 -40,-62 40,-62", c.sun) + p("-28,-48 28,-48 42,-37 28,-26 -28,-26", c.water) + o(0, -164, 9, c.sun) + flower(-20, -4, c.white, c.sun) + flower(24, -4, c.pink, c.sun),

  INFJ: (c) => // lighthouse
    fade(.35, p("10,-146 150,-180 150,-112", c.sun) + p("-10,-146 -150,-180 -150,-112", c.sun)) +
    p("-40,0 40,0 27,-116 -27,-116", c.wall, 10) + p("-40,0 40,0 37.5,-24 -37.5,-24", c.accent, 9) + p("-29,-96 29,-96 27,-116 -27,-116", c.accent, 9) +
    r(-36, -130, 72, 11, c.dark, 5) + r(-18, -158, 36, 29, c.lit, 6) + d("M-25 -156a25 23 0 0 1 50 0z", c.accent) + o(0, -181, 5, c.sun) + face(0, -66, 1.02),

  INFP: (c) => // treehouse
    p("-13,0 13,0 9,-66 -9,-66", c.wood) + o(-52, -106, 38, c.leaf) + o(52, -108, 38, c.leaf) + o(0, -146, 48, c.leaf) + o(-18, -160, 22, c.leafLight) + o(58, -118, 14, c.leafLight) +
    r(-50, -66, 100, 10, c.wood) + r(-38, -114, 76, 50, c.wall, 10) + p("-44,-114 44,-114 0,-144", c.accent, 9) + face(0, -92, 0.95) +
    l("M22 -54V0M38 -54V0", c.wall, 3) + times(4, (i) => l(`M22 ${-44 + i * 12}H38`, c.wall, 3)) + heart(0, -122, 0.8, c.pink),

  ENFJ: (c) => // campfire and tents
    p("-112,0 -52,0 -82,-58", c.water, 8) + p("-91,0 -73,0 -82,-34", c.dark, 4) + p("56,0 116,0 86,-58", c.pink, 8) + p("77,0 95,0 86,-34", c.dark, 4) +
    d("M0 -6c-44 -2 -46 -46 -24 -72c2 12 8 16 13 11c-1 -24 4 -46 22 -62c-1 26 30 40 33 76c2 30 -16 48 -44 47z", c.accent) +
    d("M2 -8c-30 -1 -32 -34 -14 -52c6 10 12 6 16 -10c14 16 26 26 24 42c-2 14 -12 20 -26 20z", c.sun) + face(2, -36, 0.8) + l("M-30 0L34 -9M34 0L-30 -9", c.wood, 9),

  ENFP: (c) => // kites over a hill
    d("M-100 3Q0 -58 100 3z", c.leafLight) + l("M-14 -36C-34 -66 -26 -94 -46 -112", c.white, 2.5) + l("M14 -36C44 -70 30 -110 62 -138", c.white, 2.5) +
    p("-46,-206 -8,-164 -46,-112 -84,-164", c.accent, 9) + face(-46, -168, 0.9) + p("62,-194 86,-168 62,-136 38,-168", c.sun, 7) + face(62, -171, 0.56) +
    times(3, (i) => heart(-50 + (i % 2) * 12, -96 + i * 15, 0.65, c.pink)) + flower(-52, -16, c.white, c.sun) + flower(50, -17, c.pink, c.sun) +
    o(-14, -48, 9, c.wall) + r(-22, -40, 16, 20, c.water, 7) + o(14, -48, 9, c.wall) + r(6, -40, 16, 20, c.pink, 7),

  ISTJ: (c) => // clock tower
    r(-34, -140, 68, 142, c.wall, 12) + r(-42, -10, 84, 12, c.shade) + p("-36,-142 36,-142 0,-178", c.accent, 9) + r(-41, -146, 82, 11, c.dark) + o(0, -182, 6, c.sun) +
    o(0, -108, 25, c.dark) + o(0, -108, 20, c.lit) + l("M0 -108V-121M0 -108H9", c.dark, 4) + face(0, -54, 1.1),

  ISTP: (c) => // boat house
    d("M-114 0q114 -16 228 0v10h-228z", c.water) + times(4, (i) => r(-54 + i * 30, -26, 8, 28, c.wood, 3)) + r(-64, -34, 114, 11, c.wood) + r(-54, -88, 94, 56, c.accent, 12) +
    p("-60,-88 46,-88 28,-116 -42,-116", c.dark, 9) + face(-7, -62, 1.1) + d("M52 -10h58q-8 20 -20 20h-18q-14 0 -20 -20z", c.wall) + l("M80 -10V-44", c.wood, 4) + p("84,-42 102,-18 84,-18", c.white, 4),

  ESTJ: (c) => // town hall
    r(-80, -68, 160, 70, c.wall, 10) + p("-52,-70 52,-70 0,-106", c.accent, 9) + r(-88, -10, 176, 12, c.shade) + times(4, (i) => r([-70, -50, 40, 60][i], -62, 11, 52, c.white, 5)) +
    face(0, -42, 1.1) + l("M0 -106V-158", c.dark, 4) + p("4,-156 40,-145 4,-133", c.sun, 5) + heart(0, -82, 1, c.white),

  ESTP: (c) => // market stall
    r(-68, -96, 7, 96, c.wood, 3) + r(61, -96, 7, 96, c.wood, 3) + times(8, (i) => o(-53 + i * 15, -54, 10, [c.accent, c.sun, c.leafLight][i % 3])) + r(-74, -50, 148, 52, c.wood, 10) + r(-66, -43, 132, 38, c.wall, 8) + face(0, -28, 1) +
    times(6, (i) => d(`M${-84 + i * 28} -118h28v28a14 14 0 0 1 -28 0z`, i % 2 ? c.white : c.pink)) + r(-86, -126, 172, 14, c.accent, 7),

  ISFJ: (c) => // cozy cottage
    r(28, -126, 18, 44, c.roof) + fade(.7, heart(38, -142, 1.1, c.white) + heart(52, -164, 1.5, c.white)) + r(-60, -62, 120, 64, c.wall, 14) + p("-68,-60 68,-60 38,-104 -38,-104", c.accent, 12) +
    face(0, -34, 1.2) + times(3, (i) => flower(-62 + i * 13, -5, i % 2 ? c.sun : c.pink, c.white)) + times(3, (i) => flower(38 + i * 13, -5, i % 2 ? c.sun : c.pink, c.white)),

  ISFP: (c) => // greenhouse
    fade(.85, d("M-70 0v-56q0 -64 70 -64t70 64v56z", c.glass)) + o(-46, -20, 18, c.leaf) + o(-38, -42, 13, c.leafLight) + o(46, -20, 18, c.leaf) + o(38, -42, 13, c.leafLight) + flower(-50, -50, c.pink, c.sun) + flower(50, -50, c.accent, c.sun) + flower(-54, -22, c.white, c.sun) + flower(54, -22, c.pink, c.sun) +
    l("M-70 0V-56Q-70 -120 0 -120T70 -56V0M-70 -62H70M0 -120V-62", c.white, 5) + r(-28, -52, 56, 54, c.white, 14) + face(0, -28, 0.92) + r(-78, -6, 156, 9, c.wood) + heart(0, -130, 1.2, c.pink),

  ESFJ: (c) => // fruit garden
    [-72, 72].map((x) => `<g transform="translate(${x} 0) scale(.8)">${r(-6, -46, 12, 48, c.wood)}${o(0, -76, 40, c.leaf)}${o(-12, -88, 18, c.leafLight)}${[[-22, -62], [16, -56], [22, -86]].map(([a, b]) => o(a, b, 7, c.accent)).join("")}</g>`).join("") +
    r(-9, -56, 18, 58, c.wood) + o(0, -100, 54, c.leafMid) + o(-20, -122, 20, c.leafLight) + [[-38, -84], [40, -92], [18, -138], [-32, -128], [0, -62]].map(([a, b]) => o(a, b, 8, c.accent)).join("") + face(0, -98, 1.15) +
    p("16,-24 52,-24 47,0 21,0", c.wood) + times(3, (i) => o(24 + i * 10, -27, 7, i % 2 ? c.sun : c.accent)),

  ESFP: (c) => // fun fair
    l("M0 -96L-44 0M0 -96L44 0", c.dark, 8) + `<circle cy="-96" r="70" fill="none" stroke="${c.white}" stroke-width="7"/>` +
    times(4, (i) => { const a = (i * Math.PI) / 4 + 0.2, x = Math.round(70 * Math.cos(a)), y = Math.round(70 * Math.sin(a)); return l(`M${-x} ${-96 - y}L${x} ${-96 + y}`, c.white, 3); }) +
    times(8, (i) => { const a = (i * Math.PI) / 4 + 0.2, x = Math.round(70 * Math.cos(a)), y = Math.round(-96 + 70 * Math.sin(a)); return d(`M${x - 13} ${y - 2}h26v5a13 13 0 0 1 -26 0z`, [c.accent, c.sun, c.water, c.pink][i % 4]); }) + o(0, -96, 33, c.sun) + face(0, -99, 0.98),
};
