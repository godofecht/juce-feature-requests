// Loading and shaping the two CSV files.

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

// Who the page counts, in display order.
export const MAKERS = ["JUCE today", "kunitoki", "godofecht", "sletz", "Sousastep"];

async function text(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  return r.text();
}

export async function load() {
  const [a, b] = await Promise.all([text("juce-feature-requests.csv"), text("support.csv")]);
  const rows = parseCsv(a), byLink = new Map();
  for (const r of rows) {
    r.support = [];
    r.year = r.Posted.slice(0, 4);
    r.month = r.Posted.slice(5, 7);
    r.staff = Number(r["Staff replies"]) > 0;
    byLink.set(r.Link, r);
  }
  for (const s of parseCsv(b)) byLink.get(s.Link).support.push(s);
  for (const r of rows) {
    // Features a project took over from JUCE are listed but never counted as its own.
    r.counted = r.support.filter(s => s.Origin === "Own work");
    r.makers = MAKERS.filter(m => r.counted.some(s => s.Maker === m));
    r.makerKeys = r.makers.length ? r.makers : [NONE];
    r.text = [r.Request, r["What was asked"], r["How the thread went"], r.Why, r.Area,
      ...r.support.flatMap(s => [s.Project, s.Note])].join(" ").toLowerCase();
  }
  return rows;
}
