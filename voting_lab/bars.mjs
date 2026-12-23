// Voter names, flavor colors and moving bars. The STAR Lab uses the same ones
// in star-secure-spec/phase1/web/charts.mjs. Keep the two files in step.

// Short names for the people behind the practice ballots, in A to Z order.
export const voterNames = ['Abby','Ben','Cara','Dan','Ella','Finn','Gwen','Hugo','Iris','Jack','Kate','Leo','Mona',
  'Nick','Olga','Paul','Quinn','Ruth','Sam','Tess','Uma','Vic','Wes','Xena','Yuri','Zoe'];

// A flavor keeps its color in every scenario. Other choices use their column.
const flavors = {Chocolate:'chocolate',Vanilla:'vanilla',Mint:'mint',Strawberry:'strawberry',Milk:'milk',Dark:'dark'};
export const choiceColor = (names,name) => Object.hasOwn(flavors,name) ? 'flavor-'+flavors[name] : 'c'+names.indexOf(name);

// Moving a node in the page normally stops its motion. Newer browsers can keep it.
const place = (box,node,next) => node.parentNode === box && box.moveBefore ? box.moveBefore(node,next) : box.insertBefore(node,next);

const percent = size => (size*100).toFixed(4)+'%';

// Reuse the rows and pieces already on the page. CSS then moves each one from
// its old size to its new size, so a learner sees which piece changed.
export function drawBars(box, lines, animate) {
  const live = animate && box.offsetParent !== null && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!live) box.replaceChildren();
  const before = new Map([...box.children].map(row => [row,row.getBoundingClientRect().top]));
  const old = new Map([...box.children].map(row => [row.dataset.name,row]));
  const rows = lines.map(({name,color,caption,out,size,half,parts}) => {
    let row = old.get(name);
    if (!row) {
      row = document.createElement('div');
      row.dataset.name = name;
      const track = document.createElement('div');
      track.className = 'track';
      track.setAttribute('aria-hidden','true');
      track.append(document.createElement('div'));
      row.append(name,track,document.createElement('span'));
    }
    row.className = 'bar stack '+color+(out ? ' out' : '')+(half ? ' half' : '');
    row.lastChild.textContent = caption;
    const track = row.querySelector('.track');
    track.firstChild.className = 'reach';
    track.firstChild.style.width = percent(size);
    const pieces = new Map([...track.querySelectorAll('.piece:not(.gone)')].map(p => [p.dataset.id,p]));
    let added = false, spot = track.firstChild.nextSibling;
    for (const {id,size,text} of parts) {
      let piece = pieces.get(String(id));
      pieces.delete(String(id));
      if (!piece) {
        piece = document.createElement('div');
        piece.className = 'piece';
        piece.dataset.id = id;
        piece.append(document.createElement('b'));
        if (live) piece.style.width = '0%';
        added = true;
      }
      // Leave a piece alone when it is already in ballot order.
      while (spot?.classList.contains('gone') || (spot && !parts.some(p => String(p.id) === spot.dataset.id))) spot = spot.nextSibling;
      if (spot === piece) spot = spot.nextSibling;
      else place(track,piece,spot);
      // Keep the old number while a piece shrinks to nothing.
      if (text || !live) piece.firstChild.textContent = text;
      piece.dataset.size = percent(size);
    }
    for (const piece of pieces.values()) {
      piece.classList.add('gone');
      piece.dataset.size = '0%';
      if (!live || !piece.offsetWidth) piece.remove();
      for (const end of ['transitionend','transitioncancel']) piece.addEventListener(end,() => piece.remove());
    }
    if (live && added) row.offsetWidth; // Start new pieces from zero.
    for (const piece of track.querySelectorAll('.piece')) piece.style.width = piece.dataset.size;
    return row;
  });
  for (const row of [...box.children]) if (!rows.includes(row)) row.remove();
  // Move a row only when its place changed. Re-adding it would stop its motion.
  rows.forEach((row,i) => { if (box.children[i] !== row) place(box,row,box.children[i] ?? null); });
  if (!live) return;
  for (const row of rows) {
    const from = before.get(row), to = row.getBoundingClientRect().top;
    if (from !== undefined && Math.abs(from-to) > 1) {
      row.animate([{transform:'translateY('+(from-to)+'px)'},{transform:'none'}],{duration:450,easing:'ease-in-out'});
    }
  }
}
