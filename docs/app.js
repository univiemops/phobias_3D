// Where photos and models come from. Locally (served from the repo root) use the
// files in data/; on GitHub Pages use the repository files on GitHub.
const LOCAL = ["localhost", "127.0.0.1"].includes(location.hostname);
const RAW = LOCAL ? "../data/" : "https://raw.githubusercontent.com/univiemops/phobias_3D/main/data/";
const DOWNLOAD = LOCAL ? "../data/" : "https://github.com/univiemops/phobias_3D/raw/main/data/";

const VARS = [
  ["fear", "Fear", "var(--fear)"],
  ["disgust", "Disgust", "var(--disgust)"],
  ["approach_fear", "Approach fear", "var(--af)"],
  ["approach_avoidance", "Approach avoid.", "var(--aa)"],
];

let items = [];
let ascending = true;
const $ = (id) => document.getElementById(id);

function card(m) {
  const bars = VARS.map(([key, label, color]) => {
    const r = m.ratings[key];
    if (!r) return `<div class="bar"><span>${label}</span><span class="val">n/a</span><div class="track"></div></div>`;
    return `<div class="bar" title="${label}: M = ${r.mean}, SD = ${r.sd}, n = ${r.n}">
      <span>${label}</span><span class="val">${r.mean.toFixed(1)} ± ${r.sd.toFixed(1)}</span>
      <div class="track"><div class="fill" style="width:${r.mean}%;background:${color}"></div></div></div>`;
  }).join("");
  return `<article class="card">
    <img loading="lazy" src="img/${m.id}.jpg" alt="Source photo ${m.id}" data-id="${m.id}">
    <div class="body">
      <div class="title"><strong>${m.id}</strong></div>
      <div class="bars">${bars}</div>
      <div class="actions">
        <button class="btn primary" data-id="${m.id}">View 3D</button>
        <a class="btn" href="${DOWNLOAD}models/tripo/${m.id}.glb" download>GLB (${m.glb_mb} MB)</a>
        <a class="btn" href="img/${m.id}.jpg" download>Photo</a>
      </div>
    </div></article>`;
}

function render() {
  const q = $("search").value.trim().toLowerCase();
  const key = $("sort").value;
  let list = items.filter((m) => !q || m.id.toLowerCase().includes(q));
  const val = (m) => (key === "id" ? m.id : m.ratings[key] ? m.ratings[key].mean : null);
  list.sort((a, b) => {
    const x = val(a), y = val(b);
    if (x === null) return 1;
    if (y === null) return -1;
    return (x < y ? -1 : x > y ? 1 : 0) * (ascending ? 1 : -1);
  });
  $("grid").innerHTML = list.map(card).join("");
  $("count").textContent = `${list.length} of ${items.length} models`;
}

function openViewer(id) {
  const m = items.find((x) => x.id === id);
  $("viewer-title").textContent = m.id;
  $("viewer-photo").src = `img/${id}.jpg`;
  $("mv-status").textContent = `Loading ${m.glb_mb} MB model…`;
  const mv = $("mv");
  mv.src = `${RAW}models/tripo/${id}.glb`;
  mv.onload = () => ($("mv-status").textContent = "");
  mv.addEventListener("error", () => ($("mv-status").textContent = "Could not load the model. Use the download link instead."), { once: true });
  $("viewer").showModal();
}

$("viewer").addEventListener("close", () => $("mv").removeAttribute("src"));
$("grid").addEventListener("click", (e) => {
  const id = e.target.dataset && e.target.dataset.id;
  if (id) openViewer(id);
});
["search", "sort"].forEach((id) => $(id).addEventListener("input", render));
$("dir").addEventListener("click", () => {
  ascending = !ascending;
  $("dir").textContent = ascending ? "Ascending" : "Descending";
  render();
});

fetch("catalog.json?v=3").then((r) => r.json()).then((data) => {
  items = data;
  const mb = data.reduce((s, m) => s + m.glb_mb, 0);
  $("stats").textContent = `${data.length} models · ${(mb / 1000).toFixed(1)} GB of GLB files`;
  render();
});
