import { GAMES } from '../shared/games.js';
import { SHOPS } from './shops.js';
import { $, $$, esc, load, save } from '../shared/shell.js';

const topics = [...new Set(GAMES.map(g => g.topic))];
$('#topic').insertAdjacentHTML('beforeend', topics.map(t => `<option>${esc(t)}</option>`).join(''));
const url = g => `games/${g.slug}/index.html`;
$('#street').innerHTML = `<div class="row" style="--n:${GAMES.length}">${GAMES.map((g, i) => `<a class="shop" data-id="${g.id}" style="--i:${i}" href="${url(g)}"><svg viewBox="0 0 240 360" aria-hidden="true">${SHOPS[g.slug]}</svg><span class="step"><b>${esc(g.name)}</b><span>${esc(g.line)}</span><small>${g.minutes} min. ${g.mode}. Draft</small></span></a>`).join('')}</div>`;
$('#list').innerHTML = GAMES.map(g => `<li data-id="${g.id}"><a class="tap" href="${url(g)}">${esc(g.name)}</a><p>${esc(g.line)}</p><small>${g.minutes} minutes. ${g.mode}. ${esc(g.topic)}. Draft: not tested with players.</small></li>`).join('');
function filter() {
  const m = $('#mode').value, t = $('#topic').value; let n = 0;
  for (const g of GAMES) { const ok = (!m || g[m]) && (!t || g.topic === t); n += ok; $$(`[data-id="${g.id}"]`).forEach(e => { e.hidden = !ok; }); }
  $('#street').scrollLeft = 0; $('.row').style.setProperty('--n', n); $('#none').hidden = n > 0;
}
function view(list) { $('#street').hidden = list; $('#list').hidden = !list; $('#view').setAttribute('aria-pressed', list); $('#view').textContent = list ? 'Show the street' : 'Plain list'; save('cm-list', list ? '1' : '0'); }
$('#filters').addEventListener('change', filter);
$('#view').addEventListener('click', () => view($('#list').hidden));
view(load('cm-list') === '1');
