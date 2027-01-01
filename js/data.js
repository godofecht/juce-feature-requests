// Loading and shaping the CSV files.

// RFC 4180: quoted fields may hold commas, newlines and doubled quotes.
export function parseCsv(text) {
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

export const NONE = "None found";

// Who the page counts: JUCE first, then by how many requests they cover. Filled by load().
export const MAKERS = [];

export async function text(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  return r.text();
}

export async function load() {
  const [a, b, c] = await Promise.all(["juce-feature-requests.csv", "support.csv", "projects.csv"].map(text));
  const rows = parseCsv(a), byLink = new Map();
  for (const r of rows) {
    r.support = [];
    r.year = r.Posted.slice(0, 4);
    r.month = r.Posted.slice(5, 7);
    r.staff = Number(r["Staff replies"]) > 0;
    byLink.set(r.Link, r);
  }
  for (const s of parseCsv(b)) byLink.get(s.Link).support.push(s);
  const cover = {}, projects = parseCsv(c);
  for (const r of rows) for (const m of new Set(r.support.filter(s => s.Origin === "Own work").map(s => s.Maker))) cover[m] = (cover[m] || 0) + 1;
  const names = [...new Set(projects.map(p => p.Maker))];
  MAKERS.splice(0, MAKERS.length, names[0], ...names.slice(1).filter(m => cover[m]).sort((x, y) => cover[y] - cover[x]));
  for (const r of rows) {
    // Features a project took over from JUCE are listed but never counted as its own.
    r.counted = r.support.filter(s => s.Origin === "Own work");
    r.makers = MAKERS.filter(m => r.counted.some(s => s.Maker === m));
    r.makerKeys = r.makers.length ? r.makers : [NONE];
    r.text = [r.Request, r["What was asked"], r["How the thread went"], r.Why, r.Area,
      ...r.support.flatMap(s => [s.Project, s.Note])].join(" ").toLowerCase();
  }
  return { rows, projects };
}
