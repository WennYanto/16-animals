import { AXES, QUESTIONS, PER_PAGE, SCALE } from "./questions.js";
import { score, codeOf, scoresOf, encode, decode, flip, closeCalls } from "./score.js";
import { FAMILIES, CODES } from "./places.js";
import { t, lang, setLang } from "./i18n.js";
import { face } from "./face.js";
import { scene, skyInk, skyTop } from "./scene.js";

const main = document.querySelector("main");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const narrow = matchMedia("(max-width: 860px)");
const PAGES = QUESTIONS.length / PER_PAGE;

// Private browsing can block storage. The test still works, it just won't resume.
const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem("sp." + key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem("sp." + key, JSON.stringify(value)); } catch { /* not saved */ } },
};

let answers = store.get("answers", {});
let page = store.get("page", 0);
let cleanup = () => {};

const familyOf = (code) => FAMILIES.find((fam) => fam.codes.includes(code));
const axisText = (axis) => t().axes[axis.id];
const pole = (axis, score) => axisText(axis)[score >= 50 ? "hi" : "lo"];
const lower = (text) => text.toLocaleLowerCase(lang);
const placeUrl = (code) => `#/place/${code.toLowerCase()}`;
const sceneLabel = (s) => `${t().ui.landscape}: ${AXES.map((a) => pole(a, s[a.id]).scene).join(", ")}`;

function card(code, note = "", tag = "h3") {
  return `<a class="card fam-${familyOf(code).id}" href="${placeUrl(code)}">
    <span class="card-art">${scene(scoresOf(code), { crop: "card" })}</span>
    <${tag}>${t().places[code].name}</${tag}><span class="code">${code}</span><p>${note || t().places[code].line}</p></a>`;
}

/* ---------- home ---------- */

const mix = { e: 92, n: 86, t: 18, j: 28, w: 58 };

function home() {
  const ui = t().ui;
  const started = Object.keys(answers).length;
  const saved = decode(store.get("result", ""));
  main.innerHTML = `
  <section class="hero">
    <div class="hero-art"></div>
    <div class="wrap"><div class="bubble">
      <h1 tabindex="-1">${ui.heroTitle}</h1>
      <p>${ui.heroText}</p>
      <p class="actions"><a class="btn" href="#/test">${started ? ui.resume : ui.start}</a>${saved ? `<a class="btn quiet" href="#/result/${encode(saved)}">${ui.lastResult}</a>` : ""}</p>
    </div></div>
  </section>
  <section class="mixer"><div class="wrap">
    <div class="mixer-head"><h2>${ui.mixTitle}</h2><p aria-live="polite" class="mixer-name"></p></div>
    <div class="sliders">${AXES.map((a) => `
      <div class="slider"><label for="mix-${a.id}">${axisText(a).name}</label>
        <input type="range" id="mix-${a.id}" min="0" max="100" data-axis="${a.id}">
        <div class="ends"><span>${axisText(a).lo.label}</span><span>${axisText(a).hi.label}</span></div></div>`).join("")}
    </div></div>
  </section>
  <section class="wrap block">
    <h2>${ui.regionsTitle}</h2><p class="lede">${ui.regionsText}</p>
    <div class="regions">${FAMILIES.map((fam) => `
      <article class="region fam-${fam.id}">
        <div class="region-art">${scene({ ...scoresOf(fam.codes[3]), e: 95, w: 60 }, { landmark: false, crop: "strip", orbY: 190 })}</div>
        <h3>${t().families[fam.id][0]}</h3><p>${t().families[fam.id][1]}</p>
        <ul>${fam.codes.map((c) => `<li><a href="${placeUrl(c)}">${t().places[c].name}</a> <span class="code">${c}</span></li>`).join("")}</ul>
      </article>`).join("")}</div>
  </section>
  <section class="wrap block split">
    <h2>${ui.limitsTitle}</h2>
    <div>${ui.limits.map((p) => `<p>${p}</p>`).join("")}<p><a href="#/about">${ui.howLink}</a></p></div>
  </section>`;

  const art = main.querySelector(".hero-art"), hero = main.querySelector(".hero");
  const name = main.querySelector(".mixer-name");
  let last = "";
  const draw = () => {
    art.innerHTML = scene(mix, { crop: narrow.matches ? "portrait" : "wide", quietLeft: true });
    document.documentElement.style.setProperty("--sky-ink", skyInk(mix.e));
    hero.style.background = skyTop(mix.e);
    const code = codeOf(mix);
    if (code !== last) name.innerHTML = `<a href="${placeUrl(code)}">${t().places[code].name}</a> <span class="code">${code}</span>`;
    last = code;
  };
  main.querySelectorAll("input[type=range]").forEach((el) => {
    const axis = AXES.find((a) => a.id === el.dataset.axis);
    const describe = () => el.setAttribute("aria-valuetext", `${Math.max(el.value, 100 - el.value)}% ${pole(axis, +el.value).label}`);
    el.value = mix[axis.id];
    describe();
    el.addEventListener("input", () => { mix[axis.id] = +el.value; describe(); draw(); });
  });
  narrow.addEventListener("change", draw);
  cleanup = () => narrow.removeEventListener("change", draw);
  draw();
}

/* ---------- test ---------- */

// Seven faces, from a big frown to a big smile.
function answerFace(value) {
  const bend = value * 3.2, y = 29 - value * 0.9;
  return `<svg viewBox="0 0 44 44" aria-hidden="true"><circle class="skin" cx="22" cy="22" r="20"/><circle cx="15" cy="19" r="2.6"/><circle cx="29" cy="19" r="2.6"/>${value > 0 ? `<g class="blush"><circle cx="9.5" cy="25" r="2.6"/><circle cx="34.5" cy="25" r="2.6"/></g>` : ""}<path d="M${15 - Math.abs(value) * 0.4} ${y}Q22 ${y + bend} ${29 + Math.abs(value) * 0.4} ${y}"/></svg>`;
}

function test() {
  const ui = t().ui;
  main.innerHTML = `<div class="test">
    <aside class="test-art"><div class="art"></div><p>${ui.soFar}</p></aside>
    <div class="test-main"><h1 tabindex="-1">${ui.testTitle}</h1>
      <p class="hint">${ui.testHint}</p>
      <div class="progress"><div class="progress-track" role="progressbar" aria-label="${ui.progress}" aria-valuemin="0" aria-valuemax="${QUESTIONS.length}"><i></i></div><span></span></div>
      <form novalidate></form></div></div>`;

  const art = main.querySelector(".art"), form = main.querySelector("form");
  let shown = score(answers), frame = 0;

  const drawArt = () => { art.innerHTML = scene(shown, narrow.matches
    ? { landmark: false, crop: "strip", align: "YMid", orbY: 225 }
    : { landmark: false, crop: "portrait" }); };
  const moveTo = (target) => {
    cancelAnimationFrame(frame);
    if (reduceMotion.matches) { shown = target; return drawArt(); }
    const from = { ...shown }, start = performance.now();
    const step = (now) => {
      const k = Math.min(1, Math.max(0, (now - start) / 700)), ease = 1 - (1 - k) ** 3;
      shown = Object.fromEntries(AXES.map((a) => [a.id, from[a.id] + (target[a.id] - from[a.id]) * ease]));
      drawArt();
      if (k < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  };

  const progress = () => {
    const n = Object.keys(answers).length;
    const bar = main.querySelector(".progress-track");
    bar.setAttribute("aria-valuenow", n);
    bar.firstElementChild.style.width = `${(100 * n) / QUESTIONS.length}%`;
    main.querySelector(".progress span").textContent = ui.count(n, QUESTIONS.length);
  };

  const drawPage = () => {
    const list = QUESTIONS.slice(page * PER_PAGE, (page + 1) * PER_PAGE);
    form.innerHTML = list.map((q) => `
      <fieldset data-q="${q.id}"><legend>${t().questions[q.id]}</legend>
        <div class="scale">${SCALE.map((v, i) => `
          <label class="${v < 0 ? "no" : v > 0 ? "yes" : "mid"}" title="${t().scale[i]}">
            <input type="radio" name="q${q.id}" value="${v}" ${answers[q.id] === v ? "checked" : ""}>${answerFace(v)}<span class="sr">${t().scale[i]}</span></label>`).join("")}
        </div><div class="ends" aria-hidden="true"><span>${ui.disagree}</span><span class="picked"></span><span>${ui.agree}</span></div>
      </fieldset>`).join("") + `
      <p class="error" role="alert"></p>
      <div class="actions">${page > 0 ? `<button type="button" class="btn quiet back">${ui.back}</button>` : ""}
        <button class="btn">${page === PAGES - 1 ? ui.finish : ui.next}</button></div>`;
    form.querySelectorAll("fieldset").forEach(showPicked);
    form.querySelector(".back")?.addEventListener("click", () => go(page - 1));
    progress();
  };

  const showPicked = (fs) => {
    const v = answers[fs.dataset.q];
    fs.querySelector(".picked").textContent = v === undefined ? "" : t().scale[SCALE.indexOf(v)];
    fs.classList.toggle("done", v !== undefined);
  };

  const go = (to) => {
    page = to; store.set("page", page); drawPage();
    scrollTo({ top: 0, behavior: "instant" });
    main.querySelector("h1").focus({ preventScroll: true });
  };

  // Move on automatically after a tap or click, but not for arrow keys, which
  // change the value on the way to the one you want.
  let pointer = false;
  form.addEventListener("pointerdown", () => { pointer = true; });
  form.addEventListener("keydown", () => { pointer = false; });

  form.addEventListener("change", (ev) => {
    const fs = ev.target.closest("fieldset");
    const wasNew = answers[fs.dataset.q] === undefined;
    answers[fs.dataset.q] = +ev.target.value;
    store.set("answers", answers);
    fs.classList.remove("missing");
    showPicked(fs); progress(); moveTo(score(answers));
    if (pointer && wasNew) {
      const next = fs.nextElementSibling;
      next?.scrollIntoView({ block: "center", behavior: reduceMotion.matches ? "auto" : "smooth" });
    }
  });

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const missing = [...form.querySelectorAll("fieldset:not(.done)")];
    if (missing.length) {
      missing.forEach((fs) => fs.classList.add("missing"));
      form.querySelector(".error").textContent = ui.missing(missing.length);
      missing[0].scrollIntoView({ block: "center" });
      missing[0].querySelector("input").focus({ preventScroll: true });
      return;
    }
    if (page < PAGES - 1) return go(page + 1);
    const firstGap = QUESTIONS.find((q) => answers[q.id] === undefined);
    if (firstGap) return go(Math.floor(firstGap.id / PER_PAGE));
    const code = encode(score(answers));
    store.set("result", code);
    answers = {}; page = 0;
    store.set("answers", answers); store.set("page", 0);
    location.hash = `#/result/${code}`;
  });

  narrow.addEventListener("change", drawArt);
  cleanup = () => { cancelAnimationFrame(frame); narrow.removeEventListener("change", drawArt); };
  drawArt(); drawPage();
}

/* ---------- result and place pages ---------- */

const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;

function profile(code) {
  const pl = t().places[code], ui = t().ui;
  return `
    <section class="wrap block split"><h2>${ui.about1}</h2><div class="prose">${pl.body.map((b) => `<p>${b}</p>`).join("")}</div></section>
    <section class="wrap block pair"><div class="note-card good"><h2>${ui.good}</h2>${list(pl.good)}</div><div class="note-card careful"><h2>${ui.watch}</h2>${list(pl.watch)}</div>
      <div class="note-card"><h2>${ui.work}</h2><p>${pl.work}</p></div><div class="note-card"><h2>${ui.people}</h2><p>${pl.people}</p></div></section>
    <section class="wrap block"><h2>${ui.neighbors}</h2><p class="lede">${ui.neighborsText}</p>
      <div class="cards">${AXES.slice(0, 4).map((a, i) => {
        const other = flip(code, i);
        return card(other, axisText(a)[other[i] === a.hi ? "hi" : "lo"].text);
      }).join("")}</div></section>`;
}

function result(raw) {
  const scores = decode(raw);
  if (!scores) return notFound(t().ui.badLink, t().ui.badLinkText);
  const code = codeOf(scores), pl = t().places[code], ui = t().ui;
  const mine = store.get("result", "") === encode(scores);
  const close = closeCalls(scores);

  main.innerHTML = `
  <section class="place-head fam-${familyOf(code).id}">
    <div class="place-art">${scene(scores, { crop: narrow.matches ? "card" : "wide", orbY: narrow.matches ? 222 : 190, label: sceneLabel(scores) })}</div>
    <div class="wrap place-title"><p>${mine ? ui.mine : ui.shared}</p>
      <h1 tabindex="-1">${pl.name}</h1><p class="line">${pl.line}</p>
      <p class="meta"><span class="code">${code}</span> ${ui.meta(scores.w >= 50, t().families[familyOf(code).id][0])}</p>
      <p class="actions">${mine
        ? `<button class="btn copy">${ui.copy}</button><button class="btn quiet save">${ui.save}</button><a class="btn quiet" href="#/test">${ui.retake}</a>`
        : `<a class="btn" href="#/test">${ui.findOwn}</a>`}</p><p class="status" role="status"></p></div>
  </section>
  <section class="wrap block split"><div><h2>${mine ? ui.scoresTitle : ui.sharedScoresTitle}</h2><p class="lede">${ui.scoresText}</p></div>
    <div class="bars">${AXES.map((a) => {
      const v = scores[a.id], hi = v >= 50, side = pole(a, v), pct = hi ? v : 100 - v;
      return `<div class="bar"><h3>${axisText(a).name} <b>${v === 50 ? ui.middle : `${pct}% ${lower(side.label)}`}</b></h3>
        <div class="bar-track"><i style="left:${Math.min(v, 50)}%;width:${Math.abs(v - 50)}%"></i><u style="left:${v}%"></u></div>
        <div class="ends"><span>${axisText(a).lo.label}</span><span>${axisText(a).hi.label}</span></div><p>${side.text}</p></div>`;
    }).join("")}
    ${close.length ? `<p class="note">${close.map(({ axis, index }) => ui.close(lower(axisText(axis).name), `<a href="${placeUrl(flip(code, index))}">${t().places[flip(code, index)].name}</a>`)).join(" ")}</p>` : ""}</div>
  </section>${profile(code)}`;

  const status = main.querySelector(".status");
  main.querySelector(".copy")?.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(location.href); status.textContent = ui.copied; }
    catch { status.textContent = ui.copyFail; }
  });
  main.querySelector(".save")?.addEventListener("click", async () => {
    try { await savePostcard(scores, code); status.textContent = ui.saved; }
    catch { status.textContent = ui.saveFail; }
  });
}

async function savePostcard(scores, code) {
  const W = 1080, H = 1350, artH = 960, pl = t().places[code];
  const svg = scene(scores, { crop: "poster", size: `width="${W}" height="${artH}"` });
  const img = new Image();
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  await img.decode();
  await Promise.all([document.fonts.load("600 96px 'Fredoka'"), document.fonts.load("400 38px 'Nunito'")]);
  const canvas = Object.assign(document.createElement("canvas"), { width: W, height: H });
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#35285c"; ctx.fillRect(0, 0, W, H);
  ctx.drawImage(img, 0, 0, W, artH);
  ctx.fillStyle = "#fff"; let size = 104;
  do ctx.font = `600 ${size}px 'Fredoka'`; while (ctx.measureText(pl.name).width > W - 144 && (size -= 4) > 40);
  ctx.fillText(pl.name, 72, 1092);
  ctx.font = "400 38px 'Nunito'";
  let line = "", y = 1160;
  for (const word of pl.line.split(" ")) {
    if (ctx.measureText(line + word).width > W - 144) { ctx.fillText(line, 72, y); line = ""; y += 50; }
    line += word + " ";
  }
  ctx.fillText(line, 72, y);
  ctx.fillStyle = "#ffc83d"; ctx.font = "600 36px 'Fredoka'";
  ctx.fillText(`${code}, Sixteen Places`, 72, 1290);
  const blob = await new Promise((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no(new Error("no image"))), "image/png"));
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `${pl.name.toLowerCase().replaceAll(" ", "-")}.png` });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

function place(slug) {
  const code = String(slug).toUpperCase(), ui = t().ui;
  if (!CODES.includes(code)) return notFound(ui.noPlace, ui.noPlaceText);
  const pl = t().places[code];
  const s = scoresOf(code);
  main.innerHTML = `<section class="place-head fam-${familyOf(code).id}">
    <div class="place-art">${scene(s, { crop: narrow.matches ? "card" : "wide", orbY: narrow.matches ? 222 : 190, label: sceneLabel(s) })}</div>
    <div class="wrap place-title"><h1 tabindex="-1">${pl.name}</h1><p class="line">${pl.line}</p>
    <p class="meta"><span class="code">${code}</span> ${AXES.slice(0, 4).map((a, i) => lower(axisText(a)[code[i] === a.hi ? "hi" : "lo"].label)).join(", ")}</p>
    <p class="actions"><a class="btn" href="#/test">${ui.isItYou}</a></p></div></section>${profile(code)}`;
}

/* ---------- list, about, not found ---------- */

function places() {
  main.innerHTML = `<div class="wrap page"><h1 tabindex="-1">${t().ui.allPlaces}</h1>
    ${FAMILIES.map((fam) => `<section class="block fam-${fam.id}"><h2>${t().families[fam.id][0]}</h2><p class="lede">${t().families[fam.id][1]}</p>
      <div class="cards">${fam.codes.map((c) => card(c)).join("")}</div></section>`).join("")}</div>`;
}

function about() {
  const ui = t().ui, sec = ui.aboutSections;
  const text = ([title, paragraphs]) => `<section class="block split"><h2>${title}</h2><div class="prose">${paragraphs.map((p) => `<p>${p}</p>`).join("")}</div></section>`;
  main.innerHTML = `<div class="wrap page"><h1 tabindex="-1">${ui.about}</h1>
    ${text(sec.scales)}
    <section class="block"><h2>${sec.reading}</h2>
      <div class="table"><table><thead><tr>${sec.head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>
      ${AXES.map((a) => `<tr><th>${axisText(a).name}</th><td>${axisText(a).feature}</td>${["hi", "lo"].map((k) => `<td><b>${axisText(a)[k].label}</b>${a[k] ? ` (${a[k]})` : ""}: ${axisText(a)[k].scene}</td>`).join("")}</tr>`).join("")}
      </tbody></table></div></section>
    ${text(sec.limits)}${text(sec.privacy)}${text(sec.credits)}</div>`;
}

function notFound(title = t().ui.lost, text = t().ui.lostText) {
  main.innerHTML = `<div class="wrap page"><svg class="lost-face" viewBox="-60 -60 120 120" aria-hidden="true"><circle r="54" fill="#ffd35c"/>${face(0, -2, 1.5)}</svg><h1 tabindex="-1">${title}</h1><p class="lede">${text}</p><p class="actions"><a class="btn" href="#/test">${t().ui.start}</a><a class="btn quiet" href="#/places">${t().ui.seeAll}</a></p></div>`;
}

/* ---------- router ---------- */

const ROUTES = { "": home, test, result, place, places, about };
let first = true;

// Everything outside <main>: header, footer and the page's own metadata.
function shell() {
  const ui = t().ui;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = ui[el.dataset.t]; });
  document.querySelector("header nav").setAttribute("aria-label", ui.nav);
  document.querySelector(".langs").setAttribute("aria-label", ui.language);
  document.querySelector("meta[name=description]").content = ui.description;
  document.querySelectorAll(".langs button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
}

function render() {
  const [name = "", arg] = location.hash.replace(/^#\/?/, "").split("/");
  cleanup(); cleanup = () => {};
  const known = Object.hasOwn(ROUTES, name);
  document.body.className = known ? "is-" + (name || "home") : "";
  known ? ROUTES[name](arg) : notFound();
  document.querySelectorAll("header nav a").forEach((a) => {
    a.getAttribute("href") === `#/${name}` ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
  document.title = name ? `${main.querySelector("h1").textContent} | Sixteen Places` : t().ui.title;
}

function route() {
  render();
  scrollTo({ top: 0, behavior: "instant" });
  if (!first) main.querySelector("h1").focus({ preventScroll: true });
  first = false;
}

// Switching language redraws the same page and keeps your spot and your answers.
document.querySelector(".langs").addEventListener("click", (ev) => {
  const next = ev.target.closest("button")?.dataset.lang;
  if (!next || next === lang) return;
  const y = scrollY;
  setLang(next); shell(); render();
  scrollTo({ top: y, behavior: "instant" });
});

addEventListener("hashchange", route);
document.querySelector(".skip").addEventListener("click", (ev) => { ev.preventDefault(); main.querySelector("h1").focus(); });
shell();
route();
