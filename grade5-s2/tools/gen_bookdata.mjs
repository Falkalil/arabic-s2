// يولّد js/data.js لغلاف الكتاب (الفهرس وربط الصفحات بالدروس) من سجلّ الوحدات: node tools/gen_bookdata.mjs
import { writeFileSync, readFileSync } from 'fs';
const R = new URL('..', import.meta.url).pathname;
const CFG = JSON.parse(readFileSync(R + 'tools/book.json', 'utf8'));
const { UNITS_META, ITEMS } = await import(R + 'lessons/js/units/index.js');
const L = [], TOC = [];
for (const M of UNITS_META) {
  const its = M.items.map(id => [id, ITEMS[id]]).filter(x => x[1]);
  TOC.push({ t: M.t, items: its.map(([id, it]) => [it.t, it.p[0], it.kind === 'lesson' ? 'ch' : '']) });
  its.forEach(([id, it]) => L.push({ id, title: it.t, short: it.t.replace(/^الدرس (الأول|الثاني|الثالث|الرابع): /, ''), from: it.p[0], to: it.p[1], kind: it.kind === 'test' ? 'test' : 'lesson', ch: M.n, color: M.c }));
}
const js = `// بيانات كتاب ${CFG.title} (مولَّد بـ tools/gen_bookdata.mjs)
export const BOOK = { title: ${JSON.stringify(CFG.title)}, pages: ${CFG.pages}, w: 1000, h: 1200 };
export const toPdf = p => p;
export const toPrinted = n => n;
export const MODELS = [];
export const TOC = ${JSON.stringify([{ t: 'المقدّمة والفهرس', items: CFG.front }, ...TOC], null, 1)};
export const LESSONS = ${JSON.stringify(L, null, 1)};
`;
writeFileSync(R + 'js/data.js', js); console.log(L.length, 'lessons');
