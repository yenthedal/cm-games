// Days 1 to 3 by the rules. Day 4 forgets the rooms next door.
import * as L from '../../games/grandma-says-no/logic.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), all = L.makeGame(1).flat(); await page.goto(`${base}/games/grandma-says-no/index.html`); await w(400); await shot('1-start'); await audit('start'); await page.fill('#team', 'Chai'); await page.click('#begin .go');
  for (const [n, day] of all.entries()) {
    let guests = []; await page.waitForSelector('#go', { state: 'visible' }); await shot(`2-day${n}`); await page.click('#go');
    for (const [i, v] of day.visitors.entries()) { await page.waitForFunction(k => +document.querySelector('#left').textContent === k && document.querySelector('.come'), 12 - i); if (i === 6) { await w(350); await shot(`3-ask${n}`); if (!n) await audit('ask'); } const yes = (n > 2 ? L.here : L.perfect)(day, guests, v), a = L.answer(day, guests, v, yes); await page.click(yes ? '#yes' : '#no'); await w(70); if (!a.right || i === 6) await shot(`4-${a.right ? 'right' : 'oops'}${n}`); guests = a.guests; await page.keyboard.press('Shift'); }
    if (n % 2) { await page.waitForSelector('#on', { state: 'visible' }); await w(1700); await shot(`5-result${n}`); await page.click('#on'); }
  }
  await w(300); await shot('6-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 0.85)); await shot('7-more');
};
