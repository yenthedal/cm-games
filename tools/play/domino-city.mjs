import * as L from '../../games/domino-city/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), towns = L.makeTowns(1);
  await page.goto(`${base}/games/domino-city/index.html`); await w(400); await shot('1-start'); await audit('start');
  await page.fill('#team', 'Chai'); await page.click('#begin button'); await w(300); await audit('play');
  for (let i = 0; i < 7; i++) {
    const want = L.best(towns[i]).set, on = await page.$$eval('.toy[aria-pressed=true]', a => a.map(e => e.dataset.toy));
    for (const id of new Set([...want, ...on])) if (want.includes(id) !== on.includes(id)) await page.locator(`[data-toy=${id}]`).dispatchEvent('click');
    if (i === 2) { await page.click('#test'); await w(1500); await shot('2-test'); }
    if (i === 3) { await shot('3-oiled'); }
    if (i === 6) await shot('4-big');
    await page.click('#crow'); if (i === 1) { await w(1500); await shot('5-crow'); }
    await page.waitForSelector('#next:not([hidden])'); if (i === 1) { await w(500); await shot('6-after'); }
    if (+await page.textContent('#coins') !== L.best(towns[i]).left && i !== 1) await w(600);
    await page.click('#next'); if (i === 3 || i === 6) { await page.waitForSelector('#on:not([hidden])'); await w(400); await shot(i === 3 ? '7-result' : '8-result'); await page.click('#on'); }
  }
  await w(300); await shot('9-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code'));
  await page.evaluate(() => document.querySelector('.manual').scrollTo(0, 9999)); await shot('a-code');
};
