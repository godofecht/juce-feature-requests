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

function only(maker, label) {
  // A button that lists what one maker covers.
  const b = el("button", "pick", label);
  b.type = "button";
  b.addEventListener("click", () => {
    for (const k of Object.keys(state)) state[k] = "";
    $("q").value = ""; state.maker = maker; render();
    $("list-h").scrollIntoView(); $("maker").focus({ preventScroll: true });
  });
  return b;
}

const byMaker = projects => Map.groupBy ? Map.groupBy(projects, p => p.Maker)
  : projects.reduce((m, p) => m.set(p.Maker, [...(m.get(p.Maker) || []), p]), new Map());

function drawMakers(projects) {
  // Totals for the whole set. They do not follow the filters.
  const all = byMaker(projects);
  $("makers").tBodies[0].replaceChildren(...MAKERS.map(m => {
    const own = rows.map(r => r.counted.filter(s => s.Maker === m)).filter(s => s.length);
    const full = own.filter(s => s.some(x => x.Level === "Full")).length;
    const tr = el("tr"), th = el("th"), small = el("small");
    th.scope = "row"; tr.dataset.maker = m;
    const who = all.get(m)[0]["About the maker"];
    if (who) small.append(`${who}. `);
    all.get(m).filter(p => Number(p.Total)).sort((a, b) => b.Total - a.Total)
      .forEach((p, i) => small.append(i ? ", " : "", link(p.Repository, p.Project), ` ${p.Total}`));
    th.append(only(m, m === "JUCE today" ? "JUCE 9.0.7" : m), small);
    tr.append(th, ...[full, own.length - full, own.length].map(n => el("td", "", n)));
    return tr;
  }));
  const none = [...all.keys()].filter(m => !MAKERS.includes(m));
  $("nothing").textContent = none.length ? `Also checked, with no match: ${none.map(m => `${m} (${all.get(m).map(p => p.Project).join(", ")})`).join("; ")}.` : "";
  $("projects").replaceChildren(...projects.map(p => {
    const li = el("li"), open = p.Source === "Public";
    li.append(link(open ? `${p.Repository}/tree/${p.Commit}` : p.Repository, open ? p.Repository.replace("https://github.com/", "") : p.Project),
      `${open ? "" : ", private source,"} at ${p.Commit.slice(0, 10)}`);
    return li;
  }));
}

const DEV = ["Requests opened", "Votes on them", "Staff replied", "Available now", "Pull requests to JUCE", "Taken up", "Requests own projects cover"];

function drawDevelopers(devs) {
  for (const d of devs) d["Taken up"] = d.Adopted === "" ? "" : Number(d.Adopted) + Number(d["JUCE made its own version"]);
  const sum = k => devs.reduce((n, d) => n + Number(d[k]), 0);
  const votes = rows.reduce((n, r) => n + Number(r.Votes), 0);
  $("push-lede").textContent = `${devs.length} developers opened ${sum("Requests opened")} of the ${rows.length} requests. `
    + `Those requests hold ${num(sum("Votes on them"))} of the ${num(votes)} votes.`;
  $("push-prs").textContent = `They also sent JUCE ${sum("Pull requests to JUCE")} pull requests. The team adopted ${sum("Adopted")} `
    + `and made its own version of ${sum("JUCE made its own version")}. ${sum("Still open")} are still open.`;
  const heads = [...$("devs").tHead.rows[0].cells].slice(1).map(c => c.textContent);
  $("devs").tBodies[0].replaceChildren(...devs.map(d => {
    const tr = el("tr"), th = el("th");
    th.scope = "row";
    th.append(link(d.Source, d.Developer));
    if (d["Known for"]) th.append(el("small", "", d["Known for"]));
    tr.append(th, ...DEV.map((k, i) => {
      const td = el("td", "", d[k]);
      td.dataset.label = heads[i];
      if (d[k] === "") td.classList.add("none");
      return td;
    }));
    return tr;
  }));
}

function start([loaded, devs]) {
  rows = loaded.rows;
  readUrl();
  drawMakers(loaded.projects);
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
