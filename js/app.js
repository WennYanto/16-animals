import { AXES, QUESTIONS, PER_PAGE, SCALE } from "./questions.js";
import { score, codeOf, scoresOf, encode, decode, flip, closeCalls } from "./score.js";
import { FAMILIES, PLACES } from "./places.js";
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
const placeUrl = (code) => `#/place/${code.toLowerCase()}`;
const sceneLabel = (s) => "Landscape: " + AXES.map((a) => (s[a.id] >= 50 ? a.hi : a.lo).scene.toLowerCase()).join(", ");

function card(code, note = "", tag = "h3") {
  return `<a class="card fam-${familyOf(code).id}" href="${placeUrl(code)}">
    <span class="card-art">${scene(scoresOf(code), { crop: "card" })}</span>
    <${tag}>${PLACES[code].name}</${tag}><span class="code">${code}</span><p>${note || PLACES[code].line}</p></a>`;
}

/* ---------- home ---------- */

function home() {
  const started = Object.keys(answers).length;
  const saved = decode(store.get("result", ""));
  const cta = started ? "Continue the test" : "Take the test";
  main.innerHTML = `
  <section class="hero">
    <div class="hero-art"></div>
    <div class="wrap hero-text">
      <h1 tabindex="-1">What kind of place are you?</h1>
      <p>Answer 40 short statements and watch a landscape form around your answers. It ends as one of sixteen places.</p>
      <p class="actions"><a class="btn" href="#/test">${cta}</a>${saved ? `<a class="btn quiet" href="#/result/${encode(saved)}">See my last result</a>` : ""}</p>
    </div>
  </section>
  <section class="mixer"><div class="wrap">
    <div class="mixer-head"><h2>Try it: move a slider, change the land</h2><p aria-live="polite" class="mixer-name"></p></div>
    <div class="sliders">${AXES.map((a) => `
      <div class="slider"><label for="mix-${a.id}">${a.name}</label>
        <input type="range" id="mix-${a.id}" min="0" max="100" data-axis="${a.id}">
        <div class="ends"><span>${a.lo.label}</span><span>${a.hi.label}</span></div></div>`).join("")}
    </div></div>
  </section>
  <section class="wrap block">
    <h2>Four regions, four places in each</h2>
    <p class="lede">The land shows what you pay attention to. The skyline shows how you decide. Together they make four regions.</p>
    <div class="regions">${FAMILIES.map((fam) => `
      <article class="region fam-${fam.id}">
        <div class="region-art">${scene({ ...scoresOf(fam.codes[3]), e: 95, w: 60 }, { landmark: false, crop: "strip" })}</div>
        <h3>${fam.name}</h3><p>${fam.text}</p>
        <ul>${fam.codes.map((c) => `<li><a href="${placeUrl(c)}">${PLACES[c].name}</a> <span class="code">${c}</span></li>`).join("")}</ul>
      </article>`).join("")}</div>
  </section>
  <section class="wrap block split">
    <h2>A mirror, with some limits</h2>
    <div><p>The result describes how you answered today. It can give you words for something you already half knew, and it is a good way to start a conversation.</p>
    <p>It can't tell you what job to take or whom to love, and it isn't a clinical assessment. Your answers stay in this browser.</p>
    <p><a href="#/about">How the scoring works</a></p></div>
  </section>`;

  const state = { e: 40, n: 88, t: 22, j: 66, w: 80 };
  const art = main.querySelector(".hero-art"), hero = main.querySelector(".hero");
  const name = main.querySelector(".mixer-name");
  let last = "";
  const draw = () => {
    art.innerHTML = scene(state, { crop: narrow.matches ? "portrait" : "wide", quietLeft: true });
    document.documentElement.style.setProperty("--sky-ink", skyInk(state.e));
    hero.style.background = skyTop(state.e);
    const code = codeOf(state);
    if (code !== last) name.innerHTML = `<a href="${placeUrl(code)}">${PLACES[code].name}</a> <span class="code">${code}</span>`;
    last = code;
  };
  main.querySelectorAll("input[type=range]").forEach((el) => {
    el.value = state[el.dataset.axis];
    const axis = AXES.find((a) => a.id === el.dataset.axis);
    const describe = () => el.setAttribute("aria-valuetext", `${Math.max(el.value, 100 - el.value)}% ${(el.value >= 50 ? axis.hi : axis.lo).label}`);
    describe();
    el.addEventListener("input", () => { state[el.dataset.axis] = +el.value; describe(); draw(); });
  });
  narrow.addEventListener("change", draw);
  cleanup = () => narrow.removeEventListener("change", draw);
  draw();
}

/* ---------- test ---------- */

function test() {
  main.innerHTML = `<div class="test">
    <aside class="test-art"><div class="art"></div><p>Your landscape so far</p></aside>
    <div class="test-main"><h1 tabindex="-1">How well does each statement fit you?</h1>
      <p class="hint">Go with your first reaction. Use the middle only when you really can't choose.</p>
      <div class="progress"><div class="progress-track" role="progressbar" aria-label="Statements answered" aria-valuemin="0" aria-valuemax="${QUESTIONS.length}"><i></i></div><span></span></div>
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
    main.querySelector(".progress span").textContent = `${n} of ${QUESTIONS.length}`;
  };

  const drawPage = () => {
    const list = QUESTIONS.slice(page * PER_PAGE, (page + 1) * PER_PAGE);
    form.innerHTML = list.map((q) => `
      <fieldset data-q="${q.id}"><legend>${q.text}</legend>
        <div class="scale">${SCALE.map((s) => `
          <label class="v${Math.abs(s.value)} ${s.value < 0 ? "no" : s.value > 0 ? "yes" : "mid"}" title="${s.label}">
            <input type="radio" name="q${q.id}" value="${s.value}" ${answers[q.id] === s.value ? "checked" : ""}><i></i><span class="sr">${s.label}</span></label>`).join("")}
        </div><div class="ends" aria-hidden="true"><span>Disagree</span><span class="picked"></span><span>Agree</span></div>
      </fieldset>`).join("") + `
      <p class="error" role="alert"></p>
      <div class="actions">${page > 0 ? `<button type="button" class="btn quiet back">Back</button>` : ""}
        <button class="btn">${page === PAGES - 1 ? "See my place" : "Next five"}</button></div>`;
    form.querySelectorAll("fieldset").forEach(showPicked);
    form.querySelector(".back")?.addEventListener("click", () => go(page - 1));
    progress();
  };

  const showPicked = (fs) => {
    const v = answers[fs.dataset.q];
    fs.querySelector(".picked").textContent = v === undefined ? "" : SCALE.find((s) => s.value === v).label;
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
      form.querySelector(".error").textContent = missing.length === 1 ? "One statement still needs an answer." : `${missing.length} statements still need an answer.`;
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
  const pl = PLACES[code];
  return `
    <section class="wrap block split"><h2>What it's like here</h2><div class="prose">${pl.body.map((b) => `<p>${b}</p>`).join("")}</div></section>
    <section class="wrap block pair"><div><h2>What comes easily</h2>${list(pl.strengths)}</div><div><h2>What to watch for</h2>${list(pl.watch)}</div></section>
    <section class="wrap block pair"><div><h2>At work</h2><p>${pl.work}</p></div><div><h2>With people</h2><p>${pl.people}</p></div></section>
    <section class="wrap block"><h2>One step away</h2><p class="lede">Change a single scale and you arrive somewhere else.</p>
      <div class="cards">${AXES.slice(0, 4).map((a, i) => {
        const other = flip(code, i), pole = other[i] === a.hi.letter ? a.hi : a.lo;
        return card(other, `${a.name}: ${pole.label.toLowerCase()}. ${pole.text}`);
      }).join("")}</div></section>`;
}

function result(raw) {
  const scores = decode(raw);
  if (!scores) return notFound("That result link is incomplete", "Check that the whole link was copied, or take the test yourself.");
  const code = codeOf(scores), pl = PLACES[code];
  const mine = store.get("result", "") === encode(scores);
  const sky = scores.w >= 50 ? "steady skies" : "changeable skies";
  const close = closeCalls(scores);

  main.innerHTML = `
  <section class="place-head fam-${familyOf(code).id}">
    <div class="place-art">${scene(scores, { crop: narrow.matches ? "card" : "wide", orbY: 185, label: sceneLabel(scores) })}</div>
    <div class="wrap place-title"><p>${mine ? "Your place is" : "Someone shared their place with you"}</p>
      <h1 tabindex="-1">${pl.name}</h1><p class="line">${pl.line}</p>
      <p class="meta"><span class="code">${code}</span> with ${sky}, in the <a href="#/places">${familyOf(code).name}</a></p>
      <p class="actions">${mine
        ? `<button class="btn copy">Copy link</button><button class="btn quiet save">Save postcard</button><a class="btn quiet" href="#/test">Retake the test</a>`
        : `<a class="btn" href="#/test">Find your own place</a>`}</p><p class="status" role="status"></p></div>
  </section>
  <section class="wrap block split"><div><h2>The five scores</h2><p class="lede">The picture above is drawn from these.</p></div>
    <div class="bars">${AXES.map((a) => {
      const v = scores[a.id], hi = v >= 50, pole = hi ? a.hi : a.lo, pct = hi ? v : 100 - v;
      return `<div class="bar"><h3>${a.name} <b>${v === 50 ? "right in the middle" : `${pct}% ${pole.label.toLowerCase()}`}</b></h3>
        <div class="bar-track"><i style="left:${Math.min(v, 50)}%;width:${Math.abs(v - 50)}%"></i><u style="left:${v}%"></u></div>
        <div class="ends"><span>${a.lo.label}</span><span>${a.hi.label}</span></div><p>${pole.text}</p></div>`;
    }).join("")}
    ${close.length ? `<p class="note">${close.map(({ axis, index }) => `The ${axis.name.toLowerCase()} score is close to the middle, so <a href="${placeUrl(flip(code, index))}">${PLACES[flip(code, index)].name}</a> may fit just as well.`).join(" ")}</p>` : ""}</div>
  </section>${profile(code)}`;

  const status = main.querySelector(".status");
  main.querySelector(".copy")?.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(location.href); status.textContent = "Link copied."; }
    catch { status.textContent = "Couldn't copy. You can copy the address from your browser's address bar."; }
  });
  main.querySelector(".save")?.addEventListener("click", async () => {
    try { await savePostcard(scores, code); status.textContent = "Postcard saved to your downloads."; }
    catch { status.textContent = "Couldn't make the postcard in this browser. A screenshot works too."; }
  });
}

async function savePostcard(scores, code) {
  const W = 1080, H = 1350, artH = 960, pl = PLACES[code];
  const svg = scene(scores, { crop: "poster", size: `width="${W}" height="${artH}"` });
  const img = new Image();
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  await img.decode();
  await Promise.all([document.fonts.load("800 96px 'National Park'"), document.fonts.load("400 38px 'Hanken Grotesk'")]);
  const canvas = Object.assign(document.createElement("canvas"), { width: W, height: H });
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#14312f"; ctx.fillRect(0, 0, W, H);
  ctx.drawImage(img, 0, 0, W, artH);
  ctx.fillStyle = "#fff"; ctx.font = "800 104px 'National Park'"; ctx.fillText(pl.name, 72, 1092);
  ctx.font = "400 38px 'Hanken Grotesk'";
  let line = "", y = 1160;
  for (const word of pl.line.split(" ")) {
    if (ctx.measureText(line + word).width > W - 144) { ctx.fillText(line, 72, y); line = ""; y += 50; }
    line += word + " ";
  }
  ctx.fillText(line, 72, y);
  ctx.fillStyle = "#ffc83d"; ctx.font = "700 36px 'National Park'";
  ctx.fillText(`${code}, Sixteen Places`, 72, 1290);
  const blob = await new Promise((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no(new Error("no image"))), "image/png"));
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `${pl.name.toLowerCase().replaceAll(" ", "-")}.png` });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

function place(slug) {
  const code = String(slug).toUpperCase(), pl = Object.hasOwn(PLACES, code) ? PLACES[code] : null;
  if (!pl) return notFound("There is no such place", "It may be a typo in the address. All sixteen are listed on the places page.");
  const s = scoresOf(code);
  main.innerHTML = `<section class="place-head fam-${familyOf(code).id}">
    <div class="place-art">${scene(s, { crop: narrow.matches ? "card" : "wide", orbY: 185, label: sceneLabel(s) })}</div>
    <div class="wrap place-title"><h1 tabindex="-1">${pl.name}</h1><p class="line">${pl.line}</p>
    <p class="meta"><span class="code">${code}</span> ${AXES.slice(0, 4).map((a, i) => (code[i] === a.hi.letter ? a.hi : a.lo).label.toLowerCase()).join(", ")}</p>
    <p class="actions"><a class="btn" href="#/test">Find out if this is you</a></p></div></section>${profile(code)}`;
}

/* ---------- list, about, not found ---------- */

function places() {
  main.innerHTML = `<div class="wrap page"><h1 tabindex="-1">All sixteen places</h1>
    ${FAMILIES.map((fam) => `<section class="block fam-${fam.id}"><h2>${fam.name}</h2><p class="lede">${fam.text}</p>
      <div class="cards">${fam.codes.map((c) => card(c)).join("")}</div></section>`).join("")}</div>`;
}

function about() {
  main.innerHTML = `<div class="wrap page"><h1 tabindex="-1">How it works</h1>
    <section class="block split"><h2>Five scales</h2><div class="prose">
      <p>The 40 statements measure five things, with eight statements for each. In half of them, agreeing moves you one way. In the other half, it moves you the other way. That balances out a habit of agreeing with everything.</p>
      <p>Each answer counts from minus three to plus three. The total becomes a score from 0 to 100, where 50 is the exact middle. The first four scales give the four letters. The fifth changes the weather and leaves the letters alone.</p></div></section>
    <section class="block"><h2>Reading the landscape</h2>
      <div class="table"><table><thead><tr><th>Scale</th><th>In the picture</th><th>One end</th><th>Other end</th></tr></thead><tbody>
      ${AXES.map((a) => `<tr><th>${a.name}</th><td>${a.feature}</td>${[a.hi, a.lo].map((p) => `<td><b>${p.label}</b>${p.letter ? ` (${p.letter})` : ""}: ${p.scene.toLowerCase()}</td>`).join("")}</tr>`).join("")}
      </tbody></table></div></section>
    <section class="block split"><h2>What it can't do</h2><div class="prose">
      <p>People don't come in sixteen kinds. Most scores fall somewhere near the middle, and a different mood can tip a letter. The percentages tell you more than the letters do, so look at those first.</p>
      <p>The statements were written for this site and haven't been scientifically validated. Please don't use the result for hiring, diagnosis or any serious decision.</p></div></section>
    <section class="block split"><h2>Privacy</h2><div class="prose"><p>There is no account, tracking or server. Answers are saved in your browser so you can pick up where you left off. A result link contains your five scores and nothing else.</p></div></section>
    <section class="block split"><h2>Credits</h2><div class="prose"><p>An independent project inspired by the four-letter type tradition. It is not affiliated with 16Personalities, NERIS Analytics or The Myers-Briggs Company. All statements, descriptions and drawings here are original.</p></div></section></div>`;
}

function notFound(title = "This path leads nowhere", text = "The page you asked for doesn't exist.") {
  main.innerHTML = `<div class="wrap page"><h1 tabindex="-1">${title}</h1><p class="lede">${text}</p><p class="actions"><a class="btn" href="#/test">Take the test</a><a class="btn quiet" href="#/places">See all places</a></p></div>`;
}

/* ---------- router ---------- */

const ROUTES = { "": home, test, result, place, places, about };
let first = true;

function route() {
  const [name = "", arg] = location.hash.replace(/^#\/?/, "").split("/");
  cleanup(); cleanup = () => {};
  const known = Object.hasOwn(ROUTES, name);
  document.body.className = known ? "is-" + (name || "home") : "";
  known ? ROUTES[name](arg) : notFound();
  document.querySelectorAll("header nav a").forEach((a) => {
    a.getAttribute("href") === `#/${name}` ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
  const h1 = main.querySelector("h1");
  document.title = name ? `${h1.textContent} | Sixteen Places` : "Sixteen Places: a personality test you can see";
  scrollTo({ top: 0, behavior: "instant" });
  if (!first) h1.focus({ preventScroll: true });
  first = false;
}

addEventListener("hashchange", route);
document.querySelector(".skip").addEventListener("click", (ev) => { ev.preventDefault(); main.querySelector("h1").focus(); });
route();
