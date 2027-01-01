"use strict";
const $ = id => document.getElementById(id);
const FILTERS = { verdict: "Verdict", outcome: "Outcome", area: "Area" };
const SORTS = {
  votes: (a, b) => b.Votes - a.Votes,
  score: (a, b) => b.Score - a.Score || b.Votes - a.Votes,
  new: (a, b) => b.Posted.localeCompare(a.Posted),
  old: (a, b) => a.Posted.localeCompare(b.Posted),
  views: (a, b) => b.Views - a.Views,
  replies: (a, b) => b.Replies - a.Replies
};
let rows = [], year = "";

// RFC 4180: quoted fields may hold commas, newlines and doubled quotes.
function parseCsv(text) {
  const out = []; let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (text[i + 1] === '"') { cell += c; i++; }
      else quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n") { row.push(cell); out.push(row); row = []; cell = ""; }
    else if (c !== "\r") cell += c;
  }
  if (cell || row.length) { row.push(cell); out.push(row); }
  const head = out.shift();
  return out.map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

// Forum text only ever reaches the page through textContent.
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}
const plural = (n, word) => `${Number(n).toLocaleString("en-GB")} ${word}${Number(n) === 1 ? "" : "s"}`;

function fillBody(body, r) {
  body.append(el("p", "", r["What was asked"]), el("p", "", r["How the thread went"]));
  const dl = el("dl");
  const score = r.Verdict === "Not a request" ? "" : `, ${r.Score} out of 10`;
  const facts = [["Verdict", r.Verdict + score], ["Reason", r.Why], ["Area", r.Area],
    ["Posted", r.Posted], ["Last post", r["Last post"]],
    ["Replies", `${r.Replies}, of which ${r["Staff replies"]} from staff`], ["Views", Number(r.Views).toLocaleString("en-GB")]];
  for (const [k, v] of facts) dl.append(el("dt", "", k), el("dd", "", v));
  const a = el("a", "", "Read the topic on the JUCE forum");
  if (r.Link.startsWith("https://forum.juce.com/")) a.href = r.Link;
  body.append(dl, a);
}

function item(r) {
  const d = el("details"), s = el("summary"), body = el("div", "body");
  s.append(el("span", "v", plural(r.Votes, "vote")), el("span", "t", r.Request), el("span", "o", r.Outcome));
  d.append(s, body);
  d.addEventListener("toggle", () => { if (d.open && !body.firstChild) fillBody(body, r); });
  return d;
}

function render() {
  const words = $("q").value.toLowerCase().split(/\s+/).filter(Boolean);
  const hit = rows.filter(r => (!year || r.Posted.startsWith(year))
    && Object.entries(FILTERS).every(([id, col]) => !$(id).value || r[col] === $(id).value)
    && words.every(w => r.text.includes(w))).sort(SORTS[$("sort").value]);
  $("list").replaceChildren(...hit.map(item));
  const active = year || words.length || Object.keys(FILTERS).some(id => $(id).value);
  $("count").textContent = hit.length ? plural(hit.length, "request") + (year ? ` from ${year}` : "")
    : "No requests match. Try fewer words or clear the filters.";
  $("clear").hidden = !active;
  for (const b of $("years").children) b.setAttribute("aria-pressed", String(b.dataset.year === year));
}

function drawYears() {
  const by = {};
  for (const r of rows) (by[r.Posted.slice(0, 4)] ||= []).push(r);
  const ys = Object.keys(by).map(Number), all = [];
  for (let y = Math.min(...ys); y <= Math.max(...ys); y++) all.push(String(y));
  const cols = innerWidth < 672 ? 3 : 5;
  $("years").style.setProperty("--w", cols * 8 + "px");
  $("years").replaceChildren(...all.map(y => {
    const list = by[y] || [], yes = list.filter(r => r["Staff replies"] > 0).length;
    const b = el("button"), stack = el("span", "stack");
    b.type = "button"; b.dataset.year = y;
    b.title = `${plural(list.length, "request")}, ${yes} with a staff reply`;
    b.setAttribute("aria-label", `${y}: ${b.title}`);
    for (let i = 0; i < list.length; i++) stack.append(el("i", i < yes ? "sq yes" : "sq"));
    b.append(stack, el("span", "", innerWidth < 672 ? "'" + y.slice(2) : y));
    b.addEventListener("click", () => { year = year === y ? "" : y; render(); });
    return b;
  }));
}

function start(text) {
  rows = parseCsv(text);
  for (const r of rows) r.text = [r.Request, r["What was asked"], r["How the thread went"], r.Why, r.Area].join(" ").toLowerCase();
  for (const [id, col] of Object.entries(FILTERS)) {
    const n = {};
    for (const r of rows) n[r[col]] = (n[r[col]] || 0) + 1;
    for (const k of Object.keys(n).sort((a, b) => n[b] - n[a])) {
      const o = el("option", "", `${k} (${n[k]})`); o.value = k; $(id).append(o);
    }
  }
  const yes = rows.filter(r => r["Staff replies"] > 0).length;
  $("lede").textContent += ` We found a JUCE staff reply in ${yes} of them.`;
  drawYears(); render();
  $("filters").addEventListener("input", render);
  $("filters").addEventListener("submit", e => e.preventDefault());
  $("clear").addEventListener("click", () => { $("filters").reset(); year = ""; render(); });
  const narrow = matchMedia("(max-width: 671px)");
  narrow.addEventListener("change", () => { drawYears(); render(); });
}

fetch("juce-feature-requests.csv")
  .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.text(); })
  .then(start)
  .catch(e => { console.error(e); $("count").textContent = "The requests did not load. Reload the page, or download the CSV above."; });
