// One building per game, each in the style of its own game. Drawn on a 240 x 360 plot; the ground is at 360.
const t = (x, y, s, size, c, font = 'serif', more = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${c}" font-family="${font}" ${more}>${s}</text>`;
const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
export const SHOPS = {
  'opening-night': `<path d="M14 62l212-4 2 302H12z" fill="#b5432e"/><path d="M6 52l228-2v14L6 66z" fill="#f4e4c1"/>
    <path d="M36 84h40v52H36z" fill="#f4e4c1"/><path d="M40 88h15v44H40zM57 88h15v44H57z" fill="#4f7a3a"/><path d="M104 84h100v52H104z" fill="#4b352b"/><path d="M108 84h28v52h-28zM172 84h28v52h-28z" fill="#4f7a3a"/><path d="M98 130h112v6H98z" fill="#f4e4c1"/>${each(10, i => `<path d="M${101 + i * 11.4} 116h3v16h-3z" fill="#f4e4c1"/>`)}
    <path d="M12 152l216-3v36l-216 2z" fill="#f4e4c1"/><path d="M17 156l206-2v27l-206 1z" fill="#35562a"/>${t(120, 176, 'OPENING NIGHT', 20, '#f2c14e', 'Yatra, Rozha, serif', 'textLength="180"')}
    <path d="M26 206h188v154H26z" fill="#f6e8c6"/><path d="M26 288h188v72H26z" fill="#4f7a3a"/><path d="M26 284h188v5H26z" fill="#cf9a35"/>
    ${each(3, i => `<path d="M${62 + i * 58} 206v20" stroke="#3b2119"/><path d="M${50 + i * 58} 234l7-9h10l7 9z" fill="#cf9a35"/><circle cx="${62 + i * 58}" cy="236" r="4" fill="#fff3c4"/>`)}
    ${each(9, i => `<path d="M${15 + i * 23.4} 185h23.4v18l-6 8h-11l-6-8z" fill="${i % 2 ? '#f4e4c1' : '#b5432e'}"/>`)}
    <path d="M32 312h70v48H32z" fill="#f4e4c1"/><path d="M29 307h77v7H29z" fill="#cf9a35"/><circle cx="66" cy="278" r="9" fill="#a86f48"/><path d="M57 276q1-12 9-12t9 12q-9-6-18 0" fill="#2a1712"/><path d="M62 278v2M70 278v2" stroke="#1d0f0b" stroke-width="2"/><path d="M54 288h24l2 20H52z" fill="#b5432e"/><path d="M130 322h72v6h-72zM163 328h6v32h-6z" fill="#8a2f22"/><path d="M146 312h9v10h-9zM178 314h12v8h-12z" fill="#b5432e"/>`,
  'domino-city': `<path d="M18 40h204v320H18z" fill="#dda321" stroke="#262b2b" stroke-width="4"/><path d="M8 26h224v24H8z" fill="#c9371f" stroke="#262b2b" stroke-width="4"/><path d="M30 26L60 2h120l30 24z" fill="#b4b8b5" stroke="#262b2b" stroke-width="4"/><path d="M24 60h9v290h-9z" fill="#fff" opacity=".5"/><path d="M210 60h8v290h-8z" fill="#000" opacity=".2"/>
    <path d="M36 66h168v44H36z" fill="#1f7a78" stroke="#262b2b" stroke-width="3"/>${t(120, 96, 'DOMINO CITY', 22, '#f3e6c4', 'Khand, sans-serif', 'textLength="150" font-weight="700"')}
    <g transform="translate(120 172)"><circle r="42" fill="#f3e6c4" stroke="#262b2b" stroke-width="4"/>${each(12, i => `<path d="M0 -38v8" stroke="#262b2b" stroke-width="3" transform="rotate(${i * 30})"/>`)}<path d="M0 0V-26M0 0L18 10" stroke="#c9371f" stroke-width="5"/><circle r="5" fill="#262b2b"/></g>
    <g transform="translate(224 172)"><path d="M0 -4h12v8H0z" fill="#5d6362"/><path d="M12 0q4 -26 20 -18q8 9 -8 18q16 9 8 18q-16 8 -20 -18z" fill="#b4b8b5" stroke="#262b2b" stroke-width="3"/></g>
    ${[[48, '#c9371f'], [132, '#1f7a78']].map(([x, c]) => `<path d="M${x} 236h60v52H${x}z" fill="#f3e6c4" stroke="#262b2b" stroke-width="3"/><path d="M${x + 10} 262h40v14H${x + 10}z" fill="${c}" stroke="#262b2b" stroke-width="2"/><circle cx="${x + 19}" cy="279" r="5" fill="#262b2b"/><circle cx="${x + 41}" cy="279" r="5" fill="#262b2b"/>`).join('')}
    <path d="M94 304q0 -14 26 -14t26 14v56H94z" fill="#1f7a78" stroke="#262b2b" stroke-width="3"/><circle cx="136" cy="332" r="3" fill="#dda321"/>${each(6, i => `<circle cx="${30 + i * 36}" cy="352" r="3" fill="#f3e6c4" stroke="#262b2b"/>`)}`,
};
