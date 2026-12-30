// تنسيق نص السبورة والرسمات المتحركة والأستاذ
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]).replace('.', '٫');
const hasAr = t => /[\u0600-\u06FF]/.test(t);
const fmt = t => esc(t)
  .replace(/\[([^\]\/]+)\/([^\]]+)\]/g, '<span class="fr"><span>$1</span><span>$2</span></span>')
  .replace(/\[([^\]\/]+)\]/g, '<mark>$1</mark>')
  .replace(/([٠-٩0-9]+)\^([٠-٩0-9]+)/g, '<span class="pw" dir="rtl">$1<sup dir="rtl">$2</sup></span>');
// الإنجليزي: ترجمة السطر تحته (تتوقف داخل الاختبار)
let EG = () => false;
const trKey = x => x.replace(/[✗✓\[\]*]/g, '').replace(/_+/g, '___').replace(/\s+/g, ' ').trim(), trOf = x => { const t = EG() && EN.t[trKey(x)]; return t ? `<small class="tr" dir="rtl">${esc(t)}</small>` : ''; };
const lines = (t, cls = '') => t.split(' // ').map((x, i) => {
  const l = !hasAr(x);
  return `<span class="ln ${cls}" style="--i:${i}" dir="${l ? 'ltr' : 'rtl'}">${fmt(l ? x.replace(/←/g, '→') : x)}${trOf(x)}</span>`;
}).join('');

const FIG = {
  pic(a) { // صور كبيرة مع كلمة تحتها: «,» جنب بعض و«>» تسلسل
    const row = a.includes('>'), p = a.split(row ? '>' : ','), l = !hasAr(p.map(x => x.slice(x.indexOf(':'))).join(''));
    return `<div class="pic" dir="${l ? 'ltr' : 'rtl'}">${p.map((x, i) => { const k = x.indexOf(':'); return `<div class="a" style="--i:${i}"><i>${esc(x.slice(0, k))}</i><b dir="auto">${esc(x.slice(k + 1))}</b></div>${row && p[i + 1] ? `<em class="a" style="--i:${i + .5}">←</em>` : ''}`; }).join('')}</div>`;
  },
  arr(a) { // صفوف متساوية من الحبات
    const [r, c] = a.split('x').map(Number), s = Math.min(62, 390 / c); let o = '';
    for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) o += `<circle class="a" style="--i:${i * 1.2 + j * .15}" cx="${200 + (j - (c - 1) / 2) * -s}" cy="${s / 2 + i * s}" r="${s * .38}" fill="${['var(--o)', 'var(--s)', 'var(--v)'][i % 3]}"/>`;
    return `<svg viewBox="0 0 400 ${r * s}" style="max-width:430px">${o}</svg>`;
  },
  level(a) { // أعمدة غير متساوية ثم خط التوزيع بالتساوي
    const n = a.split(',').map(Number), m = Math.max(...n), v = n.reduce((x, y) => x + y) / n.length, h = x => x / m * 150, y = 186 - h(v);
    return `<svg viewBox="0 0 400 200" style="max-width:460px"><path d="M20 187H380" stroke="var(--w)" stroke-width="4"/>${n.map((x, i) => { const X = 300 - i * 110; return `<rect class="a" style="--i:${i}" x="${X - 38}" y="${186 - h(x)}" width="76" height="${h(x)}" rx="8" fill="var(--s)"/><text class="a" style="--i:${i}" x="${X}" y="${176 - h(x)}" font-size="27">${ar(x)}</text>`; }).join('')}<path class="a" style="--i:4" d="M20 ${y}H380" stroke="var(--y)" stroke-width="4" stroke-dasharray="10 8"/></svg>`;
  },
  trend(a) { // خط يتغير مع الوقت
    const p = a.split(',').map(x => x.split(':')), n = p.map(x => +x[1]), lo = Math.min(...n) - 3, hi = Math.max(...n), q = n.map((v, i) => [350 - i * 100, 140 - (v - lo) / (hi - lo) * 100]);
    return `<svg viewBox="0 0 400 190"><path d="M20 150H385V20" stroke="var(--w)" stroke-width="4" fill="none"/><path class="dr" pathLength="1" style="--i:1" d="M${q.map(x => x.join(' ')).join('L')}" stroke="var(--o)" stroke-width="5" fill="none"/>${q.map(([x, y], i) => `<g class="a" style="--i:${i + 1}"><circle cx="${x}" cy="${y}" r="7" fill="var(--o)"/><text x="${x}" y="${y - 14}" font-size="22">${ar(n[i])}</text></g><text x="${x - 4}" y="180" font-size="21">${esc(p[i][0])}</text>`).join('')}</svg>`;
  },
  nline(a) { // خط أعداد مقسوم عشرة أجزاء وعليه نقاط
    const [lo, hi, pts] = a.split(' '), X = v => 375 - (v - lo) / (hi - lo) * 350; let o = '';
    for (let i = 0; i <= 10; i++) { const x = 375 - i * 35; o += `<path d="M${x} ${i % 5 ? 84 : 78}V${i % 5 ? 96 : 102}" stroke="var(--w)" stroke-width="3"/>`; }
    return `<svg viewBox="0 0 400 140"><path d="M14 90H388" stroke="var(--w)" stroke-width="4"/>${o}<text x="375" y="130" font-size="25">${ar(lo)}</text><text x="25" y="130" font-size="25">${ar(hi)}</text>${pts.split(',').map((v, i) => `<g class="a" style="--i:${i + 1}"><circle cx="${X(+v)}" cy="90" r="9" fill="${i ? 'var(--g)' : 'var(--o)'}"/><text x="${X(+v) + (i ? -24 : 24)}" y="62" font-size="26" style="fill:${i ? 'var(--g)' : 'var(--o)'}">${ar(v)}</text></g>`).join('')}</svg>`;
  },
  tree(a) { // شجرة العوامل
    let out = '', k = 0;
    const node = (n, x, y, w) => {
      let f = 0; for (let i = Math.floor(Math.sqrt(n)); i > 1; i--) if (n % i == 0) { f = i; break; }
      const me = k++;
      if (f) for (const [m, s] of [[f, 1], [n / f, -1]]) {
        out += `<path class="dr" pathLength="1" style="--i:${me + .5}" d="M${x} ${y + 20}L${x + s * w} ${y + 66}" stroke="var(--dim)" stroke-width="4" fill="none"/>`;
        node(m, x + s * w, y + 88, w / 2);
      }
      out += `<g class="a" style="--i:${me}">${f ? '' : `<circle cx="${x}" cy="${y}" r="24" fill="none" stroke="var(--g)" stroke-width="4"/>`}<text x="${x}" y="${y + 10}" font-size="${f ? 34 : 29}">${ar(n)}</text></g>`;
    };
    node(+a, 200, 30, 90);
    return `<svg viewBox="0 0 400 240" style="max-width:430px">${out}</svg>`;
  },
  flow: a => `<div class="flow">${a.split('>').map((x, i, p) => `<div><span class="a" style="--i:${i}">${esc(x.replace(/^\s*\+/, ''))}</span>${p[i + 1] ? `<em class="a" style="--i:${i + .5}">${p[i + 1].trim()[0] == '+' ? '+' : '←'}</em>` : ''}</div>`).join('')}</div>`,
  cmp(a) {
    const [h, ...r] = a.split(';').map(x => x.split('|'));
    return `<table class="cmp"><tr class="a" style="--i:0">${h.map(x => `<th>${esc(x)}</th>`).join('')}</tr>${r.map((c, i) => `<tr class="a" style="--i:${i + 1}">${c.map(x => `<td>${esc(x).replace(/\/{5}/g, '<span class="tally">////</span>')}</td>`).join('')}</tr>`).join('')}</table>`;
  },
  lego(a) {
    const p = a.split(',').map(x => { const i = x.indexOf(':'); return [x.slice(0, i), x.slice(i + 1)]; }), l = !hasAr(p[0][1]);
    const c = ['var(--v)', 'var(--o)', 'var(--s)', '#f5b7d2', '#b7e3c0'];
    return `<div class="lego" dir="${l ? 'ltr' : 'rtl'}">${p.map(([k, v], i) => `<div class="a" style="--i:${i};background:${c[i]}"><small dir="auto">${esc(k)}</small>${esc(v)}</div>`).join('')}</div>`;
  },
  stairs(a) {
    const p = a.split(',').map(x => x.split(':'));
    return `<div class="stairs" style="--n:${p.length}">${p.map(([t, e], i) => `<div class="a" style="--i:${i};top:${i * 30}px">${esc(t)}${e ? `<small>${esc(e)}</small>` : ''}</div>`).join('')}</div>`;
  },
  bars(a) {
    const p = a.split(',').map(x => x.split(':')), m = Math.max(...p.map(x => +x[1]));
    return `<div style="padding-top:1.7em"><div class="bars">${p.map(([, v], i) => `<div style="--i:${i};height:${v / m * 100}%"><b>${ar(v)}</b></div>`).join('')}</div><div class="lab">${p.map(x => `<span>${esc(x[0])}</span>`).join('')}</div></div>`;
  },
  dots(a) {
    const n = a.split(',').map(Number), lo = Math.min(...n) - 1, hi = Math.max(...n) + 1, seen = {}; let o = '';
    const X = v => 370 - (v - lo) * 340 / (hi - lo);
    n.forEach((v, i) => { const h = seen[v] = (seen[v] || 0) + 1; o += `<text class="a" style="--i:${i};fill:var(--s)" x="${X(v)}" y="${150 - h * 34}" font-size="34">×</text>`; });
    for (let v = lo; v <= hi; v++) o += `<path d="M${X(v)} 142v14" stroke="var(--w)" stroke-width="3"/><text x="${X(v)}" y="186" font-size="24">${ar(v)}</text>`;
    return `<svg viewBox="0 0 400 200"><path d="M15 149H385" stroke="var(--w)" stroke-width="4"/>${o}</svg>`;
  },
  grid(a) {
    let o = ''; for (let i = 0; i < 100; i++) o += `<rect x="${(9 - Math.floor(i / 10)) * 24}" y="${(i % 10) * 24}" width="22" height="22" rx="3" ${i < +a ? `class="a" style="--i:${i * .06}" fill="var(--y)"` : 'fill="#2e4a4c"'}/>`;
    return `<svg viewBox="0 0 240 240" style="max-width:270px">${o}</svg>`;
  },
  col(a) {
    const [x, op, y] = a.split(' '), z = (op == '+' ? +x + +y : x - y).toFixed(2), s = n => ar(n);
    return `<div class="col"><div class="a" style="--i:0">${s(x)}</div><div class="a" style="--i:1">${op == '-' ? '−' : op}&nbsp;${s(y)}</div><div class="a" style="--i:5">${s(z)}</div></div>`;
  },
  frac(a) {
    const p = a.split(' ').map(x => x.split('/').map(Number));
    return `<svg viewBox="0 0 400 210" style="max-width:440px">${p.map(([n, d], k) => {
      const cx = k ? 95 : 305; let o = '';
      for (let i = 0; i < d; i++) { const q = j => { const t = -Math.PI / 2 - j * 2 * Math.PI / d; return `${cx + 75 * Math.cos(t)} ${85 + 75 * Math.sin(t)}`; }; o += `<path class="${i < n ? 'a' : ''}" style="--i:${k * 3 + i * .25}" d="M${cx} 85L${q(i)}A75 75 0 0 0 ${q(i + 1)}Z" fill="${i < n ? 'var(--o)' : '#2e4a4c'}" stroke="var(--board)" stroke-width="4"/>`; }
      return `${o}<text x="${cx}" y="188" font-size="25">${ar(n)} من ${ar(d)}</text>`;
    }).join('')}</svg>`;
  },
  scale(a) {
    const [l, r] = a.split('|');
    const pan = (x, t, i, c) => `<g class="a" style="--i:${i}"><path d="M${x} 62l-52 74h104z" fill="none" stroke="var(--dim)" stroke-width="3"/><path d="M${x - 62} 136h124q-8 30-62 30t-62-30z" fill="${c}"/><text x="${x}" y="126" font-size="30">${esc(t)}</text></g>`;
    return `<svg viewBox="0 0 400 230"><path class="dr" pathLength="1" style="--i:0" d="M95 62H305M200 40V205M150 208H250" stroke="var(--w)" stroke-width="7" stroke-linecap="round" fill="none"/>${pan(305, l, 1, 'var(--v)')}${pan(95, r, 2, 'var(--o)')}<text class="a y" style="--i:3;fill:var(--y)" x="200" y="34" font-size="30">=</text></svg>`;
  },
  machine(a) {
    const [rule, ins, op] = a.split(' ');
    return `<svg viewBox="0 0 400 190">${ins.split(',').map((n, i) => { const y = 38 + i * 56, v = op[0] == '*' ? n * op.slice(1) : +n + +op.slice(1); return `<g class="a" style="--i:${i * 2 + 1}"><text x="368" y="${y + 10}" font-size="32">${ar(n)}</text><path d="M340 ${y}h-46m12-9l-12 9 12 9" stroke="var(--dim)" stroke-width="4" fill="none"/></g><g class="a" style="--i:${i * 2 + 2}"><path d="M108 ${y}H62m12-9l-12 9 12 9" stroke="var(--dim)" stroke-width="4" fill="none"/><text style="fill:var(--g)" x="30" y="${y + 10}" font-size="32">${ar(v)}</text></g>`; }).join('')}<g class="a" style="--i:0"><rect x="118" y="14" width="166" height="162" rx="24" fill="var(--v)"/><text x="201" y="78" font-size="20" style="fill:#1c2540">القاعدة</text><text x="201" y="124" font-size="42" style="fill:#1c2540">${esc(rule)}</text></g></svg>`;
  },
  cell() {
    const L = [['الجدار الخلوي', 486, 40, 372, 52], ['الغشاء البلازمي', 494, 104, 360, 100], ['بلاستيدة خضراء', 494, 172, 338, 150], ['ميتوكندريا', 476, 238, 330, 212], ['النواة', 20, 74, 152, 100], ['فجوة', 24, 172, 178, 192]];
    return `<svg viewBox="-30 0 630 280" style="max-width:660px"><rect class="a" style="--i:0" x="95" y="16" width="285" height="246" rx="34" fill="#4f8f4b"/><rect class="a" style="--i:1" x="110" y="31" width="255" height="216" rx="26" fill="#a9d98b" stroke="#e9f7c9" stroke-width="4"/>
<g class="a" style="--i:4"><circle cx="172" cy="100" r="37" fill="#7a5bb5"/><circle cx="172" cy="100" r="13" fill="#cdb7f2"/></g><path class="a" style="--i:5" d="M150 170q60-34 118 0t20 58q-60 22-118 4t-20-62z" fill="#7cc7ea"/>
<g class="a" style="--i:2" fill="#2f7d3a">${[[318, 150], [282, 72], [326, 96]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="24" ry="14"/>`).join('')}</g><g class="a" style="--i:3"><ellipse cx="318" cy="212" rx="26" ry="14" fill="#e58a4a"/><path d="M300 212l8-7 8 14 8-14 8 9" stroke="#7a3a12" stroke-width="3" fill="none"/></g>
${L.map(([t, x, y, a, b], i) => `<g class="a" style="--i:${i}"><path d="M${x > 300 ? x - 62 : x + 34} ${y}L${a} ${b}" stroke="var(--w)" stroke-width="2.5"/><circle cx="${a}" cy="${b}" r="4" fill="var(--w)"/><text x="${x}" y="${y - 9}" font-size="25">${t}</text></g>`).join('')}</svg>`;
  },
  pyramid(a) { const p = a.split(',').map(x => x.split(':')); return `<div class="pyr">${p.map(([t, v], i) => `<div class="a" style="--i:${p.length - 1 - i};width:${34 + i * 22}%;background:${['var(--r)', 'var(--o)', 'var(--y)', 'var(--g)'][i]}">${esc(t)} ${v}</div>`).join('')}</div>`; },
  layers: a => `<div class="lay">${a.split(',').map((t, i) => `<div class="a" style="--i:${i};background:${['#3f2a1c', '#8a5a34', '#77706a'][i]}">${esc(t)}</div>`).join('')}</div>`,
};
const fig = s => { const i = (s + ' ').indexOf(' '); return `<div class="fig">${FIG[s.slice(0, i)](s.slice(i + 1).trim())}</div>`; };

const TEACHER = `<svg viewBox="0 0 230 250" aria-hidden="true"><g class="bodyup">
<g class="arm2"><path d="M80 176q-34 4-50 48l20 10q12-30 38-36z" fill="#f7f4ec" stroke="#d8d2c2" stroke-width="2"/><circle cx="38" cy="236" r="13" fill="#d99f70"/></g>
<path d="M42 250q-2-78 40-92l32-8 32 8q42 14 40 92z" fill="#fffdf7"/><path d="M114 158v92" stroke="#d8d2c2" stroke-width="3"/><path d="M94 152l20 22 20-22-20-8z" fill="#fff" stroke="#d8d2c2" stroke-width="2"/><circle cx="114" cy="190" r="2.600" fill="#c9c2ae"/><circle cx="114" cy="210" r="2.600" fill="#c9c2ae"/><path d="M59 250q0-44 8-58" stroke="#e3ddcd" stroke-width="3" fill="none"/><path d="M138 196h22v22q-11 6-22 0z" fill="none" stroke="#e3ddcd" stroke-width="2.500"/>
<g class="head"><path d="M58 176q-14-92 14-122 42-34 84 0 28 30 14 122-22-20-22-58l-68 0q0 38-22 58z" fill="#fff"/><path d="M58 176q-9-60 2-96M170 176q9-60-2-96" stroke="#e3ddcd" stroke-width="4" fill="none"/>
<path d="M76 78q0-28 38-28t38 28v30q0 42-38 44-38-2-38-44z" fill="#dda679"/><path d="M84 112q4 8 12 7M144 112q-4 8-12 7" stroke="#e58f73" stroke-width="7" stroke-linecap="round" opacity=".35" fill="none"/>
<path d="M76 106q4 48 38 48t38-48q-4 16-16 18-22-8-44 0-12-2-16-18z" fill="#33231a"/>
<path class="smile" d="M99 131q15 9 30 0" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/><g class="mouth"><ellipse cx="114" cy="135" rx="12" ry="9" fill="#6d211c"/><path d="M105 130q9 4 18 0" stroke="#fff" stroke-width="4" fill="none"/><ellipse cx="114" cy="140.500" rx="6" ry="2.600" fill="#e0776c"/></g>
<path d="M112 100q-6 14 4 15" stroke="#b47a4e" stroke-width="3.500" fill="none" stroke-linecap="round"/>
<g class="eyes"><circle cx="97" cy="95" r="5" fill="#221712"/><circle cx="131" cy="95" r="5" fill="#221712"/><circle cx="99" cy="93" r="1.600" fill="#fff"/><circle cx="133" cy="93" r="1.600" fill="#fff"/></g><rect class="lid" x="90" y="88" width="14" height="13" fill="#dda679"/><rect class="lid" x="124" y="88" width="14" height="13" fill="#dda679"/>
<g fill="none" stroke="#33231a" stroke-width="3"><rect x="84" y="84" width="26" height="22" rx="9"/><rect x="118" y="84" width="26" height="22" rx="9"/><path d="M110 93h8"/></g><path class="brow" d="M86 79q10-7 21-2M121 77q11-5 21 2" stroke="#33231a" stroke-width="4.500" fill="none" stroke-linecap="round"/>
<path d="M66 62q48-34 96 0l-2 16q-46-28-92 0z" fill="#fff"/><g fill="none" stroke="#1c1a19" stroke-linecap="round"><path d="M70 58q44-26 88 0" stroke-width="7"/><path d="M71 47q43-24 86 0" stroke-width="7"/></g></g>
<g class="arm"><path d="M150 178q30 2 42-52l18 6q-6 78-50 86z" fill="#fffdf7" stroke="#d8d2c2" stroke-width="2"/><circle cx="203" cy="118" r="14" fill="#dda679"/><path d="M206 108l10-30" stroke="#ffdf6b" stroke-width="8" stroke-linecap="round"/></g></g></svg>`;
