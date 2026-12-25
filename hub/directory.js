// The directory itself is plain HTML. Search and copying are optional.
const tools = document.querySelector('.tools');
const categories = [...tools.querySelectorAll('button')];
const search = tools.querySelector('input');
const empty = document.querySelector('.empty');
const statusLine = document.querySelector('#status');
let current;
function restoreDirectory() {
  const params = new URLSearchParams(location.search);
  current = categories.find(button => button.dataset.category === params.get('category')) || categories[0];
  search.value = (params.get('q') || '').slice(0, search.maxLength);
  filterProjects();
}

const projects = [...document.querySelectorAll('article')].map(card => ({
  card,
  link: card.querySelector('h2 a'),
  text: (card.textContent + ' ' + card.dataset.keywords).toLowerCase()
}));
document.querySelector('#total').textContent = projects.length;

function filterProjects() {
  const terms = search.value.toLowerCase().trim().split(/\s+/);
  const category = current.dataset.category;
  for (const button of categories) {
    button.setAttribute('aria-pressed', button === current);
  }
  let count = 0;
  for (const { card, text } of projects) {
    const inCategory = category === 'all' || card.dataset.category.split(' ').includes(category);
    card.hidden = !inCategory || !terms.every(term => text.includes(term));
    if (!card.hidden) count++;
  }
  empty.hidden = count !== 0;
  statusLine.textContent = count === 1 ? '1 project' : count + ' projects';
}

function updateDirectory() {
  filterProjects();
  const url = new URL(location.href);
  url.searchParams.delete('category');
  url.searchParams.delete('q');
  if (current !== categories[0]) url.searchParams.set('category', current.dataset.category);
  if (search.value.trim()) url.searchParams.set('q', search.value.trim());
  history.replaceState(null, '', url);
}

for (const button of categories) {
  button.addEventListener('click', () => {
    current = button;
    updateDirectory();
  });
}
search.addEventListener('input', updateDirectory);
empty.querySelector('button').addEventListener('click', () => {
  search.value = '';
  current = categories[0];
  updateDirectory();
  search.focus();
});
window.addEventListener('popstate', restoreDirectory);
restoreDirectory();
tools.hidden = false;

const toast = document.querySelector('.toast');
const fallback = document.querySelector('dialog');
let timer;
async function copyLink(url, name) {
  try {
    await navigator.clipboard.writeText(url);
    toast.textContent = name + ' link copied';
    clearTimeout(timer);
    timer = setTimeout(() => { toast.textContent = ''; }, 2300);
  } catch {
    // Browsers and embedded views can deny clipboard access.
    const input = fallback.querySelector('input');
    input.value = url;
    fallback.showModal();
    input.focus();
    input.select();
  }
}

const copyHub = document.querySelector('.copy-hub');
copyHub.hidden = false;
copyHub.addEventListener('click', () => copyLink(location.href, 'Hub'));
for (const { card, link } of projects) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy-project';
  button.title = 'Copy link to ' + link.textContent;
  button.setAttribute('aria-label', button.title);
  button.append(copyHub.querySelector('svg').cloneNode(true));
  button.addEventListener('click', () => copyLink(link.href, link.textContent));
  card.append(button);
}
