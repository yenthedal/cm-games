// Year 1 takes the biggest offers. Year 2 is played by the careful rule.
import * as L from '../../games/broke-billionaire/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), years = L.makeGame(1); await page.goto(`${base}/games/broke-billionaire/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const r of [0, 1]) {
    let b = L.newBooks(); for (let m = 0; m < 8; m++) { await w(480); const o = years[r].months[m], ids = r ? L.careful(years[r], b, o) : o.slice(0, 2); for (const j of ids) { await page.click(`.offer[data-id="${j.id}"]`); b = L.take(b, j); } if (m < 7) b = L.close(years[r], b); await w(120); if (m === 0 || m === 3 || m === 7) await shot(`2-m${m}-${r}`); if (m === 3 && !r) await audit('month'); await page.click('#go'); }
    await w(1700); await shot(`5-result${r}`); await page.click('#on');
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
