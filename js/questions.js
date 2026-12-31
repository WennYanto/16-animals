// Five scales. The words for them live in js/lang. A score of 100 is fully the `hi` pole, 0 is fully the `lo` pole.
export const AXES = [
  { id: "e", hi: "E", lo: "I" },
  { id: "n", hi: "N", lo: "S" },
  { id: "t", hi: "T", lo: "F" },
  { id: "j", hi: "J", lo: "P" },
  { id: "w", hi: "", lo: "" }, // changes the weather, adds no letter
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
