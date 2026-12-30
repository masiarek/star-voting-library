"use strict";

// Only the two fixed examples in groups.js supply labels and counts.
// Grouping changes the displayed contributions, never the contest's finalists.
const el = id => document.getElementById(id);
const labels = {district: "District", room: "Voting room", mode: "Mode", all: "District / Room / Mode"};
const sum = (rows, key, i) => rows.reduce((n, row) => n + row[key][i], 0);

function group(data, seat, view) {
  const groups = new Map();
  for (const {district, room, mode, ballots, votes, stars} of data.rows) {
    const fields = {district, room: room || "No room · mail", mode,
      all: [district, room || "No room", mode].join(" / ")};
    const label = fields[view];
    if (!groups.has(label)) groups.set(label, {label, ballots: 0, votes: [0,0,0], stars: data.names.map(() => 0)});
    const row = groups.get(label);
    row.ballots += ballots;
    votes[seat].forEach((count, i) => row.votes[i] += count);
    stars.forEach((count, i) => row.stars[i] += count);
  }
  const result = [...groups.values()];
  if (view === "room") result.sort((a,b) => Number(a.label.startsWith("No room")) - Number(b.label.startsWith("No room")));
  return result;
}

// Colors belong to choices, independent of the active seat or finish order.
const palette = {
  Almond: "#ad5109", Brioche: "#7b4696", Croissant: "#087660", Danish: "#205fb2", Eclair: "#ac235d",
  Dark: "#4b2b1a", Rocky: "#ad5109", Fudge: "#854c9e", Vanilla: "#205fb2", Mint: "#087660",
  Strawberry: "#ac235d", "Equal Support": "#aab9c3"
};
const views = ["district", "room", "mode"];

function table(title, names, rows, total, key, indices) {
  const runoff = key === "votes";
  const head = indices.map(i => `<th scope="col" class="key" style="--swatch:${palette[names[i]]}">${names[i]}</th>`).join("");
  function row(r) {
    const counts = indices.map(i => `<td>${r[key][i]}</td>`).join("");
    const bar = runoff ? r.votes.map((n,i) => `<i style="flex:${n};background:${palette[names[i]]}"></i>`).join("") : "";
    return `<tr><th scope="row">${r.label}</th>${counts}
      ${runoff ? `<td class="chart"><div class="bar" aria-hidden="true">${bar}</div></td>` : ""}<td>${r.ballots}</td></tr>`;
  }
  return `<thead><tr><th scope="col">${title}</th>${head}
    ${runoff ? '<th scope="col" class="chart">Share of group</th>' : ""}<th scope="col">Ballots</th></tr></thead>
    <tbody>${rows.map(row).join("")}</tbody><tfoot>${row(total)}</tfoot>`;
}

function reconciles(data, votes, rows) {
  return rows.every(r => r.votes.reduce((x,y) => x+y, 0) === r.ballots) &&
    rows.reduce((n,r) => n+r.ballots,0) === data.cast &&
    votes.every((v,i) => v === sum(rows,"votes",i)) && data.totals.every((v,i) => v === sum(rows,"stars",i));
}

function download(method, num, view, rows, active, pair) {
  const keys = view === "all" ? ["District", "Voting room", "Mode"] : [labels[view]];
  const csv = [["Practice election","Seat",...keys,"Ballots",...pair.map(n => n+" votes"),"Equal Support",
                ...active.map(i => elections[method].names[i]+" stars")],
    ...rows.map(row => [method === "bloc" ? "Bloc STAR" : "STAR",num,...row.label.split(" / "),row.ballots,...row.votes,
      ...active.map(i => row.stars[i])])];
  const text = csv.map(row => row.map(v => '"'+String(v).replaceAll('"','""')+'"').join(",")).join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([text],{type:"text/csv;charset=utf-8"}));
  link.download = `practice-${method}-seat-${num}-${view}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href),10000);
}

function render() {
  const match = /^#(star-1|bloc-[123])-(district|room|mode|all)$/.exec(location.hash);
  const [method, num] = (match ? match[1] : "bloc-2").split("-");
  const data = elections[method], seat = Number(num)-1, bloc = method === "bloc";
  const {pair, winner, votes} = data.seats[seat];
  const [a, b, equal] = votes;
  const active = data.names.map((_, i) => i).filter(i => !data.seats.slice(0, seat).some(s => s.winner === data.names[i]));
  const total = {label: "Total", ballots: data.cast, stars: data.totals, votes};
  const heading = bloc ? `Bloc STAR · Seat ${num} of 3` : "STAR · Six flavors";
  el("method").value = method;
  el("seat-picker").hidden = !bloc;
  el("seat").innerHTML = data.seats.map(({pair}, i) =>
    `<option value="${i+1}">${i+1} · ${pair.join(" vs ")}</option>`).join("");
  el("seat").value = num;
  document.title = `${heading} · Results by district, voting room and mode`;
  el("scope").textContent = `Practice report · ${heading} · ${data.cast} ballots`;
  el("winner").textContent = bloc ? `${winner} wins ${a}–${b}` : "Vanilla wins by the draw";
  el("intro").textContent = bloc ? (equal ?
    `${equal} ballots scored ${pair[0]} and ${pair[1]} equally. Of the ${a+b} that scored them differently, ${a} favored ${winner}.` :
    `All ${a+b} ballots scored ${pair[0]} and ${pair[1]} differently. ${a} favored ${winner}.`)
    : "All six ballots scored Vanilla and Fudge equally. The runoff tied 0–0. Under the Library’s tie rule, the saved draw order put Vanilla first.";

  const groups = Object.fromEntries([...views, "all"].map(view => [view, group(data,seat,view)]));
  const ok = Object.values(groups).every(rows => reconciles(data,votes,rows));
  el("check").classList.toggle("error", !ok);
  el("check").textContent = ok ? `Checked · Each grouping accounts for the same ${data.cast} ballots. Stars and runoff votes match the full result.`
    : "The group totals disagree with the election result. Check the source before using this table.";

  el("tables").innerHTML = views.map(view => {
    const rows = groups[view], label = labels[view];
    return `<section id="${view}" aria-labelledby="${view}-title">
      <div class="top row"><h2 id="${view}-title">${label} <span>· ${heading}</span></h2>
        <button type="button" class="download" data-csv="${view}" aria-label="Download ${label} CSV">CSV ↓</button></div>
      <div class="scroll"><table class="runoff" aria-label="Runoff votes by ${label}">
        <caption>Runoff votes</caption>${table(label,[...pair, "Equal Support"],rows,total,"votes",[0,1,2])}</table></div>
      <div class="scroll" tabindex="0" role="region" aria-label="Stars by ${label}">
        <table class="stars" aria-label="Stars by ${label}"><caption>Stars for remaining choices <span class="hint">· Scroll for all scores →</span></caption>
        ${table(label,data.names,rows,total,"stars",active)}</table></div>
      </section>`;
  }).join("");
  el("meaning").textContent = !bloc ? "Each flavor received 15 stars. The saved draw order selected Vanilla and Fudge from the six tied choices."
    : seat === 1 ? "Almond received a runoff vote on 6 of 31 ballots (19.4%). Among the 11 ballots with a preference, that’s 54.5%. In seat 3 all 20 ballots that were equal here favor Brioche."
    : seat === 0 ? "In North, Brioche outscores Almond 57–51. When both districts count, Almond leads Brioche 120–117. Both districts therefore compare Croissant with Almond in this runoff."
    : "Brioche lost the second runoff to Almond. After Almond left, every ballot scored Brioche higher than Danish.";
  el("audit").href = `draw_and_close_seat.html#${method}-audit`;
  for (const button of document.querySelectorAll("[data-csv]")) {
    const view = button.dataset.csv;
    button.disabled = !ok;
    button.onclick = () => download(method,num,view,groups[view],active,pair);
  }
  if (match && ["room","mode"].includes(match[2])) el(match[2]).scrollIntoView();
  else window.scrollTo(0,0);
}

window.addEventListener("DOMContentLoaded", () => {
  el("method").onchange = () => {location.hash = el("method").value === "star" ? "star-1-district" : "bloc-2-district";};
  el("seat").onchange = () => {location.hash = `bloc-${el("seat").value}-district`;};
  el("print").onclick = () => window.print();
  window.addEventListener("hashchange", render);
  render();
});
