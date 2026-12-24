// First film: the best spy. Second film: signs once with the open wishes only, then the best spy.
import * as L from '../../games/secret-agendas/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/secret-agendas/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  const cards = async n => { const p = L.PLANS[n]; for (let t = 0; t < 4; t++) await page.click(`#rows [data-t="${t}"][data-o="${p[t]}"]`); return p; };
  for (const r of [0, 1]) {
    for (let k = 0; k < 3; k++) { const d = all[r][k], who = r && !k ? L.HABITS.open : L.value; let m = L.start(), t = 2; await w(500); if (!k) { await shot(`2-deal${r}`); await audit('deal'); }
      for (;;) { const a = who(d, m, t), p = await cards(a.n); if (a.act === 'sign') break; await page.click('#meet'); m = L.after(d, m, p); t--; await page.waitForFunction(() => !document.querySelector('#sign').disabled); if (!k || r) { await page.click('#agents button:nth-child(1)'); await shot(`3-met${r}${t}`); await page.click('#agents button:nth-child(1)'); } }
      if (!k) await shot(`4-ready${r}`); await page.click('#sign'); await page.waitForFunction(() => /Next|end/.test(document.querySelector('#sign').textContent)); if (!k) await shot(`5-signed${r}`); await page.click('#sign'); }
    await w(1700); await shot(`6-result${r}`); await page.click('#on');
  }
  await w(300); await shot('7-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('8-more');
};
