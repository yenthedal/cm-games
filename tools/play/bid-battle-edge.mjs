// Never bids: posters time out. Then one early win and a skip. Reduced motion on laptop. Also a small phone check that nothing is cut off.
export default async ({ page, base, shot, size }) => {
  await page.clock.install(); await page.emulateMedia({ reducedMotion: size === 'laptop' ? 'reduce' : 'no-preference' }); const w = ms => page.clock.runFor(ms);
  await page.goto(`${base}/games/bid-battle/index.html`); await page.click('#begin button'); await w(300); await page.click('.type[data-d="-5"]'); await w(28000); await w(3000); console.log(size, 'touched and timed out:', await page.textContent('.verdict'));
  for (let i = 0; i < 80 && await page.locator('[data-screen=play]').isVisible(); i++) await w(5000);
  await w(2500); await shot('day'); console.log(size, await page.textContent('#rtitle'), await page.textContent('#rline')); await page.click('#on'); await w(200); await page.click('#help'); await page.click('#host'); await page.click('#host'); await w(300); console.log(size, await page.textContent('#byline'));
};
