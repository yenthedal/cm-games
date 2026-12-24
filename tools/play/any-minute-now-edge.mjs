// Nobody touches the pen: everything happens on time, then the host skips. Reduced motion on laptop.
export default async ({ page, base, shot, size }) => {
  await page.clock.install(); await page.emulateMedia({ reducedMotion: size === 'laptop' ? 'reduce' : 'no-preference' });
  await page.goto(`${base}/games/any-minute-now/index.html`); await page.click('#begin button'); await page.clock.runFor(1500); await page.clock.runFor(152000); await shot('bangs'); console.log(size, await page.locator('.bang').count(), 'accidents,', await page.textContent('#cap'));
  await page.keyboard.press('ArrowUp'); await page.keyboard.press('Enter'); console.log(size, 'ink after keyboard circle', await page.getAttribute('#ink', 'aria-label'));
  await page.clock.runFor(160000); await page.clock.runFor(5000); await shot('sad'); await page.click('#help'); await page.click('#host'); await page.click('#host'); await page.clock.runFor(200); console.log(size, await page.textContent('#byline'));
};
