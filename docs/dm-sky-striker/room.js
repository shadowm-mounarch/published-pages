"use strict";
const el = id => document.getElementById(id);
const base = cards.map(c => c.base);
const key = "dm-sky-striker.ratios.v1" + (document.body.dataset.variant || "");
const limits = cards.map(c => [52340444,32807846,18144506].includes(c.id) ? 1 : 3);
function parseCounts(text) {
  if (typeof text !== "string" || text.length !== cards.length || !/^[0-3]+$/.test(text)) return null;
  const values = Array.from(text, Number);
  return values.every((n,i) => n <= limits[i]) ? values : null;
}
let saved;
try { saved = localStorage.getItem(key); } catch {}
const shared = new URLSearchParams(location.hash.slice(1)).get("v1");
let counts = parseCounts(shared) || parseCounts(saved) || [...base];
let zone = "main", current = 0, timer;
function notify(message) {
  el("status").textContent = message;
  clearTimeout(timer);
  timer = setTimeout(() => el("status").textContent = "", 3500);
}
function save() {
  try { localStorage.setItem(key, counts.join("")); } catch { notify("Browser storage unavailable. Copy the build link to save."); }
  if(location.hash) history.replaceState(null,"",location.pathname + location.search + "#v1=" + counts.join(""));
}
function total(section) {
  return cards.reduce((n,c,i) => n + (c.zone === section ? counts[i] : 0),0);
}
function tile(card, i) {
  const button = document.createElement("button");
  button.className = "tile" + (counts[i] ? "" : " cut");
  button.setAttribute("aria-label", card.name + ", " + counts[i] + " copies");
  const image = new Image();
  image.alt = ""; image.loading = "lazy"; image.src = "cards/" + card.id + ".webp";
  const label = document.createElement("span"); label.textContent = card.name;
  const badge = document.createElement("b"); badge.textContent = "×" + counts[i];
  button.append(image, label, badge);
  button.onclick = () => { current = i; updateDetails(); el("details").showModal(); };
  return button;
}
function render() {
  const main = total("main"), extra = total("extra");
  el("summary").textContent = main + " Main Deck   ·   " + extra + " Extra Deck" +
    (counts.some((n,i) => n !== base[i]) ? "   ·   Edited build" : "");
  for (const name of ["main","extra"]) el(name).setAttribute("aria-pressed",String(name === zone));
  el("section").textContent = (zone === "main" ? "Main Deck" : "Extra Deck") + " · " + total(zone);
  const q = el("search").value.toLowerCase().trim();
  const tiles = cards.flatMap((c,i) => c.zone === zone && c.name.toLowerCase().includes(q) ? [tile(c,i)] : []);
  el("grid").replaceChildren(...tiles); el("empty").hidden = tiles.length > 0;
}
function updateDetails() {
  const c = cards[current];
  el("cardname").textContent = c.name; el("kind").textContent = c.type + " / " + c.race;
  el("face").src = "cards/" + c.id + ".webp"; el("effect").textContent = c.text;
  el("source").href = "https://www.masterduelmeta.com/cards/" + encodeURIComponent(c.name);
  el("quantity").textContent = counts[current] + (counts[current] === 1 ? " copy" : " copies");
  el("original").textContent = "Original build · " + base[current] + (base[current] === 1 ? " copy" : " copies");
  el("minus").disabled = counts[current] === 0; el("plus").disabled = counts[current] >= limits[current];
}
for (const name of ["main","extra"]) el(name).onclick = () => { zone = name; el("search").value = ""; render(); };
for (const [id, change] of [["plus",1],["minus",-1]]) {
  el(id).onclick = () => { counts[current] += change; save(); render(); updateDetails(); };
}
el("details").querySelector(".close").onclick = () => el("details").close();
el("details").addEventListener("close", () => el("grid").querySelectorAll("button")[cards.filter(c => c.zone === zone && c.name.toLowerCase().includes(el("search").value.toLowerCase().trim())).indexOf(cards[current])]?.focus());
el("search").oninput = render;
el("reset").onclick = () => { if(counts.join("") !== base.join("") && confirm("Restore the original 40-card Main Deck and 15-card Extra Deck?")) { counts = [...base]; save(); render(); } };
el("share").onclick = async () => {
  const url = new URL(location.href); url.hash = "v1=" + counts.join("");
  try { await navigator.clipboard.writeText(url.href); notify("Build link copied"); }
  catch { prompt("Copy this build link", url.href); }
};
el("export").onclick = () => {
  const lines = [];
  for (const section of ["main","extra"]) {
    lines.push("#" + section);
    cards.forEach((c,i) => { if(c.zone === section) lines.push(...Array(counts[i]).fill(c.id)); });
  }
  lines.push("!side","");
  const url = URL.createObjectURL(new Blob([lines.join("\n")],{type:"text/plain"}));
  const a = document.createElement("a"); a.href = url; a.download = document.body.dataset.variant ? "DM-Sky-Striker-Elfnote.ydk" : "DM-Sky-Striker.ydk"; a.click();
  setTimeout(() => URL.revokeObjectURL(url),1000);
};
render();
