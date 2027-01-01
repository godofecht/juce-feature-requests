import { load, MAKERS, parseCsv, text } from "./data.js";
import { $, el, num, plural, link } from "./dom.js";
import { DIMS, state, matching, groups, active, nameOf } from "./filters.js";
import { drawChart } from "./chart.js";
import { drawList } from "./list.js";

const SELECTS = ["verdict", "outcome", "area", "maker", "staff", "year"];
let rows = [];

function fillSelects() {
  // Each menu counts what is left under the other filters.
  for (const d of SELECTS) {
    const all = groups(rows, d), left = groups(matching(rows, d), d), s = $(d);
    const keys = [...all].map(([k, v]) => [k, v.length]).sort(DIMS[d].order);
    s.replaceChildren(new Option("Any", ""), ...keys.map(([k]) => new Option(`${nameOf(d, k)} (${(left.get(k) || []).length})`, k)));
    s.value = state[d];
  }
}

function summary(hit) {
  if (!hit.length) return "No requests match. Try fewer words or clear the filters.";
  const pc = n => `${Math.round(100 * n / hit.length)}%`;
  const staff = hit.filter(r => r.staff).length, made = hit.filter(r => r.makers.length).length;
  return `${hit.length === rows.length ? "" : `${hit.length} of `}${plural(rows.length, "request")}. `
    + `Staff replied to ${num(staff)} (${pc(staff)}). A listed project provides ${num(made)} (${pc(made)}), in full or in part.`;
}

function writeUrl() {
  const p = new URLSearchParams(Object.entries(state).filter(([, v]) => v));
  for (const id of ["group", "colour", "sort"]) if ($(id).selectedIndex) p.set(id, $(id).value);
  history.replaceState(null, "", p.size ? `?${p}` : location.pathname);
}

function readUrl() {
  const p = new URLSearchParams(location.search);
  for (const k of Object.keys(state)) state[k] = p.get(k) || "";
  for (const id of ["group", "colour", "sort"])
    if ([...$(id).options].some(o => o.value === p.get(id))) $(id).value = p.get(id);
  $("q").value = state.q;
}

function render() {
  if (!state.year) state.month = "";
  const hit = matching(rows);
  fillSelects();
  const { dim } = drawChart(rows, $("group").value, $("colour").value, (d, k) => {
    state[d] = k; render();
    ($("chart").querySelector(`[data-key="${CSS.escape(k)}"]`) || $("clear")).focus({ preventScroll: true });
  });
  $("back").hidden = dim !== "month";
  $("count").textContent = summary(hit);
  $("clear").hidden = !active();
  drawList(hit, $("sort").value);
  writeUrl();
}

function drawMakers() {
  // Totals for the whole set. They do not follow the filters.
  for (const m of MAKERS) {
    const row = $("makers").querySelector(`[data-maker="${m}"]`);
    const own = rows.map(r => r.counted.filter(s => s.Maker === m)).filter(s => s.length);
    const full = own.filter(s => s.some(x => x.Level === "Full")).length;
    row.cells[1].textContent = full;
    row.cells[2].textContent = own.length - full;
    row.cells[3].textContent = own.length;
  }
}

function drawDevelopers(devs) {
  const sum = k => devs.reduce((n, d) => n + Number(d[k]), 0);
  const votes = rows.reduce((n, r) => n + Number(r.Votes), 0);
  $("push-lede").textContent = `${devs.length} developers opened ${sum("Requests opened")} of the ${rows.length} requests. `
    + `Those requests hold ${num(sum("Votes on them"))} of the ${num(votes)} votes.`;
  $("devs").tBodies[0].replaceChildren(...devs.map(d => {
    const tr = el("tr"), th = el("th");
    th.scope = "row";
    th.append(link(d.Source, d.Developer));
    tr.append(th, ...["Requests opened", "Votes on them", "Staff replied", "Available now"].map(k => el("td", "", d[k])));
    return tr;
  }));
}

function start([loaded, devs]) {
  rows = loaded;
  readUrl();
  drawMakers();
  drawDevelopers(parseCsv(devs));
  render();
  $("filters").addEventListener("submit", e => e.preventDefault());
  $("q").addEventListener("input", () => { state.q = $("q").value; render(); });
  for (const d of SELECTS) $(d).addEventListener("change", () => { state[d] = $(d).value; render(); });
  for (const id of ["group", "colour", "sort", "ghosts"]) $(id).addEventListener("change", render);
  $("clear").addEventListener("click", () => {
    for (const k of Object.keys(state)) state[k] = "";
    $("q").value = ""; render(); $("q").focus({ preventScroll: true });
  });
  $("back").addEventListener("click", () => { state.year = state.month = ""; render(); });
  matchMedia("(max-width: 671px)").addEventListener("change", render);
}

Promise.all([load(), text("developers.csv")]).then(start).catch(e => {
  console.error(e);
  $("count").textContent = "The requests did not load. Reload the page, or download the CSV above.";
});
