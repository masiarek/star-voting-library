// The keys in How to play are also buttons. A click on one closes the list and does what the key does, and so does
// the key itself. The STAR Voting Lab (phase1/web in star-secure-spec) and the other Labs (voting_lab in the
// Library) have the same file. Change both.
const make = (tag, className, text) => Object.assign(document.createElement(tag),{className,textContent:text});

// press has the action of every key, by its name in the list. A row with other names, such as Tab, stays text.
export function keyButtons(list, press) {
  const use = run => { list.close(); run(); };
  for (const cell of list.querySelectorAll('th:not([colspan])')) {
    const names = cell.textContent.split(' and '), runs = names.map(name => press[name.toLowerCase()]), says = cell.nextElementSibling.textContent;
    if (names[0] === '?' || !runs.every(Boolean)) continue;
    cell.replaceChildren(...names.flatMap((name,i) => {
      const button = make('button','key',name);
      button.type = 'button';
      button.setAttribute('aria-label',name+'. '+says);
      if (runs.length > 1) button.onclick = () => use(runs[i]);
      return i ? [' and ',button] : [button];
    }));
    // With one key in the row, the words beside it work too.
    if (runs.length === 1) Object.assign(cell.parentElement,{className:'press',onclick:() => use(runs[0])});
  }
  list.querySelector('.part').append(make('small','',' Press a key, or click it here'));
  list.addEventListener('keydown',event => {
    const run = event.key.length === 1 && press[event.key.toLowerCase()];
    if (!run || event.metaKey || event.ctrlKey || event.altKey) return;
    // The page has its own keys, which would do the same thing again.
    event.preventDefault();
    event.stopPropagation();
    if (!event.repeat) use(event.key === '?' ? () => {} : run);
  });
}

// A key that changed nothing says why, in a yellow notice beside what it would have changed.
// A second press makes a new notice, so it flashes again.
export function notice(box, key, why) {
  const line = make('span','nothing',' '+why);
  line.setAttribute('role','alert');
  line.prepend(make('strong','',key+' changed nothing.'));
  box.append(line);
  line.scrollIntoView({block:'nearest'});
}
