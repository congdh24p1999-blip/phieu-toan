/* Kiểm tra hình và phép tính đặt cột của trang học Toán lớp 3 – 5 (src/hoc/ve-35.js, hinh-th35.js, hinh-cau-35.js).
   1. Khoá hình lý thuyết trỏ đúng ý có thật; hình không có số hỏng.
   2. Mỗi dạng câu sinh 12 câu: dựng hình không lỗi; phép tính đặt cột nào cũng tính đúng; phép chia thì số dư ở dòng cuối đúng.
   3. Trên trình duyệt, 360 px: hoc/ve.js chạy, lời giải hiện hình, không tràn ngang, không có nút ±.
   Chạy: node tools/thu-ve.js   (cần đã dựng hoc/toan-3 … hoc/toan-5) */
const path = require('path'), GOC = path.join(__dirname, '..'), { kho, dsHoc } = require('./hoc-kho.js');
const V = require('../src/hoc/ve-35.js'), E = require('../src/hoc/hinh-cau-35.js')(V), H = require('../src/hoc/hinh-th35.js');
const { T, RNG } = kho('toan'), loi = [], hong = (a, b) => { if (loi.length < 40) loi.push(a + ': ' + b); };
const bai = {}, HONG = /undefined|NaN|Infinity/;
for (const [, B] of dsHoc()) if (B.mon === 'toan' && B.lop >= 3 && B.lop <= 5) bai[`${B.lop}-${B.bai}`] = B;

for (const k in H) {
  const [b, i] = k.split('.'), B = bai[b], n = +i.replace(/\D/, '');
  if (!B || !(i[0] === 'd' ? B.dang : B.lyThuyet)[n]) hong(k, 'không có bài, ý hay dạng này');
  else if (i[0] !== 'd' && B.lyThuyet[n].hinh) hong(k, 'ý này đã khai hinh trong bài, hình ở đây không hiện');
  if (HONG.test([].concat(H[k]).join(''))) hong(k, 'hình có số hỏng');
}

/* số thập phân thành số nguyên kèm số chữ số sau dấu phẩy, để so không lệch */
const doc = s => { const [a, b = ''] = s.replace(/\s/g, '').split(','); return [BigInt(a + b), b.length]; };
const bang = ([a, i], [b, j]) => a * 10n ** BigInt(j) === b * 10n ** BigInt(i);
const kiemCot = (id, h) => {
  let n = 0;
  for (const m of h.matchAll(/aria-label="Đặt tính ([\d ,]+) ([+−×:]) ([\d ,]+) = ([\d ,]+?)(?: \(?dư ([\d ,]+)\)?)?"[^>]*>([\s\S]*?)<\/div>/g)) {
    n++; const [a, b, c] = [m[1], m[3], m[4]].map(doc), M = 10n ** BigInt(Math.max(a[1], b[1])), A = a[0] * M / 10n ** BigInt(a[1]), B = b[0] * M / 10n ** BigInt(b[1]);
    const cuoi = m[2] === ':' && +((m[6].split('</pre>')[0].trim().split('\n').pop() || '').trim());
    const du = m[2] === ':' && c[1] === 0 ? doc(m[5] || (c[1] === 0 && !a[1] && !b[1] ? String(cuoi) : '0')) : [0n, 0];
    const dung = m[2] === '+' ? bang([A + B, Math.max(a[1], b[1])], c) : m[2] === '−' ? bang([A - B, Math.max(a[1], b[1])], c) : m[2] === '×' ? bang([a[0] * b[0], a[1] + b[1]], c) : bang([b[0] * c[0] + du[0] * 10n ** BigInt(b[1] + c[1]), b[1] + c[1]], a);
    if (!dung) hong(id, `đặt tính sai: ${m[0].slice(0, 90)}`);
    if (m[2] === ':' && c[1] === 0 && BigInt(cuoi) >= B) hong(id, `số dư không bé hơn số chia: ${m[0].slice(0, 90)}`);
  }
  return n;
};
let cot = 0; const co = {}, xong = new Set();
for (const B of Object.values(bai)) for (const id of B.dang.flatMap(d => d.ids)) {
  if (xong.has(id)) continue; xong.add(id);
  const k = ['nlc', 'tln'].find(k => T[k][id]); if (!k) continue;
  for (let i = 0; i < 12; i++) {
    const q = T[k][id].gen(new RNG(`ve|${id}|${i}`)); let r;
    try { r = E.hinh({ de: q.stem, giai: q.giai || [q.sol] }); } catch (e) { hong(id, e.message); continue; }
    if (HONG.test(r.sau)) hong(id, 'số hỏng trong hình: ' + E.tron(q.stem));
    cot += kiemCot(id, r.tinh); const c = co[B.lop] = co[B.lop] || [0, 0]; c[1]++; if (r.sau || /<svg/.test(q.stem + q.sol)) c[0]++;
  }
}
for (const B of Object.values(bai)) B.dang.forEach((d, i) => { const r = E.hinh(d.vd); if (HONG.test(r.sau)) hong(`${B.lop}-${B.bai} ví dụ ${i + 1}`, 'số hỏng'); cot += kiemCot(`${B.lop}-${B.bai} ví dụ ${i + 1}`, r.tinh); });
for (const l in co) console.log(`lớp ${l}: ${Math.round(co[l][0] / co[l][1] * 100)}% câu luyện có hình hoặc phép tính đặt cột`);
console.log(`${Object.keys(H).length} hình lý thuyết, ${cot} phép tính đặt cột đã thử`);
if (cot < 3000) hong('đặt tính', `chỉ đọc được ${cot} phép, mẫu nhãn có thể đã đổi`);

(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch(), c = await b.newContext({ viewport: { width: 360, height: 760 } });
  await c.route(/^https?:/, r => r.abort());
  for (const [t, dg] of [['toan-3/bai-37', 0], ['toan-4/bai-44', 1], ['toan-5/bai-39', 1]]) {
    const p = await c.newPage(); p.setDefaultTimeout(5000); p.on('pageerror', e => hong(t, e.message));
    await p.goto('file://' + path.join(GOC, 'hoc', t + '.html') + '#dg' + dg); await p.click(`#dg${dg} .bat`); await p.waitForSelector('.luyen .cau');
    let hinh = 0;
    for (let i = 0; i < 6; i++) {
      const a = p.locator(`#dg${dg} .cau .pa button`).first();
      const y = p.locator(`#dg${dg} .cau [data-v="1"]`);
      if (await a.count()) await a.click(); else if (await y.count()) for (let j = 0, m = await y.count(); j < m; j++) await y.nth(j).click(); else { if (await p.locator('[data-dau]').count()) hong(t, 'còn nút ±'); await p.locator(`#dg${dg} .cau input`).first().fill('1'); }
      const n = p.locator(`#dg${dg} .luyen button`).filter({ hasText: /Kiểm tra|Trả lời|Chấm/ }).first(); if (await n.count()) await n.click();
      await p.waitForSelector(`#dg${dg} .giai, #dg${dg} .ly`);
      const x = await p.evaluate(() => [...document.querySelectorAll('.giai .cong,.giai .tinhdoc,.giai .chiadoc')].length ? 1 : 0); hinh += x;
      const tran = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (tran > 0) hong(t, `tràn ngang ${tran} px`);
      await p.locator(`#dg${dg} .luyen button`).filter({ hasText: 'Đổi câu mới' }).first().click(); await p.waitForTimeout(60);
    }
    if (!hinh) hong(t, '6 câu liền không câu nào hiện hình trong lời giải');
    await p.close();
  }
  await b.close();
  if (loi.length) { console.log('LỖI\n' + loi.join('\n')); process.exit(1); }
  console.log('Đạt: hình và phép tính đặt cột lớp 3 – 5');
})();
