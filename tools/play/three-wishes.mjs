// Paper 1 is signed without reading. Paper 1 of round 2: every line judged alone. The rest: the best way.
import * as L from '../../games/three-wishes/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/three-wishes/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    for (const k of [0, 1, 2]) { const p = all[r][k], c = k ? p.top.crossed : r ? L.alone(p) : []; await w(200); if (!k) { await shot(`2-paper${r}`); await audit('paper'); } for (const i of c) await page.click(`[data-l="${i}"]`); if (k === 1) await shot(`3-crossed${r}`); await page.click('#go'); await w(900); if (!k) await shot(`4-trouble${r}`); for (let q = 0; q < 30 && !/Next|book/.test(await page.textContent('#go')); q++) { await page.keyboard.press('Shift'); await w(90); } if (k === 1) await shot(`4-good${r}`); await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
