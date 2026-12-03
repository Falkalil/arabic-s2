// سجلُّ وحداتِ كتابِ لغتي — الصفّ الأوّل، الجزء الثاني
import * as U0 from './u0.js';
import * as U4 from './u4.js';
import * as U5 from './u5.js';
import * as U6 from './u6.js';
import * as U7 from './u7.js';
import * as U8 from './u8.js';
const MODS = [U0, U4, U5, U6, U7, U8];
export const UNITS_META = MODS.map(m => m.UNIT);
// توزيعُ موضعِ الإجابةِ الصحيحةِ في أسئلةِ الاختيار توزيعًا ثابتًا (حتّى لا تكونَ أوّلًا دائمًا)
const H = t => [...String(t)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
MODS.forEach(m => (m.ITEMS || []).forEach(it => Object.values(it.blocks || {}).forEach(bl => bl.forEach(b => {
  if (b.type === 'read' && b.text && b.text.spk) { const used = new Set(b.text.paras.map(x => x[0])); used.add('n'); b.text = { ...b.text, spk: Object.fromEntries(Object.entries(b.text.spk).filter(([k]) => used.has(k))) }; }
  if (b.type !== 'mcq') return;
  b.items = b.items.map(q => { const [t, o, a, ...r] = q; const n = o.length, k = H(t) % n; const no = o.map((_, i) => o[(i + k) % n]); return [t, no, (a - k + n) % n, ...r]; });
}))));
export const ITEMS = {};
MODS.forEach(m => (m.ITEMS || []).forEach(it => { ITEMS[it.id] = { unit: m.UNIT.n, ...it }; }));
export const ALLBOT = [].concat(...MODS.map(m => m.BOT || []));
export const NAFES = {}, FAHM = {};
MODS.forEach(m => { if (m.NAFES && m.NAFES.length) NAFES[m.UNIT.n] = m.NAFES; if (m.FAHM && m.FAHM.length) FAHM[m.UNIT.n] = m.FAHM; });
export const PRE = null, KHAT = null;
