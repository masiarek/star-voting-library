// The link to a Full report. The ballots follow the # in it, so they stay in the browser.
import {nextVoter} from './ballots.mjs?v=10';

const usualVoters = (names, ballots) => {
  const voters = [];
  while (voters.length < ballots) voters.push(nextVoter(voters,names));
  return voters;
};

// A dash is an empty box. The voters are named only if they aren't the usual ones in the usual order.
export function reportLink({title,names,lot,max,cells,voters,bv}) {
  const link = new URLSearchParams({title,rows:cells.map(row => row.map(value => value ?? '-').join('')).join('.')});
  if (max) link.set('max',max);
  for (const name of names) link.append('choice',name);
  if (lot) link.set('draw',lot.map(name => names.indexOf(name)).join('.'));
  const usual = usualVoters(names,cells.length);
  if (voters.some((name,i) => name !== usual[i])) for (const name of voters) link.append('voter',name);
  if (bv) link.set('bv',bv);
  return 'full-report.html#'+link;
}
// Null when an edited link doesn't describe a count. fits(cells,names,max) says whether a ballot is a real one.
export function readReport(hash, fits) {
  const link = new URLSearchParams(hash.replace(/^#/,'')), text = name => name.replace(/\p{C}/gu,'').trim();
  const names = link.getAll('choice').map(text), written = (link.get('rows') ?? '').split('.').filter(Boolean), bv = link.get('bv');
  const draw = link.get('draw')?.split('.').map(Number), max = link.has('max') ? Number(link.get('max')) : undefined;
  if (names.length < 2 || names.length > 10 || new Set(names).size !== names.length || names.some(name => !name || name === 'Equal Support')) return null;
  if (max !== undefined && !(Number.isInteger(max) && max > 0 && max < 10)) return null;
  if (!written.length || written.length > 100 || written.some(row => row.length !== names.length || !/^[\d-]*\d[\d-]*$/.test(row))) return null;
  if (draw && [...draw].sort((a,b) => a-b).join() !== names.map((_,i) => i).join()) return null;
  const cells = written.map(row => [...row].map(value => value === '-' ? null : Number(value))), voters = link.getAll('voter').map(name => text(name) || 'A voter');
  if (!cells.every(row => fits(row,names,max))) return null;
  return {title:text(link.get('title') ?? ''),names,lot:draw?.map(i => names[i]),max,cells,
    voters:voters.length === cells.length ? voters : usualVoters(names,cells.length),bv:/^[a-z0-9]{4,12}$/.test(bv ?? '') ? bv : null};
}
