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
};
