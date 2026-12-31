import en from "./lang/en.js";
import id from "./lang/id.js";

export const LANGS = { en, id };
const KEY = "sp.lang";

// A saved choice wins. Otherwise follow the browser ("in" is the old code for Indonesian).
function initial() {
  try { const saved = localStorage.getItem(KEY); if (Object.hasOwn(LANGS, saved)) return saved; } catch { /* storage blocked */ }
  return /^(id|in)\b/i.test(globalThis.navigator?.language ?? "") ? "id" : "en";
}

export let lang = initial();
export const t = () => LANGS[lang];
export function setLang(next) {
  lang = next;
  try { localStorage.setItem(KEY, next); } catch { /* storage blocked */ }
}
