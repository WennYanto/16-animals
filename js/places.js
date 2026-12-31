// The four lands. Names and descriptions live in js/lang.
export const FAMILIES = [
  { id: "NT", codes: ["INTJ", "INTP", "ENTJ", "ENTP"] },
  { id: "NF", codes: ["INFJ", "INFP", "ENFJ", "ENFP"] },
  { id: "ST", codes: ["ISTJ", "ISTP", "ESTJ", "ESTP"] },
  { id: "SF", codes: ["ISFJ", "ISFP", "ESFJ", "ESFP"] },
];

export const CODES = FAMILIES.flatMap((family) => family.codes);
