// سجلُّ وحداتِ كتابِ لغتي — الصفّ الثالث، الجزء الثاني
import * as U0 from './u0.js';
import * as U5 from './u5.js';
import * as U6 from './u6.js';
import * as U7 from './u7.js';
import * as U8 from './u8.js';
const MODS = [U0, U5, U6, U7, U8];
// توزيعُ موضعِ الإجابةِ الصحيحةِ في أسئلةِ الاختيار (ترتيبٌ ثابتٌ غيرُ عشوائيّ)
let _rot = 0;
const _mv = ([q, o, a, ...r]) => { const n = o.length; if (n < 3) return [q, o, a, ...r]; const t = (_rot++ + 1) % n, x = o.slice(); const [c] = x.splice(a, 1); x.splice(t, 0, c); return [q, x, t, ...r]; };
MODS.forEach(m => {
  (m.ITEMS || []).forEach(L => Object.values(L.blocks || {}).forEach(bs => bs.forEach(b => { if (b.type === 'mcq') b.items = b.items.map(_mv); })));
  (m.FAHM || []).forEach(P => { P.qs = P.qs.map(_mv); });
});
export const UNITS_META = MODS.map(m => m.UNIT);
export const ITEMS = {};
MODS.forEach(m => (m.ITEMS || []).forEach(it => { ITEMS[it.id] = { unit: m.UNIT.n, ...it }; }));
export const ALLBOT = [].concat(...MODS.map(m => m.BOT || []));
export const NAFES = {}, FAHM = {};
MODS.forEach(m => { if (m.NAFES && m.NAFES.length) NAFES[m.UNIT.n] = m.NAFES; if (m.FAHM && m.FAHM.length) FAHM[m.UNIT.n] = m.FAHM; });
export const PRE = null, KHAT = null;
