// The unit chart. One square is one request. Requests the filters remove stay as faint squares.
import { el, $, plural } from "./dom.js";
import { DIMS, state, matching, groups, nameOf } from "./filters.js";

export const COLOURS = {
  staff: { on: r => r.staff, yes: "Staff replied", no: "No staff reply found" },
  provided: { on: r => r.makers.length > 0, yes: "Provided by a listed project", no: "None found" },
  sense: { on: r => r.Verdict === "Makes sense", yes: "Judged to make sense", no: "Any other verdict" }
};

function keysFor(rows, dim) {
  if (dim === "month") return Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));
  const g = groups(rows, dim);
  if (dim !== "year") return [...g].map(([k, v]) => [k, v.length]).sort(DIMS[dim].order).map(x => x[0]);
  const ys = [...g.keys()].map(Number), out = [];
  for (let y = Math.min(...ys); y <= Math.max(...ys); y++) out.push(String(y));
  return out;
}

export function drawChart(rows, groupBy, colourBy, pick) {
  // Choosing a year opens up its months.
  const dim = groupBy === "year" && state.year ? "month" : groupBy;
  const scope = dim === "month" ? rows.filter(r => r.year === state.year) : rows;
  const colour = COLOURS[colourBy], hit = new Set(matching(rows, dim));
  const all = groups(scope, dim), time = !!DIMS[dim].time, narrow = innerWidth < 672;
  const box = $("chart");
  box.className = time ? "time" : "bars";
  box.style.setProperty("--w", (narrow ? 3 : 5) * 8 + "px");
  $("chart-h").textContent = dim === "month" ? `Requests in ${state.year}, by month`
    : `Requests by ${dim === "maker" ? "who provides them" : DIMS[dim].label.toLowerCase()}`;
  let most = ["", 0], filtered = false;
  box.replaceChildren(...keysFor(scope, dim).map(k => {
    const list = all.get(k) || [], yes = [], no = [], out = [];
    for (const r of list) (!hit.has(r) ? out : colour.on(r) ? yes : no).push(r);
    const n = yes.length + no.length;
    if (out.length) filtered = true;
    if (n > most[1]) most = [nameOf(dim, k), n];
    const b = el("button"), stack = el("span", "stack");
    b.type = "button"; b.dataset.key = k;
    b.setAttribute("aria-pressed", String(state[dim] === k));
    if (state[dim] && state[dim] !== k) b.classList.add("dim");
    const said = `${n === list.length ? plural(n, "request") : `${n} of ${plural(list.length, "request")}`}, ${yes.length} ${colour.yes.toLowerCase()}`;
    b.title = said;
    b.setAttribute("aria-label", `${nameOf(dim, k)}: ${said}`);
    for (const [set, cls] of [[yes, "sq yes"], [no, "sq"], [$("ghosts").checked ? out : [], "sq out"]]) for (const _ of set) stack.append(el("i", cls));
    const short = dim === "year" && narrow ? "'" + k.slice(2) : dim === "month" && narrow ? nameOf(dim, k)[0] : nameOf(dim, k);
    b.append(...(time ? [stack, el("span", "n", n), el("span", "", short)] : [el("span", "", short), el("span", "n", n), stack]));
    b.addEventListener("click", () => pick(dim, state[dim] === k ? "" : k));
    return b;
  }));
  $("key-yes").textContent = colour.yes;
  $("key-no").textContent = colour.no;
  $("ghost-row").hidden = !filtered;
  $("key-out").hidden = !filtered || !$("ghosts").checked;
  return { dim, most };
}
