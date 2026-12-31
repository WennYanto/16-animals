// One landmark per place. Each stands on y=0, is roughly 160 units tall and
// takes its colors from the scene, so it darkens at night with everything else.
const r = (x, y, w, h, fill, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${rx}"/>`;
const p = (points, fill) => `<polygon points="${points}" fill="${fill}"/>`;
const o = (cx, cy, rad, fill) => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${fill}"/>`;
const d = (path, fill) => `<path d="${path}" fill="${fill}"/>`;
const l = (path, stroke, w = 4) => `<path d="${path}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const arch = (x, y, w, h, fill) => d(`M${x} ${y}v${-(h - w / 2)}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}z`, fill);

export const LANDMARKS = {
  INTJ: (c) => // observatory
    r(-50, -66, 100, 66, c.wall) + r(-58, -74, 116, 10, c.dark) + d("M-50 -74a50 50 0 0 1 100 0z", c.accent) +
    p("2,-122 18,-120 24,-74 4,-74", c.dark) + p("8,-104 44,-142 54,-132 18,-94", c.white) +
    arch(-10, 0, 20, 34, c.dark) + r(-38, -48, 12, 16, c.lit) + r(26, -48, 12, 16, c.lit),

  INTP: (c) => // windmill
    p("-34,0 34,0 21,-100 -21,-100", c.wall) + d("M-25 -100a25 24 0 0 1 50 0z", c.roof) + arch(-9, 0, 18, 30, c.dark) +
    r(-6, -62, 12, 14, c.lit) +
    `<g transform="translate(0 -104) rotate(24)">${times(4, (i) => `<g transform="rotate(${i * 90})">${r(-2, -70, 4, 70, c.wood)}${r(2, -68, 15, 48, c.white)}</g>`)}</g>` + o(0, -104, 6, c.dark),

  ENTJ: (c) => // viaduct with a train
    r(-100, -88, 200, 14, c.shade) + times(4, (i) => d(`M${-100 + i * 50} 0v-78h50v78h-9v-38a16 16 0 0 0 -32 0v38z`, c.wall)) +
    r(-62, -114, 48, 24, c.accent, 4) + r(-10, -114, 48, 24, c.accent, 4) + d("M42 -90v-24h20q16 6 18 24z", c.accent) +
    times(3, (i) => r(-57 + i * 14, -108, 9, 9, c.lit)) + times(3, (i) => r(-5 + i * 14, -108, 9, 9, c.lit)) + r(50, -108, 12, 9, c.lit),

  ENTP: (c) => // signpost
    r(-5, -150, 10, 150, c.wood) + p("-4,-146 52,-146 66,-133 52,-120 -4,-120", c.accent) + p("4,-114 -54,-114 -68,-101 -54,-88 4,-88", c.wall) +
    p("-4,-82 40,-82 54,-69 40,-56 -4,-56", c.sun) + p("4,-50 -34,-50 -46,-39 -34,-28 4,-28", c.water) + o(0, -154, 8, c.dark),

  INFJ: (c) => // lighthouse
    p("6,-140 150,-176 150,-104", c.sun).replace("/>", ' opacity=".28"/>') + p("-6,-140 -150,-176 -150,-104", c.sun).replace("/>", ' opacity=".28"/>') +
    p("-28,0 28,0 17,-120 -17,-120", c.wall) + p("-25,-30 25,-30 22,-60 -22,-60", c.accent) + p("-20,-88 20,-88 17.5,-114 -17.5,-114", c.accent) +
    r(-24, -126, 48, 7, c.dark) + r(-13, -150, 26, 25, c.lit) + p("-18,-150 18,-150 0,-170", c.dark) + arch(-8, 0, 16, 24, c.dark),

  INFP: (c) => // treehouse
    p("-13,0 13,0 9,-70 -9,-70", c.wood) + o(-42, -104, 36, c.leaf) + o(42, -106, 36, c.leaf) + o(0, -138, 42, c.leaf) + o(-14, -148, 20, c.leafLight) +
    r(-42, -70, 84, 8, c.wood) + r(-28, -108, 56, 38, c.wall) + p("-36,-108 36,-108 0,-136", c.accent) + r(-18, -98, 14, 16, c.lit) + arch(6, -70, 14, 26, c.dark) +
    l("M20 -62V0M34 -62V0", c.wall, 3) + times(5, (i) => l(`M20 ${-52 + i * 11}H34`, c.wall, 3)),

  ENFJ: (c) => // campfire and tents
    p("-100,0 -20,0 -60,-66", c.accent) + p("-72,0 -48,0 -60,-42", c.dark) + p("40,0 104,0 72,-54", c.wall) + p("62,0 82,0 72,-34", c.dark) +
    d("M10 -4c-24 -4 -26 -28 -10 -44c0 10 6 12 8 6c2 -12 -2 -20 6 -32c4 18 24 28 20 50c-2 14 -12 20 -24 20z", c.sun) +
    d("M11 -4c-12 -2 -12 -16 -2 -26c6 10 14 12 12 20c-2 5 -6 6 -10 6z", c.accent) + l("M-12 0L32 -8M32 0L-12 -8", c.wood, 7),

  ENFP: (c) => // kites over a hill
    d("M-96 2Q0 -58 96 2z", c.leafLight) + l("M-8 -28C-30 -70 -20 -110 -56 -148", c.white, 2) + l("M10 -28C30 -70 10 -110 50 -172", c.white, 2) +
    p("-56,-186 -34,-160 -56,-122 -78,-160", c.accent) + p("-56,-186 -56,-122 -78,-160", c.sun) + p("52,-214 78,-184 50,-144 26,-184", c.water) + p("52,-214 50,-144 26,-184", c.white) +
    o(-8, -50, 7, c.wood) + p("-16,-26 0,-26 -4,-44 -12,-44", c.accent) + o(12, -50, 7, c.wood) + p("4,-26 20,-26 16,-44 8,-44", c.dark),

  ISTJ: (c) => // clocktower
    r(-27, -128, 54, 128, c.wall) + r(-34, -10, 68, 10, c.shade) + r(-32, -134, 64, 8, c.dark) + p("-28,-134 28,-134 0,-176", c.roof) +
    o(0, -102, 19, c.dark) + o(0, -102, 15, c.lit) + l("M0 -102V-112M0 -102H7", c.dark, 3) + r(-13, -70, 8, 18, c.lit) + r(5, -70, 8, 18, c.lit) + arch(-10, 0, 20, 34, c.dark),

  ISTP: (c) => // boathouse
    d("M-110 0q110 -16 220 0v10h-220z", c.water) + times(4, (i) => r(-52 + i * 30, -26, 6, 28, c.wood)) + r(-60, -32, 104, 8, c.wood) + r(-52, -78, 88, 46, c.accent) +
    p("-62,-78 46,-78 28,-112 -44,-112", c.dark) + r(-40, -66, 20, 18, c.lit) + r(-6, -68, 30, 36, c.dark) + d("M52 -8h52q-8 18 -20 18h-14q-14 0 -18 -18z", c.wall) + l("M78 -8V-26", c.wood, 3),

  ESTJ: (c) => // town hall
    r(-74, -62, 148, 62, c.wall) + p("-46,-62 46,-62 0,-98", c.accent) + r(-80, -8, 160, 8, c.shade) + times(4, (i) => r(-40 + i * 23, -60, 10, 52, c.white)) +
    r(-68, -48, 12, 24, c.lit) + r(56, -48, 12, 24, c.lit) + r(-7, -40, 14, 32, c.dark) + l("M0 -96V-150", c.dark, 4) + p("2,-150 42,-139 2,-126", c.sun),

  ESTP: (c) => // market stalls
    [[-62, c.accent], [4, c.water], [64, c.sun]].map(([x, color], k) => {
      const h = k === 1 ? 92 : 72;
      return r(x - 26, -h, 4, h, c.wood) + r(x + 22, -h, 4, h, c.wood) + r(x - 28, -32, 56, 32, c.wood) + times(4, (i) => o(x - 18 + i * 12, -36, 6, i % 2 ? c.accent : c.leafLight)) +
        times(4, (i) => d(`M${x - 32 + i * 16} ${-h - 16}h16v22a8 8 0 0 1 -16 0z`, i % 2 ? c.white : color));
    }).join(""),

  ISFJ: (c) => // cottage
    r(28, -112, 14, 40, c.roof) + o(38, -126, 8, c.white).replace("/>", ' opacity=".6"/>') + o(48, -144, 12, c.white).replace("/>", ' opacity=".45"/>') +
    r(-56, -56, 112, 56, c.wall) + p("-70,-54 70,-54 40,-100 -40,-100", c.accent) + r(-42, -42, 24, 22, c.lit) + r(20, -42, 24, 22, c.lit) + l("M-30 -42V-20M32 -42V-20", c.wall, 3) +
    arch(-10, 0, 20, 38, c.dark) + times(5, (i) => o(-60 + i * 9, -5, 7, i % 2 ? c.leafLight : c.leaf)) + times(5, (i) => o(26 + i * 9, -5, 7, i % 2 ? c.leaf : c.leafLight)),

  ISFP: (c) => // glasshouse
    d("M-64 0v-54q0 -58 64 -58t64 58v54z", c.lit).replace("/>", ' opacity=".8"/>') + o(-36, -22, 17, c.leaf) + o(-22, -42, 14, c.leafLight) + o(34, -24, 18, c.leaf) + o(40, -46, 11, c.accent) + o(-42, -44, 6, c.accent) + o(20, -10, 9, c.leafLight) +
    l("M-64 0V-54Q-64 -112 0 -112T64 -54V0M-34 0V-100M34 0V-100M-64 -54H64", c.white, 4) + r(-12, -44, 24, 44, c.white) + r(-7, -38, 14, 34, c.lit) + r(-70, -5, 140, 6, c.wood),

  ESFJ: (c) => // orchard and a long table
    [[-66, 1], [66, 1], [0, 1.15]].map(([x, s]) => `<g transform="translate(${x} -4) scale(${s})">${r(-5, -48, 10, 48, c.wood)}${o(0, -78, 40, c.leaf)}${o(-12, -88, 20, c.leafLight)}${[[-22, -66], [6, -58], [24, -80], [2, -98], [-20, -94]].map(([a, b]) => o(a, b, 6, c.accent)).join("")}</g>`).join("") +
    r(-56, -26, 112, 8, c.white) + l("M-46 -18V2M46 -18V2", c.wood, 5) + times(4, (i) => o(-36 + i * 24, -31, 5, i % 2 ? c.sun : c.accent)),

  ESFP: (c) => // ferris wheel
    l("M0 -92L-42 0M0 -92L42 0", c.dark, 7) + `<circle cy="-92" r="66" fill="none" stroke="${c.white}" stroke-width="6"/>` +
    times(4, (i) => { const a = (i * Math.PI) / 4 + 0.2, x = Math.round(66 * Math.cos(a)), y = Math.round(66 * Math.sin(a)); return l(`M${-x} ${-92 - y}L${x} ${-92 + y}`, c.white, 2); }) +
    times(8, (i) => { const a = (i * Math.PI) / 4 + 0.2, x = Math.round(66 * Math.cos(a)), y = Math.round(-92 + 66 * Math.sin(a)); return d(`M${x - 11} ${y}h22v5a11 11 0 0 1 -22 0z`, [c.accent, c.sun, c.water][i % 3]); }) + o(0, -92, 9, c.sun),
};
