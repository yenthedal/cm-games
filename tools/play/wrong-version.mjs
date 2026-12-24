// First week: the best messenger. Second week: waits for wrong notes for three evenings, then the best messenger.
import * as L from '../../games/wrong-version/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/wrong-version/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    const t = all[r]; let k = L.fresh(r), old = t.first; await w(300);
    for (let n = 0; n < 8; n++) { await page.waitForFunction(m => document.querySelector('#stage').textContent === m && !document.querySelector('#go').disabled, `${n + 1}/8`); if (!n) { await shot(`2-first${r}`); await audit('evening'); } let a = r && n < 3 ? 0 : L.solve(t, n, k).act; if (a < 0) { await page.click('#look'); k = L.clean(r, L.learn(r, k, 15, old)); a = L.solve(t, n, k, true).act; } for (let i = 0; i < 4; i++) if (a >> i & 1) await page.click(`#score [data-i="${i}"]`); if (n === 5) await shot(`3-ready${r}`); await page.click('#go'); await w(300); if (n === 2) await shot(`4-playing${r}`); k = L.send(r, k, a); old &= ~a; k = L.morning(r, L.learn(r, k, L.bits(t.plays[n]), old)); old = L.night(t, n, old); }
    await page.waitForSelector('#on', { state: 'visible' }); await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
