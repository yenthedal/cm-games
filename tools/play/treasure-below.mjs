import * as L from '../../games/treasure-below/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms);
  await page.goto(`${base}/games/treasure-below/index.html`); await w(500); await shot('1-start'); await audit('start');
  await page.fill('#team', 'Chai'); await page.click('#begin button'); await w(400); await shot('2-play'); await audit('play');
  for (const r of [0, 1]) {
    const g = L.makeGarden(1, r), n = L.neighbour(g); let k = 0;
    if (r === 0) { await page.click('.toolbtn[data-tool=dig]'); await page.locator(`#garden [data-i="${g.lines[0].cells[5]}"]`).click(); await w(700); await shot('3-hit'); await w(1200); }
    for (const [tool, i] of n.steps) {
      await page.click(`.toolbtn[data-tool=${tool}]`); await page.locator(`#garden [data-i="${i}"]`).click(); await w(tool === 'dig' ? 480 : 40); k++;
      if (r === 0 && k === 23) { await w(900); await shot('4-rain'); await w(1300); } if (k === n.steps.length - 6) await shot(r ? '6-round2' : '5-late');
    }
    await page.waitForSelector('#on:not([hidden])'); await w(300); if (!r) await shot('7-result'); await page.click('#on'); await w(300);
  }
  await shot('8-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code'));
  await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 1.3)); await shot('9-more');
};
