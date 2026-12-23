// Three people. Round 1: half hidden. Round 2: everything shown, old drawings checked.
import * as L from '../../games/five-owners/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms); await page.goto(`${base}/games/five-owners/index.html`); await w(1900); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.locator('#people button').nth(2).click(); await page.click('.start .go');
  for (const r of [0, 1]) {
    const road = L.makeRoad(1, r); await w(400); if (r) { await shot('5-talk'); await page.click('#act'); }
    for (const o of [0, 1, 2]) { await w(300); if (!r && !o) await shot('2-pass'); await page.click('.pass .go'); const mine = road.lines.filter(l => l.o === o); for (const [i, l] of mine.entries()) { const n = r ? (l.old ? 2 : 1) : i % 2; for (let k = 0; k < n; k++) await page.click(`.own[data-l="${l.id}"]`); } await w(150); if (o === 1) { await shot(`${3 + r * 3}-choose`); await audit('choose'); } await page.click('#act'); }
    await page.waitForSelector('#act:visible'); await shot(`${3 + r * 3}-table`); await page.click('#act');
    for (let b = 0; b < 6; b++) { await w(150); if (b === 2) { await shot(`${4 + r * 3}-dig`); await audit('dig'); } await page.locator('.lane:not(.used)').first().click(); await page.waitForSelector('#act:visible'); await w(300); if (b === 1 || b === 4) await shot(`${4 + r * 3}-out${b}`); await page.click('#act'); }
    await w(1900); await shot(`${4 + r * 3}-result`); await page.click('#on');
  }
  await w(3400); await shot('8-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.9)); await shot('9-more');
};
