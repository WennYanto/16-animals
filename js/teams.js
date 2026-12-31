// The four teams. Names and descriptions live in js/lang. N types are grouped by T or F and
// S types by J or P, the same way 16Personalities groups its four Roles.
export const FAMILIES = [
  { id: "NT", codes: ["INTJ", "INTP", "ENTJ", "ENTP"] },
  { id: "NF", codes: ["INFJ", "INFP", "ENFJ", "ENFP"] },
  { id: "SJ", codes: ["ISTJ", "ISFJ", "ESTJ", "ESFJ"] },
  { id: "SP", codes: ["ISTP", "ISFP", "ESTP", "ESFP"] },
];

export const CODES = FAMILIES.flatMap((family) => family.codes);
