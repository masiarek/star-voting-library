// Pasted text as a table with tabs. It can come from a spreadsheet, be typed, or be copied from one of the reports.
// A report lines up its columns with spaces and has a dash for a blank. Its ballots can end with a column of runoff votes
// and a row of totals, which are not scores. The STAR Voting Lab and the Library's Labs have the same file.
export function plainTable(text) {
  const by = ['\t',';',','].find(mark => text.includes(mark));
  // Names can have a space in them, so columns with words need two spaces between them. Scores need only one.
  const split = line => by ? line.split(by) : line.trim().split(/^[\d\s–—−-]+$/.test(line) ? /\s+/ : /\s{2,}/);
  const rows = text.split(/\r\n?|\n/).map(line => split(line).map(cell => cell.trim().replace(/^[–—−-]$/,'')));
  while (rows.length && rows.at(-1).every(cell => !cell)) rows.pop();
  if (rows.length > 1 && rows.at(-1)[0].toLowerCase() === 'total') rows.pop();
  const votes = rows[0]?.findIndex(cell => cell.toLowerCase() === 'runoff vote') ?? -1;
  return rows.map(row => (votes > 0 ? row.slice(0,votes) : row).join('\t')).join('\n');
}
