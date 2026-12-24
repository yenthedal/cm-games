// Morning: the right days. Evening: looks at each trouble alone in the first three cases.
import * as L from '../../games/not-my-fault/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/not-my-fault/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (let k = 0; k < 5; k++) { const c = all[r][k], d = r && k < 3 ? L.alone(c) : L.given(c); await w(150); if (!k) { await shot(`2-case${r}`); await audit('case'); } for (const i of d) await page.click(`#days button:nth-child(${i})`); if (!k) await shot(`3-ready${r}`); await page.click('#go'); await page.waitForFunction(() => /Next|home/.test(document.querySelector('#go').textContent)); if (k < 2) await shot(`4-court${r}${k}`); await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
