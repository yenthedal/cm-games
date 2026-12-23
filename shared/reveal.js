// The last part of every game: the result code. Unstyled; each game gives it a look.
import { makeCode } from './result-code.js';
export function mountCode(el, info) {
  const code = makeCode(info);
  el.innerHTML = `<p class="code-label">Read this out for the scoreboard</p><output class="code">${code}</output><button type="button" class="copy">Copy</button>`;
  el.querySelector('.copy').addEventListener('click', async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(code); b.textContent = 'Copied'; }
    catch { b.textContent = 'Press and hold the code'; }
  });
  return code;
}
