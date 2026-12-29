// The ballot in the hero is a plain form. This adds the voter's order in words, typing 0 to 5, and
// clicking a score again to clear it.
const ballot = document.querySelector('.ballot');
const rows = [...ballot.querySelectorAll('.choice')].map(row => ({
  name: row.querySelector('.flavor').textContent,
  inputs: [...row.querySelectorAll('input')]
}));
const scoreOf = ({ inputs }) => {
  const at = inputs.findIndex(input => input.checked);
  return at < 0 ? null : at;
};
const list = names => new Intl.ListFormat('en').format(names);

function order() {
  const scores = rows.map(scoreOf);
  if (scores.every(score => score === null)) return 'Click a number to start.';
  const groups = [5, 4, 3, 2, 1, 0].map(n => rows.filter((_, i) => (scores[i] ?? 0) === n).map(({ name }) => name)).filter(group => group.length);
  const words = groups.length === 1 ? 'Every flavor has the same score. That’s allowed, but it doesn’t help one beat another.'
    : 'Your order: ' + list(groups[0]) + ' first, then ' + groups.slice(1).map(list).join(', then ') + '.'
      + (groups.length < rows.length ? ' The same score shows Equal Support.' : '');
  return words + (scores.includes(null) ? ' A blank counts as 0.' : '');
}

// Keep the Five friends rows, choices and draw in sync with the Lab. Only the
// sixth row comes from the practice ballot. A blank score counts as zero.
const join = ballot.querySelector('.join');
const countLink = join.querySelector('a');
function practiceLink(scores) {
  if (scores.every(score => score === null)) return null;
  const sixth = scores.map(score => score ?? 0).join('');
  return 'https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=first&ballot=6'
    + '#rows=520.521.152.415.250.' + sixth + '&choice=Chocolate&choice=Vanilla&choice=Mint&draw=2.1.0';
}

let before = rows.map(scoreOf);
function update() {
  before = rows.map(scoreOf);
  ballot.querySelector('.order').textContent = order();
  const link = practiceLink(before);
  join.hidden = !link;
  if (link) countLink.href = link;
  else countLink.removeAttribute('href');
}
ballot.addEventListener('click', ({ target }) => {
  if (!target.matches('input')) return;
  const row = rows.findIndex(({ inputs }) => inputs.includes(target));
  if (before[row] === Number(target.value)) target.checked = false;
  update();
});
ballot.addEventListener('keydown', event => {
  const row = rows.find(({ inputs }) => inputs.includes(event.target));
  if (!row || !/^[0-5]$/.test(event.key) || event.ctrlKey || event.metaKey || event.altKey) return;
  event.preventDefault();
  row.inputs[event.key].checked = true;
  row.inputs[event.key].focus();
  update();
});
// Arrow keys and assistive technology can change a radio without a pointer.
ballot.addEventListener('change', update);
ballot.addEventListener('submit', event => event.preventDefault());
