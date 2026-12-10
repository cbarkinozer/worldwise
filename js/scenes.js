// Small looping/one-shot SVG animations shown inside the reading panel (pure SVG + CSS, no libraries).
const Scenes = (() => {
  const css = `
  @keyframes swing { 0%,100% { transform: rotate(-14deg) } 50% { transform: rotate(14deg) } }
  @keyframes draw { to { stroke-dashoffset: 0 } }
  @keyframes flicker { 0%,100% { transform: scaleY(1) } 50% { transform: scaleY(1.25) translateY(-2px) } }
  @keyframes fadeout { to { opacity: 0 } }
  @keyframes fadein { from { opacity: 0 } to { opacity: 1 } }
  @keyframes sail { from { transform: translateX(-120px) } to { transform: translateX(330px) } }
  @keyframes bob { 0%,100% { transform: translateY(0) rotate(-2deg) } 50% { transform: translateY(4px) rotate(2deg) } }
  @keyframes wave { from { transform: translateX(0) } to { transform: translateX(-40px) } }
  @keyframes launch { 0% { transform: translateY(0) } 20% { transform: translateY(0) } 100% { transform: translateY(-260px) } }
  @keyframes smoke { from { opacity: .8; transform: scale(.4) } to { opacity: 0; transform: scale(2.2) translateY(30px) } }
  @keyframes note { 0% { opacity: 0; transform: translate(0,0) } 20% { opacity: 1 } 100% { opacity: 0; transform: translate(40px,-110px) rotate(20deg) } }
  @keyframes climb { 0% { transform: translate(0,0) } 100% { transform: translate(230px,-92px) } }
  @keyframes geyser { 0%,30% { transform: scaleY(.05) } 45% { transform: scaleY(1) } 75% { transform: scaleY(.95) } 100% { transform: scaleY(.05) } }
  @keyframes burst { 0% { transform: scale(0); opacity: 1 } 80% { opacity: 1 } 100% { transform: scale(1); opacity: 0 } }
  @keyframes rise2 { from { transform: translateY(120px) } to { transform: translateY(0) } }
  .sc-bell { transform-origin: 160px 40px; animation: swing 2.2s ease-in-out infinite; }
  .sc-crack { stroke-dasharray: 120; stroke-dashoffset: 120; animation: draw 1.5s 2.4s forwards; }
  .sc-flame { transform-box: fill-box; transform-origin: bottom; animation: flicker .5s ease-in-out infinite, fadeout 1s 4.5s forwards; }
  .sc-burnt { animation: fadeout 1.2s 5s forwards; }
  .sc-white { opacity: 0; animation: fadein 1.2s 5.4s forwards; }
  .sc-ship { animation: sail 9s linear infinite; }
  .sc-ship g { animation: bob 2s ease-in-out infinite; transform-origin: 40px 60px; }
  .sc-wave { animation: wave 2s linear infinite; }
  .sc-rocket { animation: launch 5s ease-in 1 forwards; }
  .sc-smoke { transform-box: fill-box; transform-origin: center; animation: smoke 1.2s ease-out infinite; }
  .sc-note { animation: note 3s ease-out infinite; }
  .sc-car { animation: climb 6s ease-in-out infinite alternate; }
  .sc-geyser { transform-box: fill-box; transform-origin: bottom; animation: geyser 5s ease-in-out infinite; }
  .sc-fw { transform-box: fill-box; transform-origin: center; animation: burst 1.8s ease-out infinite; }
  .sc-rise { animation: rise2 2s ease-out forwards; }
  `;
  const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);
  const T = (x, y, s, size = 13, extra = '') => `<text x="${x}" y="${y}" font-family="Fraunces, Georgia, serif" font-size="${size}" fill="#1d1b18" text-anchor="middle" ${extra}>${s}</text>`;

  const svgs = {
    bell: () => `<svg viewBox="0 0 320 200">
      <rect x="90" y="28" width="140" height="10" rx="3" fill="#6b4a2b"/>
      <g class="sc-bell">
        <path d="M160 40 C125 40 118 70 116 100 C114 128 104 140 96 150 L224 150 C216 140 206 128 204 100 C202 70 195 40 160 40Z" fill="#8a6a3a" stroke="#5a4320" stroke-width="2"/>
        <rect x="92" y="148" width="136" height="10" rx="4" fill="#6f5530"/>
        <circle cx="160" cy="166" r="8" fill="#5a4320"/>
        <path class="sc-crack" d="M150 150 L154 128 L148 112 L155 96 L151 78" fill="none" stroke="#2a1c0c" stroke-width="2.5"/>
        ${T(160, 118, 'PROCLAIM LIBERTY', 9, 'fill="#f3e2b8"')}
      </g>
      ${T(160, 192, '1776 · “Ülkenin her yerinde özgürlüğü ilan edin”', 12)}
    </svg>`,
    whfire: () => `<svg viewBox="0 0 320 200">
      <rect x="0" y="170" width="320" height="30" fill="#7aa35a"/>
      <g class="sc-burnt"><rect x="70" y="90" width="180" height="80" fill="#9b8e7e"/><polygon points="130,90 160,62 190,90" fill="#8a7d6d"/>
        ${[90, 115, 140, 165, 190, 215].map(x => `<rect x="${x}" y="100" width="8" height="70" fill="#7a6e60"/>`).join('')}</g>
      <g class="sc-white"><rect x="70" y="90" width="180" height="80" fill="#fff" stroke="#bbb"/><polygon points="130,90 160,62 190,90" fill="#fff" stroke="#bbb"/>
        ${[90, 115, 140, 165, 190, 215].map(x => `<rect x="${x}" y="100" width="8" height="70" fill="#eee" stroke="#ccc"/>`).join('')}
        ${T(160, 40, 'Yeniden inşa edildi, beyaza boyandı', 13)}</g>
      ${[[95, 70], [130, 50], [165, 45], [200, 55], [230, 72]].map(([x, y], i) => `<path class="sc-flame" style="animation-delay:${i * .12}s,4.5s" d="M${x} 95 C${x - 18} ${y + 20} ${x - 4} ${y + 6} ${x} ${y} C${x + 4} ${y + 6} ${x + 18} ${y + 20} ${x} 95Z" fill="${i % 2 ? '#f39c12' : '#e2541b'}"/>`).join('')}
      ${T(160, 192, '24 Ağustos 1814 · İngiliz askerleri Washington\'u yakıyor', 11)}
    </svg>`,
    mayflower: () => `<svg viewBox="0 0 320 200">
      <rect width="320" height="200" fill="#dbe9f3"/>
      <g class="sc-ship"><g>
        <path d="M0 60 L80 60 L70 80 L10 80Z" fill="#6b4a2b"/>
        <rect x="38" y="10" width="3" height="50" fill="#3b2a18"/><path d="M41 14 L70 30 L41 46Z" fill="#f3ead7"/><path d="M38 18 L14 32 L38 46Z" fill="#efe4cc"/>
      </g></g>
      <g class="sc-wave">${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 40} 140 q10 -8 20 0 t20 0" fill="none" stroke="#5b8db8" stroke-width="3"/>`).join('')}
        <rect x="0" y="142" width="520" height="60" fill="#5b8db8"/></g>
      ${T(160, 30, '1620 · Mayflower, 66 günde Atlantik\'i geçiyor', 12)}
    </svg>`,
    rocket: () => `<svg viewBox="0 0 320 200">
      <rect width="320" height="200" fill="#0d1b2a"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 73) % 320}" cy="${(i * 37) % 160}" r="${i % 3 ? .8 : 1.4}" fill="#fff"/>`).join('')}
      <circle cx="270" cy="40" r="18" fill="#ddd"/><circle cx="264" cy="36" r="3" fill="#bbb"/><circle cx="276" cy="46" r="4" fill="#bbb"/>
      <g class="sc-rocket"><rect x="150" y="110" width="20" height="60" rx="10" fill="#f5f5f5"/><polygon points="150,120 160,90 170,120" fill="#e34948"/>
        <polygon points="150,160 138,178 150,172" fill="#e34948"/><polygon points="170,160 182,178 170,172" fill="#e34948"/>
        ${[0, .3, .6, .9].map(d => `<circle class="sc-smoke" style="animation-delay:${d}s" cx="160" cy="182" r="10" fill="#f39c12"/>`).join('')}</g>
      <rect x="0" y="185" width="320" height="15" fill="#333"/>
      ${T(160, 20, '20 Temmuz 1969 · İnsan Ay\'da', 13, 'fill="#fff"')}
    </svg>`,
    jazz: () => `<svg viewBox="0 0 320 200">
      <rect width="320" height="200" fill="#2b1d3a"/>
      ${[[50, 40], [110, 30], [170, 50], [230, 35]].map(([x, y]) => `<g><rect x="${x}" y="${y}" width="40" height="120" fill="#3d2a52"/>${[0, 1, 2].map(r => `<rect x="${x + 8}" y="${y + 15 + r * 30}" width="10" height="16" fill="#f3c969"/><rect x="${x + 22}" y="${y + 15 + r * 30}" width="10" height="16" fill="#f3c969"/>`).join('')}</g>`).join('')}
      <path d="M40 150 L280 150" stroke="#c9a14a" stroke-width="3"/>
      <g transform="translate(130 150)"><path d="M0 0 L30 -40 L36 -40 L52 -18 Q60 -10 50 -2 Z" fill="#e8b84a" stroke="#a07a1c"/><circle cx="54" cy="-8" r="9" fill="#e8b84a" stroke="#a07a1c"/></g>
      ${[0, .7, 1.4, 2.1].map((d, i) => `<text class="sc-note" style="animation-delay:${d}s" x="${190 + i * 6}" y="140" font-size="22" fill="#f3c969">${i % 2 ? '♪' : '♫'}</text>`).join('')}
      ${T(160, 185, 'New Orleans · Caz burada doğdu', 13, 'fill="#fff"')}
    </svg>`,
    cablecar: () => `<svg viewBox="0 0 320 200">
      <rect width="320" height="200" fill="#e7f0f6"/>
      <polygon points="0,190 320,190 320,80 0,180" fill="#c8b89a"/><line x1="0" y1="176" x2="320" y2="84" stroke="#555" stroke-width="2"/>
      <g class="sc-car"><g transform="translate(30 150) rotate(-21.8)"><rect x="0" y="-26" width="60" height="26" rx="3" fill="#b23a2e"/><rect x="4" y="-22" width="52" height="9" fill="#f3e2b8"/><rect x="-4" y="-30" width="68" height="5" fill="#6b4a2b"/>
        <circle cx="12" cy="2" r="4" fill="#333"/><circle cx="48" cy="2" r="4" fill="#333"/></g></g>
      ${T(160, 30, 'San Francisco · 1873\'ten beri teleferik tramvay', 12)}
    </svg>`,
    geyser: () => `<svg viewBox="0 0 320 200">
      <rect width="320" height="200" fill="#dbeaf5"/><path d="M0 140 Q80 120 160 135 T320 130 L320 200 L0 200Z" fill="#c9b98d"/>
      <path class="sc-geyser" d="M150 140 C140 100 135 60 148 20 C155 10 165 10 172 20 C185 60 180 100 170 140Z" fill="#fff" stroke="#cfe3f2"/>
      <ellipse cx="160" cy="142" rx="30" ry="6" fill="#8fb5c9"/>
      ${T(160, 188, 'Old Faithful · ~90 dakikada bir fışkırır', 12)}
    </svg>`,
    fireworks: () => `<svg viewBox="0 0 320 200">
      <rect width="320" height="200" fill="#0d1b2a"/>
      ${[[80, 60, '#e34948', 0], [170, 45, '#fff', .6], [250, 70, '#2a78d6', 1.1], [130, 90, '#eda100', 1.5]].map(([x, y, c, d]) => `<g class="sc-fw" style="animation-delay:${d}s">${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${x}" y1="${y}" x2="${x + Math.cos(a) * 34}" y2="${y + Math.sin(a) * 34}" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>`; }).join('')}</g>`).join('')}
      <rect x="0" y="170" width="320" height="30" fill="#1b2a3a"/>
      ${T(160, 190, '4 Temmuz · Bağımsızlık Günü', 13, 'fill="#fff"')}
    </svg>`,
    skyline: () => `<svg viewBox="0 0 320 200">
      <defs><linearGradient id="sk" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f7b267"/><stop offset="1" stop-color="#f4845f"/></linearGradient></defs>
      <rect width="320" height="200" fill="url(#sk)"/>
      <g class="sc-rise">${[[10, 120, 30], [45, 80, 28], [78, 40, 22], [104, 100, 30], [140, 60, 26], [150, 20, 6], [170, 90, 34], [210, 70, 24], [238, 110, 30], [272, 85, 36]].map(([x, h, w]) => `<rect x="${x}" y="${170 - h}" width="${w}" height="${h}" fill="#2b2d42"/>`).join('')}</g>
      <rect y="170" width="320" height="30" fill="#1d1b18"/>
      ${T(160, 192, 'New York · Hiç uyumayan şehir', 13, 'fill="#fff"')}
    </svg>`,
  };

  const SFX = {
    bell: () => { Sound.fx.bell(); setTimeout(() => Sound.fx.stamp(), 2400); },
    whfire: () => Sound.fx.crackle(4.5),
    rocket: () => { Sound.fx.rumble(5); },
    geyser: () => setTimeout(() => Sound.fx.hiss(2.5), 1400),
    fireworks: () => [0, 0.6, 1.1, 1.5].forEach(t => Sound.fx.firework(t)),
    cablecar: () => Sound.fx.cablebell(),
  };
  function mount(el, name) {
    el.className = 'scene';
    const draw = () => {
      el.innerHTML = svgs[name]() + '<button class="replay">↻ tekrar</button>';
      el.querySelector('.replay').onclick = draw;
      if (SFX[name]) SFX[name]();
    };
    draw();
  }
  return { mount };
})();
