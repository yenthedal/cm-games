// First district: the best reading. Across the river: the majority for three streets, then the best reading.
import * as L from '../../games/old-map-new-city/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/old-map-new-city/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    const c = all[r]; let b = L.fresh(r); const h = [];
    for (let k = 0; k < 8; k++) { await page.waitForFunction(m => document.querySelector('#stage').textContent === m && !document.querySelector('#go').disabled, `${k + 1}/8`); await w(500); if (!k || k === 5) await shot(`2-street${r}${k}`); if (!k) await audit('street'); const t = c.streets[k], q = L.where(r, b, t.say), dug = []; for (;;) { const s = r && k < 3 ? L.HABITS.most(t, q, dug) : L.value(q, dug).spot; if (s < 0) { await page.click('#go'); break; } await page.click(`#spots [data-s="${s}"]`); dug.push(s); await w(750); if (s === t.at || dug.length > 4) break; await shot(`3-miss${r}`); } await page.waitForFunction(() => /Next|Fin/.test(document.querySelector('#go').textContent) && !document.querySelector('#go').disabled); if (k === 5) await shot(`4-found${r}`); b = L.learn(r, b, t.say, t.at); h.push(t); await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
