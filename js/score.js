import { AXES, QUESTIONS } from "./questions.js";

const IDS = AXES.map((a) => a.id);

// answers: { [questionId]: -3..3 }. Unanswered statements count as neutral,
// so a half-finished test still gives a valid score.
export function score(answers) {
  const sum = {}, max = {};
  for (const id of IDS) sum[id] = max[id] = 0;
  for (const q of QUESTIONS) {
    sum[q.axis] += (answers[q.id] ?? 0) * q.dir;
    max[q.axis] += 3;
  }
  return Object.fromEntries(IDS.map((id) => [id, Math.round(50 + (50 * sum[id]) / max[id])]));
}

// An exact 50 has to land somewhere. Ties go to I, N, F and P, the rule the MBTI used
// when its scores were simple sums. The result page says when a scale is this close.
export const letter = (axis, value) => (value > 50 ? axis.hi : value < 50 ? axis.lo : axis.tie);

export function codeOf(scores) {
  return AXES.slice(0, 4).map((a) => letter(a, scores[a.id])).join("");
}

// The type with its confidence letter, such as INFJ-T.
export const fullCodeOf = (scores) => codeOf(scores) + letter(AXES[4], scores.w);

export function scoresOf(code, strength = 100) {
  const out = { w: 78 };
  AXES.slice(0, 4).forEach((a, i) => {
    out[a.id] = code[i] === a.hi ? strength : 100 - strength;
  });
  return out;
}

export function encode(scores) {
  return IDS.map((id) => scores[id]).join("-");
}

export function decode(str) {
  const parts = String(str).split("-");
  if (parts.length !== IDS.length || !parts.every((p) => /^\d{1,3}$/.test(p) && +p <= 100)) return null;
  return Object.fromEntries(IDS.map((id, i) => [id, +parts[i]]));
}

export function flip(code, index) {
  const a = AXES[index];
  const other = code[index] === a.hi ? a.lo : a.hi;
  return code.slice(0, index) + other + code.slice(index + 1);
}

// Four-letter scales within 6 points of the middle, closest first.
export function closeCalls(scores) {
  return AXES.slice(0, 4)
    .map((axis, index) => ({ axis, index, gap: Math.abs(scores[axis.id] - 50) }))
    .filter((c) => c.gap <= 6)
    .sort((a, b) => a.gap - b.gap);
}
