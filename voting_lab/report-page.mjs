// The page with a Full report. read turns the link into ballots, and write turns them into YAML.
import {parts} from './yaml.mjs?v=2';

const el = id => document.getElementById(id);
export function reportPage({lab, file, read, write}) {
  function render() {
    const given = read(location.hash), report = given && write(given);
    for (const id of ['text','copy','save']) el(id).hidden = !report;
    el('empty').hidden = !!report;
    el('note').textContent = '';
    if (!report) return;
    document.title = 'Full report · '+(given.title || lab);
    el('text').replaceChildren(...parts(report).map(([text,kind]) => {
      if (!kind) return text;
      const node = document.createElement(kind === 'note' ? 'i' : 'b');
      node.textContent = text;
      return node;
    }));
    el('save').href = 'data:application/yaml;charset=utf-8,'+encodeURIComponent(report);
    el('save').download = file+'-'+(given.title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'') || 'report')+'.yaml';
    el('copy').onclick = async () => {
      try { await navigator.clipboard.writeText(report); el('note').textContent = 'Copied.'; }
      catch { el('note').textContent = 'This browser did not allow copying.'; }
    };
  }
  render();
  addEventListener('hashchange',render);
  window.started = true;
}
