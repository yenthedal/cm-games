// Always the cheapest today, except the best house for the last two families.
import * as L from '../../games/cheap-today/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/cheap-today/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let k = 0; k < 4; k++) { const h = all[r][k], p = r && k > 1 ? h.top : L.cheap(h); await w(150); if (!k) { await shot(`2-house${r}`); await audit('house'); } for (let i = 0; i < 5; i++) { if (size === 'phone') await page.click(`#parts li:nth-child(${i + 1}) .tab`); await page.click(`[data-p="${i}"][data-o="${p[i]}"]`); } if (!k || k === 3) { await w(450); await shot(`3-ready${r}${k}`); } await page.click('#go'); if (r && !k) { await w(700); await shot('4-years'); } await page.waitForFunction(() => /Next|home/.test(document.querySelector('#go').textContent)); if (!k) await shot(`5-bill${r}`); await page.click('#go'); }
    await w(1700); await shot(`6-result${r}`); await page.click('#on');
  }
  await w(300); await shot('7-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('8-more');
};
