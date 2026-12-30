// Words and columns that the text reports share. No page needed, so the tests can use them too.
export const plural = (n,unit) => n+' '+unit+(n === 1 ? '' : 's');
export const share = (n,total) => (100*n/total).toFixed(1).replace('.0','')+'%';
export const list = names => new Intl.ListFormat('en').format(names);
export const times = n => n === 1 ? 'once' : n === 2 ? 'twice' : n+' times';
// Right-aligned names, then one straight column per value. Numbers line up on their last digit.
export function lines(rows) {
  const digits = cell => /^[\d½]*/.exec(cell)[0].length, most = (c,size) => Math.max(...rows.map(row => size(String(row[c]))));
  const columns = rows[0].map((_,c) => {
    const lead = most(c,digits), shown = rows.map(row => { const cell = String(row[c]), n = digits(cell); return (n ? ' '.repeat(lead-n) : '')+cell; });
    const wide = Math.max(...shown.map(cell => cell.length));
    return shown.map(cell => c ? cell.padEnd(wide) : cell.padStart(wide));
  });
  return rows.map((_,r) => ('  '+columns.map(cells => cells[r]).join('  —  ')).replace(/[ —]+$/,''));
}
// A text report in pieces, each with its class. Section names stand out. In a row with columns a choice's name
// has the color of its bar, and sentences stay plain. The draw order is the one line of a tie that doesn't come
// from the ballots, so it has a band behind it. The STAR Lab uses the same rules (phase1/web/charts.mjs).
export function reportParts(text, names, color) {
  const exact = [...names].sort((a,b) => b.length-a.length).map(name => name.replace(/[\\^$.*+?()[\]{}|]/g,'\\$&'));
  const choice = new RegExp('(?<![\\p{L}\\p{N}])('+exact.join('|')+')(?![\\p{L}\\p{N}])','u');
  return text.split(/(\n)/).flatMap(line => /^\[.+\]$/.test(line) ? [[line,'section']]
    : line.startsWith('Draw · ') ? line.split(new RegExp(choice,'gu')).map((part,i) => [part,i%2 ? 'draw '+color(names,part) : 'draw'])
    : line.includes('  —  ') ? line.split(choice).map((part,i) => [part,i%2 ? color(names,part) : '']) : [[line,'']]).filter(([part]) => part);
}
