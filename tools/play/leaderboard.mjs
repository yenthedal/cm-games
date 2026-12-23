import { makeCode } from '../../shared/result-code.js';
export default async ({ page, base, shot, audit }) => {
  await page.goto(`${base}/leaderboard/index.html`); await page.fill('#code', '04-CHAI-1-226-8'); await page.click('#add button'); 
  if (!/wrong/.test(await page.textContent('#say'))) console.log('BAD CODE ACCEPTED');
  for (const [team, score] of [['CHAI', 226], ['DOSA', 241], ['MIRCHI', 233], ['BRIDGE77', 264], ['PAAN', 241]]) { await page.fill('#code', makeCode({ game: 4, team, seed: 1, score })); await page.click('#add button'); }
  await shot('1-list'); await audit('list'); await page.click('#drum'); await page.waitForSelector('#podium:not([hidden])'); await page.waitForTimeout(1600); await shot('2-podium');
};
