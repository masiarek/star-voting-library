// The yellow box tells one story for the starting ballots and one for each step after them.
// A step adds a ballot or changes some boxes: {add:[…]} or {change:[[row,column,value],…]}, with a title and a text.
export function tables({rows,steps = []}) {
  const all = [rows.map(row => [...row])];
  for (const {add,change = []} of steps) {
    const next = all.at(-1).map(row => [...row]);
    for (const [r,c,value] of change) next[r][c] = value;
    if (add) next.push([...add]);
    all.push(next);
  }
  return all;
}
// How many steps lead to these ballots, or -1. Then no story fits them.
export const stepOf = (item, ballots) => {
  const now = JSON.stringify(ballots);
  return tables(item).findIndex(table => JSON.stringify(table) === now);
};
export const stories = ({question,lesson,steps = []}) => [[question,lesson],...steps.map(({title,text}) => [title,text])];
// The Library's page for a case, seen from a Lab's folder. Sources start one folder up.
export const pageOf = source => '../'+source.replace(/([^/]+)\/([^/]+)$/,'$1/$1_pages/$2')+'.html#what-the-engine-says';
