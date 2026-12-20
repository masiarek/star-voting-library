// Replay only these published counts. The text and tables work without JavaScript.
(() => {
  const candidates = ["Amir", "Bess", "Cato"];
  function replay(id, legend, names, unit, max, choices) {
    const host = document.getElementById(id);
    if (!host) return;
    const group = document.createElement("fieldset");
    group.className = "ballot-change";
    group.innerHTML = `<legend>${legend}</legend>
      <div class="ballot-options"></div>
      <div class="ballot-result" role="status" aria-atomic="true">
        <b>${unit}</b>
        ${names.map(name => `<div class="tally-line"><span>${name}</span><span class="track"><i></i></span><strong></strong></div>`).join("")}
        <div class="finalists"></div><div class="outcome"></div>
      </div>`;
    const lines = group.querySelectorAll(".tally-line");
    const render = ({totals, out, decision, result}) => {
      lines.forEach((line, i) => {
        line.querySelector("i").style.width = (100 * totals[i] / max) + "%";
        line.querySelector("strong").textContent = totals[i];
        line.classList.toggle("out", out === i);
      });
      group.querySelector(".finalists").textContent = decision;
      group.querySelector(".outcome").textContent = result;
    };
    choices.forEach((choice, i) => {
      const label = document.createElement("label");
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = id;
      radio.value = String(i);
      radio.checked = i === 0;
      radio.addEventListener("change", () => render(choice));
      label.append(radio, choice.ballot);
      group.querySelector(".ballot-options").append(label);
    });
    render(choices[0]);
    host.append(group);
  }
  replay("cato-ballot", "You prefer Cato. Try each ranking.", candidates, "First choices", 4, [
    {ballot:"Cato only", totals:[4,2,3], out:1, decision:"Bess leaves. Both votes transfer to Amir.", result:"Amir wins 6–3. Your vote stays with Cato."},
    {ballot:"Cato → Bess", totals:[4,2,3], out:1, decision:"Bess leaves. Both votes still transfer to Amir.", result:"Amir wins 6–3. Adding a backup changed nothing."},
    {ballot:"Bess → Cato", totals:[4,3,2], out:2, decision:"Cato leaves. Both votes transfer to Bess.", result:"Bess wins 5–4. You prefer Bess to Amir."}
  ]);
  replay("amir-ballot", "Keep Amir at 5 stars and Cato at 0.", candidates, "Total stars", 24, [
    {ballot:"Bess gets 0 stars", totals:[24,13,15], out:1, decision:"Amir faces Cato. Your vote goes to Amir.", result:"Amir wins 6–3."},
    {ballot:"Bess gets 3 stars", totals:[24,16,15], out:2, decision:"Amir faces Bess. Your vote still goes to Amir.", result:"Bess wins 5–4. Amir still has 24 stars."}
  ]);
  replay("aster-ballot", "Keep Bluebell at 5 stars and Clover at 0.", ["Aster","Bluebell","Clover"], "Total stars", 72, [
    {ballot:"Aster gets 5 stars", totals:[70,69,72], out:1, decision:"Clover faces Aster. Your vote goes to Aster.", result:"Clover wins 18–15. Equal Support 24."},
    {ballot:"Aster gets 3 stars", totals:[68,69,72], out:0, decision:"Clover faces Bluebell. Your vote goes to Bluebell.", result:"Bluebell wins 33–18. Equal Support 6."}
  ]);
})();
