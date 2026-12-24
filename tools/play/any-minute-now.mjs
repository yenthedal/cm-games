import * as L from '../../games/any-minute-now/logic.js';
import { SPOTS } from '../../games/any-minute-now/building.js';
export default async ({ page, base, shot, audit, size }) => {
  const w = ms => page.waitForTimeout(ms), days = L.makeDays(1);
  await page.goto(`${base}/games/any-minute-now/index.html`); await w(500); await shot('1-start'); await audit('start');
  await page.fill('#team', 'Chai'); await page.click('#begin button'); await w(300); await shot('2-far'); await w(1700); await shot('3-near'); await audit('play');
  // Taps a place in the drawing, dragging to it first when it is off screen
  const tap = async ([x, y]) => { for (let i = 0; i < 12; i++) { const b = await page.locator('#world').boundingBox(), k = b.width / 1600, v = page.viewportSize(), px = b.x + x * k, py = b.y + y * k, ok = px > 20 && px < v.width - 20 && py > 150 && py < v.height - 100 || v.width > 900; if (ok) { await page.mouse.move(px, py); await page.mouse.down(); await page.mouse.up(); return; } const mx = v.width / 2, my = v.height / 2; await page.mouse.move(mx, my); await page.mouse.down(); await page.mouse.move(mx + Math.max(-150, Math.min(150, mx - px)), my + Math.max(-150, Math.min(150, my - py)), { steps: 3 }); await page.mouse.up(); } console.log(size, 'could not reach', x, y); };
  await tap([400, 442]); await w(700); await shot('4-wrong');
  for (const r of [0, 1]) { const list = days[r].slice(0, r ? 6 : 9); for (const id of list) { await tap(SPOTS[id].at); await w(120); if (id === list[3]) { await w(700); await shot(`5-found${r}`); } } if (r) { await page.click('#help'); await page.click('#host'); await page.click('#host'); } else { await page.waitForSelector('#on:not([hidden])'); await w(500); await shot('6-comic'); await page.click('#on'); await w(2100); } }
  await w(300); await shot('7-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code')); await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight)); await w(100); await shot('8-more');
};
