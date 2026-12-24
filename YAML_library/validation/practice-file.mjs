// Browser practice subset. No network, persistent storage or tabulation.
// Keep the Lab and Room on the same validation rules, with explicit limits.
import {parse} from "csv-parse/browser/esm/sync";
import {isMap, isScalar, isSeq, parseDocument} from "yaml";

const fields = new Set(["voting_method", "num_winners", "ballots", "election_title",
  "scenario_description", "election_description", "expected_winners", "bv_test_id",
  "bv_election_id", "bv_results_url", "bv_github_issue", "lot_numbers"]);
const names = new Set(["star", "star_voting", "single_winner_star", "single_winner_star_voting"]);
const maxBytes = 32 * 1024;

function check(ok, message) {
  if (!ok) throw new Error(message);
}

// Inspect scalar nodes directly. Never expand aliases, run tags, follow URLs
// or derive any part of the count from the expected result.
function yamlGrid(text) {
  const doc = parseDocument(text, {schema:"failsafe", resolveKnownTags:false, strict:true, logLevel:"error"});
  const map = doc.contents;
  const problem = doc.errors[0] || doc.warnings[0];
  if (problem) {
    const location = problem.linePos?.[0];
    const hint = problem.code === "DUPLICATE_KEY" ? "Keep only one copy of each YAML field." :
      "Use one YAML document and check the indentation and quotes.";
    throw new Error((location ? "Line " + location.line + ". " : "") + hint);
  }
  check(isMap(map), "Use a single YAML document with a ballots block.");
  const method = map.get("voting_method");
  check(typeof method === "string" && names.has(method.trim().toLowerCase().replace(/[- ]/g,"_")),
    "Use voting_method: STAR for this exercise. Rankings cannot tell us how many stars to give.");
  check(map.get("num_winners") === "1", "Single Winner STAR Voting needs num_winners: 1.");
  for (const {key} of map.items) {
    check(isScalar(key) && fields.has(key.value),
      "This YAML has an unsupported field. Use the simple single-contest sample.");
  }
  const block = map.get("ballots", true);
  check(isScalar(block) && block.type === "BLOCK_LITERAL" && typeof block.value === "string",
    "Use ballots: |- on its own line. Indent the names and each row of scores below it.");
  const order = map.get("lot_numbers", true);
  if (order !== undefined) {
    check(isSeq(order) && order.items.every(node => isScalar(node) && typeof node.value === "string"),
      "List the names in draw order under lot_numbers.");
  }
  // Library grid comments and Count: prefixes are distinct from plain CSV.
  const grid = block.value.split("\n").map(line => line.split("#")[0].trim())
    .filter(Boolean).join("\n").replace(/^Count\s*:\s*/i, "");
  return {grid, draw:order?.items.map(node => node.value)};
}

/** @typedef {number|"BLANK"|"ABSTAIN"|"RACE_ABSTAIN"} Mark */
/** @param {string} text @param {string} filename @param {"room"|"lab"|"report"} target */
export function parsePractice(text, filename, target) {
  check(["room","lab","report"].includes(target), "Choose the Lab, Room or report gallery.");
  const room = target === "room";
  const report = target === "report";
  const limit = report ? 1000 : room ? 50 : 100;
  const maxChoices = report ? 20 : 5;
  check(new TextEncoder().encode(text).length <= maxBytes, "Choose a file up to 32 KB.");
  const yaml = /\.ya?ml$/i.test(filename);
  check(yaml || /\.csv$/i.test(filename), "Choose a .yaml, .yml or .csv file.");
  const {grid, draw} = yaml ? yamlGrid(text) : {grid:text, draw:undefined};
  let records;
  try {
    records = parse(grid, {bom:true, trim:true, relax_column_count:true});
  } catch {
    throw new Error("Check the commas and quotation marks in the score table.");
  }
  const choices = records.shift();
  check(choices && choices.length >= 2 && choices.length <= maxChoices && records.length,
    "Start with 2–"+maxChoices+" choice names and include at least one ballot. Reports and totals cannot be imported.");
  for (const [i, name] of choices.entries()) {
    check(name && name.length <= 32 && /^[\p{L}\p{N}]/u.test(name) &&
      !/[\p{C}\p{Zl}\p{Zp}@<>]/u.test(name) && !/^(?:count|weight|voter[ _-]?id|email)$/i.test(name),
      "Column " + (i+1) + " needs a choice name of 1–32 characters. Leave out IDs and weights.");
    check(!report || !/^[0-5]$/.test(name), "Add candidate names above the scores.");
    check(room || report || /^[a-zA-Z0-9_-]+$/.test(name),
      "For Lab columns use short names with letters A–Z, numbers, underscores or hyphens.");
  }
  check(new Set(choices.map(s => s.normalize("NFKC").toLowerCase().replace(/\s+/g," ").trim())).size === choices.length,
    "Give each choice a different name in the first row.");
  if (draw) {
    check(!report, "This file specifies a draw. Use the Library engine to apply the recorded order.");
    check(draw.length === choices.length && choices.every(s => draw.includes(s)),
      "The draw must list each choice exactly once.");
    check(!room, "This file specifies a draw. Open it in the Lab to keep that order. Each new Room makes its own draw.");
  }
  /** @type {Mark[][]} */
  const rows = [];
  for (const [i, cells] of records.entries()) {
    const where = "Score row " + (i+1);
    check(cells.length === choices.length, where + " needs one score for each of the " + choices.length + " choices.");
    const repeat = yaml && /^([1-9]\d*)\s*[:xX×]\s*(.*)$/.exec(cells[0]);
    const copies = repeat ? Number(repeat[1]) : 1;
    if (repeat) cells[0] = repeat[2];
    check(copies <= limit - rows.length, "Use up to " + limit + " ballots, including copies.");
    const wholeRace = yaml && cells.every(value => value === "~");
    const scores = cells.map((value, j) => {
      if (/^[0-5]$/.test(value)) return Number(value);
      if (yaml && room && wholeRace) return "RACE_ABSTAIN";
      if (yaml && room && value === "&") return "ABSTAIN";
      if (yaml && room && value === "-") return "BLANK";
      const cell = where + ", column " + (j+1) + ". ";
      if (yaml && value === "~" && !wholeRace) throw new Error(cell + "A whole-race abstention needs ~ in every column.");
      if (yaml && !room && ["~","&","-"].includes(value)) throw new Error(cell + "Use the Room to review blanks or abstentions. Use explicit scores.");
      throw new Error(cell + "Enter a whole number from 0 to 5. An empty cell is ambiguous.");
    });
    check(wholeRace || scores.some(m => typeof m === "number"), where + " needs at least one numeric score.");
    for (let k=0; k<copies; k++) rows.push([...scores]);
  }
  return {choices, rows, draw};
}

/** @param {File} file @param {"room"|"lab"} target */
export async function readPractice(file, target) {
  check(file.size <= maxBytes, "Choose a file up to 32 KB.");
  let text;
  try {
    text = new TextDecoder("utf-8", {fatal:true}).decode(await file.arrayBuffer());
  } catch {
    throw new Error("Choose a readable UTF-8 text file.");
  }
  return parsePractice(text, file.name, target);
}
