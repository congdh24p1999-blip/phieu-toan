/* Kiểm tra hình minh hoạ và nút đọc to của trang học Toán lớp 1, 2 (src/hoc/be/).
   1. Mỗi dạng câu sinh 12 câu: vẽ hình không lỗi; hình hiện cùng đề không ghi sẵn đáp số; số vật vẽ ra khớp phép tính; mọi biểu tượng đều có.
   2. Trên trình duyệt: có giọng đọc tiếng Việt thì nút hiện và đọc đúng chữ, không có thì ẩn nút và hiện lời chỉ dẫn; hình không tràn ở 360 px.
   Chạy: node tools/thu-be.js   (cần đã dựng hoc/toan-1, hoc/toan-2) */
const path = require('path'), GOC = path.join(__dirname, '..'), { kho, dsHoc } = require('./hoc-kho.js');
const HINH = require('../src/hoc/be/bieu-tuong.js'), BE = require('../src/hoc/be/hinh-be.js')(HINH, require('../src/hoc/hinh-th.js')), RIENG = require('../src/hoc/be/hinh-bai.js')(BE);
const { T, RNG } = kho('toan'), loi = [], co = {};
const hong = (a, b) => { if (loi.length < 40) loi.push(a + ': ' + b); };
const so = h => [...h.replace(/aria-label="[^"]*"/g, '').matchAll(/>([^<>]+)</g)].flatMap(m => m[1].match(/\d+/g) || []).map(Number);
const thieu = h => [...h.matchAll(/#be-([a-z_]+)/g)].map(m => m[1]).filter(k => !HINH[k]);
const dem = h => (h.match(/<use/g) || []).length;
const bai = {};
for (const [, B] of dsHoc()) if (B.mon === 'toan' && B.lop <= 2) bai[`${B.lop}-${B.bai}`] = B;

for (const k in RIENG) {
  const [b, i] = k.split('.'), B = bai[b], n = +i.replace(/\D/, '');
  if (!B || !(i[0] === 'd' ? B.dang : B.lyThuyet)[n]) hong(k, 'không có bài, ý hay dạng này');
  const h = [].concat(RIENG[k]).join('');
  if (/undefined|NaN/.test(h) || thieu(h).length) hong(k, 'hình hỏng ' + thieu(h));
}

const xong = new Set();
for (const B of Object.values(bai)) for (const id of B.dang.flatMap(d => d.ids)) {
  if (xong.has(id)) continue; xong.add(id);
  const kieu = ['nlc', 'tln'].find(k => T[k][id]); if (!kieu) continue;
  for (let i = 0; i < 12; i++) {
    const q = T[kieu][id].gen(new RNG(`be|${id}|${i}`)), dap = q.opts ? BE.chu(q.opts[q.ans]) : String(q.ans), de = BE.chu(q.stem);
    let r; try { r = BE.hinh({ de: q.stem, giai: q.giai || [q.sol], lop: B.lop, bai: B.bai, ma: id, dap }); } catch (e) { hong(id, e.message); continue; }
    const h = r.truoc + r.sau; co[B.lop] = co[B.lop] || [0, 0]; co[B.lop][1]++;
    if (h || /<svg/.test(q.stem + q.opts)) co[B.lop][0]++;
    if (/undefined|NaN|Infinity/.test(h)) hong(id, 'số hỏng trong hình: ' + de);
    if (thieu(h).length) hong(id, 'thiếu biểu tượng ' + thieu(h));
    const d = /^(\d+)( \p{L}+)?$/u.exec(dap), nd = new Set((de.match(/\d+/g) || []).map(Number));
    if (d && !/giờ|ngày/.test(de) /* số trên mặt đồng hồ, tờ lịch */ && !nd.has(+d[1]) && so(r.truoc).includes(+d[1])) hong(id, `hình cùng đề đã ghi đáp số ${d[1]}: ${de}`);
    const p = /(\d+) ([+−]) (\d+)/.exec(de);
    if (p && dem(r.truoc) > 4 && !/…|×|:.*:|cùng kết quả|lớn hơn|bé hơn/.test(de) && (de.match(/ [+−] /g) || []).length === 1) {
      const n = dem(r.truoc), m = p[2] === '+' ? +p[1] + +p[3] : +p[1], kq = +(/= (\d+)/.exec(de) || [])[1];
      if (n !== m && n !== kq) hong(id, `vẽ ${n} vật, phép tính ${p[0]}: ${de}`);
    }
  }
}
for (const l in co) console.log(`lớp ${l}: ${Math.round(co[l][0] / co[l][1] * 100)}% câu luyện có hình`);

(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch();
  const mo = async (giong, trang) => {
    const c = await b.newContext({ viewport: { width: 360, height: 760 } });
    await c.route(/^https?:/, r => r.abort());
    await c.addInitScript(g => {
      window.__noi = [];
      Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [g ? { name: 'Giọng thử', lang: 'vi-VN' } : { name: 'English', lang: 'en-US' }], speak: u => window.__noi.push(u.text), cancel() {}, addEventListener() {} } });
      window.SpeechSynthesisUtterance = function (t) { this.text = t; };
    }, giong);
    const p = await c.newPage(); p.setDefaultTimeout(5000); p.on('pageerror', e => hong(trang, e.message));
    await p.goto('file://' + path.join(GOC, 'hoc', trang)); return [p, c];
  };
  const nghe = async (p, s) => {
    await p.evaluate(() => { window.__noi = []; }); await p.locator(s).first().click(); await p.waitForTimeout(120);
    return (await p.evaluate(() => window.__noi)).join(' ');
  };
  let [p, c] = await mo(true, 'toan-1/bai-10.html');
  let s = await nghe(p, '.lt .doc >> nth=0'); if (!/3 cộng 2 bằng 5/.test(s)) hong('đọc lý thuyết', s);
  s = await nghe(p, '.hoi .doc >> nth=0'); if (!/4 cộng 3 bằng/.test(s) || !/ 7/.test(s)) hong('đọc câu hỏi nhanh', s);
  await c.close();
  [p, c] = await mo(false, 'toan-2/bai-15.html'); await p.waitForTimeout(2700);
  if (await p.locator('.doc:visible').count()) hong('không có giọng', 'nút đọc vẫn hiện');
  if (!await p.locator('.khong-g').first().isVisible()) hong('không có giọng', 'chưa hiện lời chỉ dẫn');
  await c.close();

  for (const t of ['toan-1/bai-3', 'toan-1/bai-22', 'toan-1/bai-35', 'toan-2/bai-13', 'toan-2/bai-40', 'toan-2/bai-56', 'toan-2/bai-61']) {
    [p, c] = await mo(true, t + '.html'); await p.evaluate(() => { location.hash = '#dg0'; }); await p.waitForTimeout(80);
    const tran = () => p.evaluate(() => {
      const r = document.documentElement;
      return r.scrollWidth > r.clientWidth + 1 || [...document.querySelectorAll('.be')].some(e => e.offsetParent && (e.getBoundingClientRect().right > innerWidth + 1 || e.scrollWidth > e.clientWidth + 2));
    });
    const K = '#dg0 .cau';
    for (let i = 0; i < 3; i++) {
      if (!await p.locator(K).count()) { const n = p.locator('#dg0 .bat'); if (await n.count()) await n.first().click(); await p.waitForSelector(K); }
      s = await nghe(p, K + ' .doc'); if (s.length < 5 || /[<>=×□]/.test(s)) hong(t, 'đọc câu: ' + s);
      if (await p.locator(K + ' [data-a]').count()) await p.locator(K + ' [data-a]').first().click();
      else if (await p.locator(K + ' [data-j]').count()) for (const j of [0, 1, 2, 3]) await p.locator(`${K} [data-j="${j}"]`).first().click();
      else await p.locator(K + ' input').first().fill('1');
      const kt = p.locator('#dg0 button', { hasText: 'Kiểm tra' }); if (await kt.count()) await kt.first().click();
      await p.waitForTimeout(60); /* câu đúng/sai có lời giải ngay dưới từng ý, không có khối lời giải chung */
      if (!await p.locator(K + ' [data-j]').count()) { s = await nghe(p, '#dg0 .giai .doc'); if (s.length < 10) hong(t, 'đọc lời giải: ' + s); }
      if (await tran()) hong(t, 'hình hoặc trang tràn ngang');
      await p.locator('#dg0 button', { hasText: "Đổi câu mới" }).first().click(); await p.waitForTimeout(60);
    }
    await p.evaluate(() => { location.hash = '#tu'; }); await p.waitForTimeout(80);
    if (await p.locator('#tuBat:visible').count()) await p.click('#tuBat');
    await p.waitForSelector('#cau0');
    for (let k = 0; k < 8 && await p.locator('[data-xem]:visible').count(); k++) await p.locator('[data-xem]:visible').first().click();
    if (await tran()) hong(t, 'tự luyện tràn ngang');
    const u = await p.evaluate(() => [...document.querySelectorAll('use')].filter(u => !document.querySelector(u.getAttribute('href'))).length);
    if (u) hong(t, u + ' biểu tượng không có trong trang');
    await c.close();
  }
  await b.close();
  console.log(loi.length ? 'LỖI\n' + loi.join('\n') : `Hình minh hoạ, nút đọc to lớp 1, 2: đạt (${xong.size} dạng câu)`);
  process.exit(loi.length ? 1 : 0);
})().catch(e => { console.log(loi.join('\n')); console.error(e.message); process.exit(1); });
