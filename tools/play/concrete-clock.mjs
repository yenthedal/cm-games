// Plays with the planner, with a queue of trucks early on so that waste and cracks are seen.
export default async ({ page, base, shot, audit, size }) => {
  await page.clock.install(); await page.goto(`${base}/games/concrete-clock/index.html`); await page.clock.runFor(600); await shot('1-start'); await audit('start');
  await page.fill('#team', 'Chai'); await page.click('#begin button'); await page.clock.runFor(200); await shot('2-play'); await audit('play');
  await page.evaluate(async () => { globalThis.LL = await import('./logic.js'); });
  for (const r of [0, 1]) {
    const seen = new Set(), snap = async (n, ok) => { if (ok && !seen.has(n)) { seen.add(n); await shot(`${3 + r * 3}-${n}`); } };
    for (let i = 0; i < 700; i++) {
      const q = await page.evaluate(([r, i]) => { const s = concreteClock(), L = LL; if (s.over) return { over: true }; const order = L.strips(s.m), need = 3 - s.flags.length; order.filter(b => !s.bays[b] && s.job?.bay !== b && !s.flags.includes(b)).slice(0, need).forEach(b => document.querySelectorAll('#bays button')[b].click()); if (L.canCall(s) && s.calls - s.wasted < s.bays.length && ((!r && s.t < 40) || L.onTime(2)(s))) document.querySelector('#call').click(); return { t: s.t, w: s.wasted, tea: L.active(s.m, 'tea', s.t), wed: L.active(s.m, 'wedding', s.t - 18), sun: L.active(s.m, 'sun', s.t - 5), filled: s.bays.filter(Boolean).length }; }, [r, i]);
      if (q.over) break; await snap('queue', !r && q.t > 48); await snap('tea', q.tea); await snap('wedding', q.wed); await snap('sun', q.sun); await page.clock.runFor(500);
    }
    await page.clock.runFor(1500); await page.clock.runFor(2500); if (!r) await shot('8-result'); await page.click('#on'); await page.clock.runFor(300);
  }
  await shot('9-reveal'); await audit('reveal'); console.log(size, await page.textContent('#byline'), await page.textContent('.code'));
  await page.evaluate(() => document.querySelector('.reveal').scrollBy(0, innerHeight * 1.6)); await shot('99-more');
};
