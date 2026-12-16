// Library labs keep ballot edits in the current tab. Links share only a
// lesson, the display mode and (for Bloc) the requested number of winners.
export const el = id => document.getElementById(id);
export const params = new URLSearchParams(location.search);
export const scenario = el('scenario');
let charts = params.get('report') === 'steps';

export function add(parent, tag, text, style) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (style) node.className = style;
  parent.append(node);
  return node;
}

export function dialog(id) {
  el(id).showModal();
  el(id).scrollTop = 0;
}

export function download(id, text, name) {
  el(id).href = 'data:text/plain;charset=utf-8,'+encodeURIComponent(text);
  el(id).download = name+'.txt';
}

let timer;
export function updateAddress() {
  clearTimeout(timer);
  timer = setTimeout(() => {
    const url = new URL(location.href);
    url.searchParams.set('scenario',scenario.value);
    if (el('seats')) url.searchParams.set('seats',el('seats').value);
    url.searchParams.set('report',el('report').open ? 'advanced' : charts ? 'steps' : 'text');
    if (url.href !== location.href) history.replaceState(null,'',url);
  },125);
}

export function showView() {
  el('lab').classList.toggle('text',!charts);
  el('live-text').hidden = charts;
  el('charts').hidden = !charts;
  el('show-text').setAttribute('aria-pressed',String(!charts));
  el('show-charts').setAttribute('aria-pressed',String(charts));
  updateAddress();
}

function neighbor(delta) {
  return (scenario.selectedIndex+delta+scenario.length)%scenario.length;
}

export function startLab(lessons, method, load, fullReport) {
  for (const [key,example] of Object.entries(lessons)) {
    scenario.add(new Option(example.title,key));
    const li = add(el('sequence'),'li','');
    const link = add(li,'a',example.title);
    link.href = '?scenario='+key;
    link.target = '_blank';
    link.rel = 'noopener';
    li.append(' · '+example.question+' '+example.lesson);
  }
  if (Object.hasOwn(lessons,params.get('scenario'))) scenario.value = params.get('scenario');

  function openLesson(requested) {
    el('sums').open = false;
    el('live-text').scrollTop = 0;
    el('rows').closest('.grid').scrollTop = 0;
    for (const option of scenario.options) option.text = lessons[option.value].title;
    el('position').textContent = (scenario.selectedIndex+1)+' of '+scenario.length;
    el('previous').title = 'Previous · '+scenario.options[neighbor(-1)].text;
    el('next').title = 'Next · '+scenario.options[neighbor(1)].text;
    const item = lessons[scenario.value];
    el('tip').textContent = item.question;
    if (item.source) {
      el('hastings').href = '../'+item.source.replace('cases/','cases/cases_pages/').replace('_main/','_main/_main_pages/')+'.html#what-the-engine-says';
      el('bettervoting').hidden = !item.bv;
      if (item.bv) el('bettervoting').href = 'https://bettervoting.com/'+item.bv+'/results';
    }
    load(item, requested);
  }

  el('help').onclick = () => dialog('instructions');
  el('guide').onclick = () => dialog('lessons');
  el('advanced').onclick = fullReport;
  el('report').onclose = updateAddress;
  el('method').onchange = () => {
    const option = el('method').selectedOptions[0];
    const url = new URL(option.dataset.url ?? el('lab-'+option.value).href);
    if (lessons[scenario.value].pair && option.value === 'star') url.searchParams.set('scenario',scenario.value);
    if (charts) url.searchParams.set('report','steps');
    el('method').value = method;
    location.assign(url);
  };
  for (const [id,delta] of [['previous',-1],['next',1]]) {
    el(id).onclick = () => { scenario.selectedIndex = neighbor(delta); openLesson(); };
  }
  el('reset').onclick = scenario.onchange = () => openLesson();
  el('show-text').onclick = () => { charts = false; showView(); };
  el('show-charts').onclick = () => { charts = true; showView(); };
  openLesson(params.get('seats'));
  el('lab').hidden = false;
  if (params.get('report') === 'advanced') fullReport();
}
