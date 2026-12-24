// Rules only, no screen code. One card is face down. People say which suit it is, some for coins. You bet with a word: how sure are you?
import { rng } from '../../shared/random.js';
import { HANDS, BIG, WHO, BETS } from './data.js';
// people: {who, says, free, price, echo}. echo: only repeats this other person. open: list of the people already heard
export const chances = (hand, open) => { const w = [0, 1, 2, 3].map(s => open.reduce((q, i) => { const t = hand.people[i]; return t.echo !== undefined ? q : q * (t.says === s ? WHO[t.who].p : (1 - WHO[t.who].p) / 3); }, 1)), sum = w.reduce((a, b) => a + b, 0); return w.map(v => v / sum); };
export const worth = (hand, p, b) => (hand.big ? BIG : 1) * (p * BETS[b][1] - (1 - p) * BETS[b][2]);
export const bestBet = (hand, p) => [0, 1, 2, 3].reduce((a, b) => worth(hand, p, b) > worth(hand, p, a) + 1e-9 ? b : a, 0);
// The value of the best play from here: bet now, or ask one more and go on. says: what was heard so far (by person)
function value(hand, says) {
  const ch = post(hand, says), p = Math.max(...ch); let v = worth(hand, p, bestBet(hand, p)), ask = null;
  hand.people.forEach((t, i) => { if (says[i] !== undefined || t.echo !== undefined) return; let e = -t.price; const q = WHO[t.who].p; for (let s = 0; s < 4; s++) { const pr = ch.reduce((a, c, k) => a + c * (k === s ? q : (1 - q) / 3), 0); if (pr > 1e-12) { const n = [...says]; n[i] = s; e += pr * value(hand, n).v; } } if (e > v + 1e-9) { v = e; ask = i; } }); return { v, ask };
}
const post = (hand, says) => { const w = [0, 1, 2, 3].map(s => says.reduce((q, r, i) => r === undefined || hand.people[i].echo !== undefined ? q : q * (r === s ? WHO[hand.people[i].who].p : (1 - WHO[hand.people[i].who].p) / 3), 1)), sum = w.reduce((a, b) => a + b, 0); return w.map(v => v / sum); };
const heard = (hand, open) => hand.people.map((t, i) => open.includes(i) ? t.says : undefined);
export const free = hand => hand.people.map((_, i) => i).filter(i => hand.people[i].free);
export const plan = (hand, open) => value(hand, heard(hand, open));
// What one question loses on average against the best play, and what a bet loses
export const askLoss = (hand, open, i) => { const says = heard(hand, open), t = hand.people[i], v = value(hand, says).v; if (t.echo !== undefined) return t.price; const ch = post(hand, says), q = WHO[t.who].p; let e = -t.price; for (let s = 0; s < 4; s++) { const pr = ch.reduce((a, c, k) => a + c * (k === s ? q : (1 - q) / 3), 0); if (pr > 1e-12) { const n = [...says]; n[i] = s; e += pr * value(hand, n).v; } } return v - e; };
export const betLoss = (hand, open, suit, b) => plan(hand, open).v - worth(hand, chances(hand, open)[suit], b);
export const spent = (hand, open) => open.reduce((s, i) => s + (hand.people[i].free ? 0 : hand.people[i].price), 0);
export const coins = (hand, open, suit, b) => (hand.big ? BIG : 1) * (suit === hand.suit ? BETS[b][1] : -BETS[b][2]) - spent(hand, open);
// Habits. Each gives {open, suit, bet}. votes: believes every voice, also the echoes. swear: the loudest word always. corner: always looks. never: never asks
const top = ch => ch.indexOf(Math.max(...ch));
export function best(hand) { let open = free(hand); for (;;) { const a = plan(hand, open).ask; if (a === null) break; open = [...open, a]; } const ch = chances(hand, open), s = top(ch); return { open, suit: s, bet: bestBet(hand, ch[s]) }; }
export const never = hand => { const open = free(hand), ch = chances(hand, open), s = top(ch); return { open, suit: s, bet: bestBet(hand, ch[s]) }; };
export const votes = hand => { const open = free(hand), h = { ...hand, people: hand.people.map(t => ({ ...t, echo: undefined })) }, ch = chances(h, open), s = top(ch); return { open, suit: s, bet: bestBet(hand, ch[s]) }; };
export const swear = hand => ({ ...never(hand), bet: 3 });
export const corner = hand => { const i = hand.people.findIndex(t => t.who === 'corner'); return { open: [...free(hand), i], suit: hand.suit, bet: 3 }; };
export const loss = (hand, { open, suit, bet }) => { let l = 0, now = free(hand); for (const i of open.filter(q => !hand.people[q].free)) { l += askLoss(hand, now, i); now = [...now, i]; } return l + betLoss(hand, now, suit, bet); };
export function makeHand(r, round, kind) {
  for (;;) {
    const suit = r.int(0, 3), speak = who => r.next() < WHO[who].p ? suit : r.pick([0, 1, 2, 3].filter(s => s !== suit)), person = (who, f) => ({ who, says: speak(who), free: f, price: r.int(...WHO[who].price) });
    const small = r.shuffle(['barber', 'postman', 'maid']), n = kind.echo ? 1 : 2, people = small.slice(0, n).map(w => person(w, true)); if (kind.echo) for (const w of small.slice(1)) people.push({ ...person(w, true), says: people[0].says, echo: 0 }); else people.push(person(small[2], false)); people.push(person('mirror', false), person('corner', false));
    const hand = { suit, big: !!kind.big, people }, v = loss(hand, votes(hand)); if (kind.echo && v < (kind.big ? 25 : 8)) continue; return hand;
  }
}
export const makeGame = seed => { const r = rng(seed * 6151 + 54); return [0, 1].map(round => r.shuffle(round ? [{ echo: true, big: true }, { echo: true, big: true }, { echo: true }, { echo: true }, { big: true }, {}] : Array.from({ length: HANDS }, () => ({}))).map(k => makeHand(r, round, k))); };
export const stars = lost => lost <= 25 ? 3 : lost <= 80 ? 2 : 1;
