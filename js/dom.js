export const $ = id => document.getElementById(id);

// Forum text only ever reaches the page through textContent.
export function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

export const num = n => Number(n).toLocaleString("en-GB");
export const plural = (n, word) => `${num(n)} ${word}${Number(n) === 1 ? "" : "s"}`;

export function link(href, text) {
  const a = el("a", "", text);
  if (/^https:\/\/(forum\.juce\.com|github\.com|quilio\.dev)\//.test(href)) a.href = href;
  return a;
}
