// First feast: the best plan. Second feast: one helper for each in three turns, then the best plan.
import * as L from '../../games/almost-ready/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1); await page.goto(`${base}/games/almost-ready/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    const y = all[r]; let left = L.start(y); await w(300);
    for (let t = 0; t < 8; t++) { await page.waitForFunction(m => document.querySelector('#stage').textContent === m && !document.querySelector('#go').disabled, `${t + 1}/8`); if (!t) { await shot(`2-first${r}`); await audit('yard'); } const p = r && t < 3 ? L.HABITS.even(y, t, left) : L.best(y, t, left); while (await page.$('#yard .less')) await page.click('#yard .less'); for (let i = 0; i < 4; i++) for (let h = 0; h < p[i]; h++) await page.click(`#yard .add[data-i="${i}"]`, { position: { x: 90, y: 60 } }); if (t === 2) await shot(`3-ready${r}`); await page.click('#go'); await w(600); if (t === 4) await shot(`4-guests${r}`); left = L.turn(y, t, left, p); }
    await page.waitForSelector('#on', { state: 'visible' }); await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
