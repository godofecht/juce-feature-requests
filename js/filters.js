// One definition per dimension. The filters, the chart and the list all read it.
import { NONE, MAKERS } from "./data.js";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const byCount = (a, b) => b[1] - a[1];

export const DIMS = {
  year: { label: "Year", keys: r => [r.year], order: (a, b) => a[0].localeCompare(b[0]), time: true },
  month: { label: "Month", keys: r => [r.month], order: (a, b) => a[0].localeCompare(b[0]), time: true, name: k => MONTHS[k - 1] },
  verdict: { label: "Verdict", keys: r => [r.Verdict], order: byCount },
  outcome: { label: "Outcome", keys: r => [r.Outcome], order: byCount },
  area: { label: "Area", keys: r => [r.Area], order: byCount },
  maker: { label: "Provided by", keys: r => r.makerKeys,
    order: (a, b) => [...MAKERS, NONE].indexOf(a[0]) - [...MAKERS, NONE].indexOf(b[0]) },
  staff: { label: "Staff reply", keys: r => [r.staff ? "Staff replied" : "No staff reply found"], order: byCount }
};

export const state = { q: "", year: "", month: "", verdict: "", outcome: "", area: "", maker: "", staff: "" };

// Rows that pass every filter except `skip`, so a chart can still show its other bars.
export function matching(rows, skip) {
  const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
  return rows.filter(r => words.every(w => r.text.includes(w)) && Object.keys(DIMS)
    .every(d => d === skip || !state[d] || DIMS[d].keys(r).includes(state[d])));
}

export function groups(rows, dim) {
  const m = new Map();
  for (const r of rows) for (const k of DIMS[dim].keys(r)) m.has(k) ? m.get(k).push(r) : m.set(k, [r]);
  return m;
}

export const active = () => Object.values(state).some(Boolean);
export const nameOf = (dim, k) => DIMS[dim].name ? DIMS[dim].name(k) : k;
