// Five scales, each a line with "neutral" in the middle. The words for them live in js/lang. A score of 100 is fully the `hi` pole, 0 is fully the `lo` pole.
export const AXES = [
  { id: "e", hi: "E", lo: "I", tie: "I" },
  { id: "n", hi: "N", lo: "S", tie: "N" },
  { id: "t", hi: "T", lo: "F", tie: "F" },
  { id: "j", hi: "J", lo: "P", tie: "P" },
  { id: "w", hi: "-A", lo: "-T", tie: "-A" }, // confidence: added to the type (INFJ-T), never changes the animal
];

// [axis, direction], in the same order as `questions` in js/lang. Direction 1 means agreeing moves you toward `hi`.
// Every page of five has one statement per scale. Each scale has four of each direction.
export const QUESTIONS = [
  ["e", 1], ["n", 1], ["t", -1], ["j", 1], ["w", -1],

  ["n", -1], ["e", -1], ["j", -1], ["w", 1], ["t", 1],

  ["t", 1], ["j", -1], ["e", 1], ["n", 1], ["w", 1],

  ["w", -1], ["n", -1], ["t", -1], ["e", -1], ["j", 1],

  ["j", 1], ["e", 1], ["w", -1], ["t", 1], ["n", 1],

  ["n", -1], ["w", 1], ["j", -1], ["t", -1], ["e", -1],

  ["t", 1], ["n", 1], ["e", 1], ["w", 1], ["j", -1],

  ["e", -1], ["j", 1], ["w", -1], ["n", -1], ["t", -1],
].map(([axis, dir], i) => ({ id: i, axis, dir }));

export const PER_PAGE = 5;

export const SCALE = [-3, -2, -1, 0, 1, 2, 3];
