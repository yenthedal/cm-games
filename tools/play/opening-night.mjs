export default async ({ page, base, shot, audit }) => {
  const w = ms => page.waitForTimeout(ms);
  await page.goto(`${base}/games/opening-night/index.html`); await w(500); await shot('1-start'); await audit('start');
  await page.fill('#team', 'Chai'); await page.click('#begin button'); await w(1100);
  const tag = (id, n = 1) => (async () => { for (let i = 0; i < n; i++) await page.click(`[data-id=${id}] .tag`); })();
  await tag('A'); await tag('E', 2); await tag('H'); await w(500); await shot('2-play'); await audit('play');
  const ready = () => page.waitForFunction(() => !document.querySelector('#side').classList.contains('busy'));
  await page.click('#go'); await w(3200); await shot('3-truck'); await ready(); await tag('D', 2); await w(300);
  await page.click('#go'); await w(3100); await shot('4-parts'); await ready(); await tag('G'); await w(300); await shot('5-day8');
  if (await page.textContent('#total') !== '₹117k') console.log('WRONG round 1 total', await page.textContent('#total'));
  await page.click('#go'); await page.waitForSelector('#next:not([hidden])'); await w(500); await shot('6-result');
  await page.click('#next'); await w(1100); await tag('A'); await tag('E', 2); await tag('H'); await page.click('#go'); await w(2600); await shot('7-staff'); await ready(); await tag('F', 2);
  await page.click('#go'); await w(3100); await shot('8-painter'); await w(1200); await shot('9-lucky'); await ready(); await page.click('#go'); await page.waitForSelector('#next:not([hidden])'); await page.click('#next'); await w(400); await shot('a-reveal'); await audit('reveal');
  await page.evaluate(() => document.querySelector('#side').scrollTo(0, 9999)); await w(200); await shot('b-code');
};
