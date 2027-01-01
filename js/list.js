import { el, $, num, plural, link } from "./dom.js";

export const SORTS = {
  votes: (a, b) => b.Votes - a.Votes,
  score: (a, b) => b.Score - a.Score || b.Votes - a.Votes,
  new: (a, b) => b.Posted.localeCompare(a.Posted),
  old: (a, b) => a.Posted.localeCompare(b.Posted),
  views: (a, b) => b.Views - a.Views,
  replies: (a, b) => b.Replies - a.Replies
};

function supportList(r) {
  const ul = el("ul", "support");
  for (const s of r.counted) {
    const li = el("li"), head = el("p");
    head.append(el("strong", "", s.Project), ` ${s.Level === "Full" ? "covers this" : "covers part of this"}. `);
    li.append(head, el("p", "", s.Note));
    li.append(link(s.Citation, s.Evidence === "Public source" ? "See the source" : "About schmoothie (source is private)"));
    ul.append(li);
  }
  const kept = r.support.filter(s => s.Origin !== "Own work").map(s => s.Project);
  if (kept.length) ul.append(el("li", "", `Also in ${kept.join(" and ")}, carried over from JUCE and not counted.`));
  return ul;
}

function fillBody(body, r) {
  body.append(el("p", "", r["What was asked"]), el("p", "", r["How the thread went"]));
  body.append(el("h3", "", "Where it exists now"),
    r.support.length ? supportList(r) : el("p", "", "We found no match in the projects we checked."));
  const dl = el("dl");
  const score = r.Verdict === "Not a request" ? "" : `, ${r.Score} out of 10`;
  for (const [k, v] of [["Verdict", r.Verdict + score], ["Reason", r.Why], ["Area", r.Area],
    ["Posted", r.Posted], ["Last post", r["Last post"]],
    ["Replies", `${r.Replies}, of which ${r["Staff replies"]} from staff`], ["Views", num(r.Views)]])
    dl.append(el("dt", "", k), el("dd", "", v));
  body.append(el("h3", "", "The request"), dl, link(r.Link, "Read the topic on the JUCE forum"));
}

function item(r) {
  const d = el("details"), s = el("summary"), body = el("div", "body"), t = el("span", "t", r.Request);
  if (r.makers.length) t.append(el("span", "by", `Provided by ${r.makers.join(", ")}`));
  s.append(el("span", "v", plural(r.Votes, "vote")), t, el("span", "o", r.Outcome));
  d.append(s, body);
  d.addEventListener("toggle", () => { if (d.open && !body.firstChild) fillBody(body, r); });
  return d;
}

export const drawList = (rows, sort) => $("list").replaceChildren(...[...rows].sort(SORTS[sort]).map(item));
