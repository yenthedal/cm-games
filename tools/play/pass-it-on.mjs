// First shift: the best forms. Second shift: every word once and in order, then the best forms.
import * as L from '../../games/pass-it-on/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/pass-it-on/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let k = 0; k < 5; k++) { const q = all[r][k], l = r && !k ? L.HABITS.plain() : L.best(q).l; await w(200); if (!k) { await shot(`2-form${r}`); await audit('form'); } for (const x of l) await page.click(`#bank [data-w="${x}"]`); if (r === 0 && !k) { await page.click('#form button:nth-child(2)'); await shot('3-mark'); await page.click('#bank [data-w="4"]'); await page.click('#form button:nth-child(2)'); await page.click('#form button:nth-child(2)'); } if (!k) await shot(`4-ready${r}`); await page.click('#go'); await w(420); if (!k) await shot(`5-desk${r}`); await page.waitForFunction(() => /Next|Finish/.test(document.querySelector('#go').textContent)); if (!k) await shot(`6-arrived${r}`); await page.click('#go'); }
    await w(1700); await shot(`7-result${r}`); await page.click('#on');
  }
  await w(300); await shot('8-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('9-more');
};
