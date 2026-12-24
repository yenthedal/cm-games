// Calls everything, plants no flags, lets time run out, then skips. Reduced motion on laptop. Pokes the small things.
export default async ({ page, base, shot, size }) => {
  await page.clock.install(); await page.emulateMedia({ reducedMotion: size === 'laptop' ? 'reduce' : 'no-preference' });
  await page.goto(`${base}/games/concrete-clock/index.html`); await page.click('#begin button'); await page.clock.runFor(300);
  for (let i = 0; i < 60; i++) { await page.click('#call'); await page.clock.runFor(1000); if (i === 5) { await page.locator('#bays button').nth(9).click(); await page.locator('#bays button').nth(9).click(); await page.locator('#bays button').nth(9).click(); } }
  await shot('waste'); console.log(size, await page.evaluate(() => { const s = concreteClock(); return `wasted ${s.wasted}, filled ${s.bays.filter(Boolean).length}`; }));
  for (let i = 0; i < 65; i++) await page.clock.runFor(4000);
  await shot('sad'); console.log(size, await page.textContent('#rtitle')); await page.click('#on'); await page.clock.runFor(200); await page.click('#help'); await page.click('#host'); await page.click('#host'); await page.clock.runFor(200); console.log(size, await page.textContent('#byline'));
};
