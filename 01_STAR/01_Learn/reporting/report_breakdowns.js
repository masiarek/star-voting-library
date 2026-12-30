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

function table(title, names, rows, total, key, indices) {
  const runoff = key === "votes";
  const head = indices.map(i => `<th scope="col" class="${runoff ? "key" : ""}">${names[i]}</th>`).join("");
  function row({label, votes, stars, ballots}) {
    const bar = votes.map(n => `<i style="flex:${n}"></i>`).join("");
    const counts = indices.map(i => `<td>${(runoff ? votes : stars)[i]}</td>`).join("");
    return `<tr><th scope="row">${label}</th>${counts}
      ${runoff ? `<td class="chart"><div class="bar" aria-hidden="true">${bar}</div></td>` : ""}<td>${ballots}</td></tr>`;
  }
  return `<thead><tr><th scope="col">${title}</th>${head}
    ${runoff ? '<th scope="col" class="chart">Share of group</th>' : ""}<th scope="col">Ballots</th></tr></thead>
    <tbody>${rows.map(row).join("")}</tbody><tfoot>${row(total)}</tfoot>`;
}

function render() {
  const match = /^#(star-1|bloc-[123])-(district|room|mode|all)$/.exec(location.hash);
  const [method, num] = (match ? match[1] : "bloc-2").split("-");
  const view = match ? match[2] : "district";
  const data = elections[method], seat = Number(num)-1, bloc = method === "bloc";
  const {pair, winner, votes} = data.seats[seat];
  const [a, b, equal] = votes;
  const rows = group(data, seat, view);
  const active = data.names.map((_, i) => i).filter(i => !data.seats.slice(0, seat).some(s => s.winner === data.names[i]));
  const total = {label: "Total", ballots: data.cast, stars: data.totals, votes};
  const title = labels[view];
  const heading = bloc ? `Bloc STAR · Seat ${num} of 3` : "STAR · Six flavors";
  el("method").value = method;
  el("seat-picker").hidden = !bloc;
  el("seat").innerHTML = data.seats.map(({pair}, i) =>
    `<option value="${i+1}">${i+1} · ${pair.join(" vs ")}</option>`).join("");
  el("seat").value = num;
  for (const button of el("views").children) button.setAttribute("aria-pressed", button.dataset.view === view);
  document.title = `${heading} · ${title} | STAR Voting Reporting`;
  el("scope").textContent = `Practice report · ${heading} · ${data.cast} ballots`;
  el("winner").textContent = bloc ? `${winner} wins ${a}–${b}` : "Vanilla wins by lot";
  el("intro").textContent = bloc ? (equal ?
    `${equal} ballots scored ${pair[0]} and ${pair[1]} equally. Of the ${a+b} that scored them differently, ${a} favored ${winner}.` :
    `All ${a+b} ballots scored ${pair[0]} and ${pair[1]} differently. ${a} favored ${winner}.`)
    : "All six ballots scored Vanilla and Fudge equally. The runoff tied 0–0. The saved draw order put Vanilla first.";
  el("runoff-title").textContent = "Runoff votes · " + title;
  el("runoff").innerHTML = table(title, [...pair, "Equal Support"], rows, total, "votes", [0,1,2]);
  el("meaning").textContent = !bloc ? "Every row shows Equal Support. The six marked ballots count even though neither finalist receives a runoff vote."
    : seat === 1 ? "Almond received a runoff vote on 6 of 31 ballots (19.4%). Among the 11 ballots with a preference, that’s 54.5%. In seat 3 all 20 ballots that were equal here favor Brioche."
    : seat === 0 ? "Croissant leaves the field after this runoff. Almond stays in the running. Select seat 2 to see the same ballots compare Almond with Brioche."
    : "Brioche lost the second runoff to Almond. After Almond left, every ballot scored Brioche higher than Danish.";
  el("scoring-title").textContent = "Stars for remaining choices · " + title;
  el("stars").innerHTML = table(title, data.names, rows, total, "stars", active);
  el("lesson").textContent = !bloc ? "Each flavor received 15 stars. The saved draw order selected Vanilla and Fudge from the six tied choices."
    : view === "district" && seat === 0 ? "In North, Brioche outscores Almond 57–51. When both districts count, Almond leads Brioche 120–117. This is why both districts compare Croissant with Almond in the first runoff."
    : "Add each column across groups to find the two highest totals for this seat. Use that same pair in every group above.";
  el("audit").href = `report_targets.html#${method}-audit`;

  const ok = rows.every(r => r.votes.reduce((x,y) => x+y, 0) === r.ballots) &&
    rows.reduce((n,r) => n+r.ballots,0) === data.cast &&
    votes.every((v,i) => v === sum(rows,"votes",i)) && data.totals.every((v,i) => v === sum(rows,"stars",i));
  el("check").classList.toggle("error", !ok);
  el("check").textContent = ok ? `Checked · All ${data.cast} ballots, star totals and runoff counts match the full result.`
    : "The group totals disagree with the election result. Check the source before using this table.";
  el("csv").disabled = !ok;
  el("csv").onclick = () => {
    const keys = view === "all" ? ["District", "Voting room", "Mode"] : [title];
    const csv = [["Practice election","Seat",...keys,"Ballots",...pair.map(n => n+" votes"),"Equal Support",
                  ...active.map(i => data.names[i]+" stars")],
      ...rows.map(row => [bloc ? "Bloc STAR" : "STAR",num,...row.label.split(" / "),row.ballots,...row.votes,...active.map(i => row.stars[i])])];
    const text = csv.map(row => row.map(v => '"'+String(v).replaceAll('"','""')+'"').join(",")).join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([text],{type:"text/csv;charset=utf-8"}));
    link.download = `practice-${method}-seat-${num}-${view}.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href),10000);
  };
}

function choose(seat, view=el("views").querySelector('[aria-pressed=true]').dataset.view) {
  location.hash = `${el("method").value}-${seat}-${view}`;
}
window.addEventListener("DOMContentLoaded", () => {
  el("method").onchange = () => choose(el("method").value === "star" ? 1 : 2);
  el("seat").onchange = () => choose(el("seat").value);
  for (const button of el("views").children) button.onclick = () => choose(el("seat").value,button.dataset.view);
  el("print").onclick = () => window.print();
  window.addEventListener("hashchange", render);
  render();
});
