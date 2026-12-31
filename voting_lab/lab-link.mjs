// Copy link. A Lab's own address keeps changed ballots, so a saved link, a bookmark or a reload brings them
// back. The part after the # is a Full report link without its title, and it stays in the browser.
// The STAR Voting Lab in star-secure-spec works the same way (phase1/web/lab-link.mjs).
import {voterNames} from './ballots.mjs?v=10';
import {h} from './board.mjs?v=15';

const same = (a,b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
// Empty while the ballots and voters are the scenario's own, or when there are none.
// report is the link to their Full report, and start is {ballots,voters}.
export function ballotsHash(report, cells, voters, start) {
  if (!cells.length || same(cells,start.ballots) && same(voters,start.voters)) return '';
  const link = new URLSearchParams(report.split('#')[1]);
  link.delete('title');
  link.delete('bv');
  return '#'+link;
}
// Null means a link without ballots. The choices, the draw order and the top score have to be the scenario's,
// so that a link can't show another count than the one it was made from. read is the Full report's reader.
export function linkedBallots(hash, read, item, most) {
  if (!new URLSearchParams(hash.replace(/^#/,'')).has('rows')) return null;
  const given = read(hash), fits = given && item && given.cells.length <= most && ['names','lot','max'].every(part => same(given[part],item[part]));
  return fits ? given : {error:'The Lab can’t use the ballots in this link.'};
}

// The address keeps the layout too: what somebody hid with T or G, runoff bars without Equal
// Support (only Bloc STAR has them), and which ballot is open. The ballot goes by its
// place among the counted ones, so no name gets into this part of the address.
const parts = ['text','graph'];
export function layoutLink(hidden, ballot) {
  const hide = parts.filter(part => hidden.contains('no-'+part));
  return (hide.length ? '&hide='+hide.join() : '')+(hidden.contains('equal-out') ? '&equal=out' : '')+(ballot >= 0 ? '&ballot='+(ballot+1) : '');
}
export function linkedLayout(search) {
  const asks = new URLSearchParams(search), hide = (asks.get('hide') ?? '').split(','), n = Number(asks.get('ballot'));
  return {hide:parts.filter(part => hide.includes(part)),noEqual:asks.get('equal') === 'out',ballot:Number.isInteger(n) && n > 0 ? n-1 : -1};
}

// Safari refuses a page that changes its address too often, so a refused change waits for a while.
let later;
export function showAddress(address) {
  clearTimeout(later);
  if (new URL(address,location.href).href === location.href) return;
  try { history.replaceState(null,'',address); } catch { later = setTimeout(() => showAddress(address),3000); }
}
export const linkButton = copy => h('button',{class:'copy-link',title:'Copy a link that opens the Lab just as you see it (L key)',onclick:copy},'Copy link');
export async function copyLink(address, voters, tell) {
  const own = address.includes('#rows=') || address.includes('&rows='), laid = /[?&](hide|equal|ballot)=/.test(address), n = voters.length, known = name => voterNames.includes(name) || /^Voter \d+$/.test(name);
  try {
    await navigator.clipboard.writeText(new URL(address,location.href).href);
    for (const button of document.querySelectorAll('.copy-link')) button.textContent = 'Copied ✓';
    tell('Copied. The link opens '+(laid ? 'the Lab just as you see it.' : own ? 'the Lab with '+(n === 1 ? 'this ballot.' : 'these '+n+' ballots.') : 'this scenario.')+(own && !voters.every(known) ? ' It includes the voters’ names.' : ''));
  } catch { tell('This browser did not allow copying.',true); }
}
// What the yellow box says to somebody who opens a blank grid's link.
export const fromLink = ['Ballots from a link','Change anything you like. The link you opened stays the same.'];
// What the yellow box says after other changes. Somebody who opens a link hasn't changed anything yet.
export function compared(before, now, shared) {
  const [alike,first,then] = shared ? ['The result is the same as in the example. ','In the example, ','. Here '] : ['The result is the same with your changes. ','Before your changes, ','. Now '];
  return (before === now ? alike+now+'.' : first+before.replace(/\bwins?\b/,'won')+then+now+'.')+' Reset brings the example back.';
}
