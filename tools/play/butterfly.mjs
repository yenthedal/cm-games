// First try of window 1: lead beside the butterfly. Everything else: the best places.
import * as L from '../../games/butterfly/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/butterfly/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  const put = async list => { for (const i of list) await page.locator(`#window [data-i="${i}"] text`).dispatchEvent('click'); };
  for (const r of [0, 1]) {
    for (let k = 0; k < 3; k++) { const g = all[r][k], bad = L.beside(g); await w(200); if (!k) { await shot(`2-window${r}`); await audit('window'); } if (!r && !k) { await put(bad); await shot('3-lead'); await page.click('#go'); await w(1200); await shot('4-crash'); await page.waitForFunction(() => /once more/.test(document.querySelector('#go').textContent)); await shot('5-end'); await audit('end'); await page.click('#go'); } await put(g.top.lead); await page.click('#go'); await page.waitForFunction(() => /Next|Sweep/.test(document.querySelector('#go').textContent)); if (!k) await shot(`6-best${r}`); await page.click('#go'); }
    await w(1700); await shot(`7-result${r}`); await page.click('#on');
  }
  await w(300); await shot('8-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('9-more');
};
