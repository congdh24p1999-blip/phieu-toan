/* Lấy số liệu từ GoatCounter API và ghi ra stats.json cho trang thongke.html.
   Chạy: GOATCOUNTER_KEY=... GOATCOUNTER_SITE=xuongdetoan1 node tools/fetch-stats.mjs out/stats.json
   Khóa API chỉ cần quyền "Read statistics"; không bao giờ ghi khóa vào file. */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const KEY = process.env.GOATCOUNTER_KEY;
const SITE = process.env.GOATCOUNTER_SITE || 'xuongdetoan1';
const OUT = process.argv[2] || 'stats.json';
const SINCE = '2026-11-24';                     // ngày bắt đầu đếm
if (!KEY) { console.error('Thiếu GOATCOUNTER_KEY'); process.exit(1); }

const BASE = `https://${SITE}.goatcounter.com/api/v0`;
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function api(path, params = {}) {
  const u = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) (Array.isArray(v) ? v : [v]).forEach(x => u.append(k, x));
  const q = u.toString();
  /* GoatCounter thỉnh thoảng trả 404 "not found" hoặc lỗi 5xx trong vài giây rồi tự hết,
     nên các lỗi này (và lỗi mạng) được thử lại, chờ lâu dần; lỗi khác báo ngay. */
  let last = '';
  for (let i = 0; i < 5; i++) {
    let r;
    try {
      r = await fetch(`${BASE}${path}${q ? '?' + q : ''}`, {
        headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' } });
    } catch (e) { last = e.message; await sleep(3000 * (i + 1)); continue; }
    if (r.ok) { await sleep(300); return r.json(); }   // giới hạn 4 yêu cầu/giây
    last = `HTTP ${r.status} ${await r.text()}`;
    if (r.status === 429 || r.status === 404 || r.status >= 500) { await sleep(3000 * (i + 1)); continue; }
    throw new Error(`${path}: ${last}`);
  }
  /* mã 75: lỗi tạm thời, workflow chỉ cảnh báo; lỗi khác (sai khóa…) vẫn báo failed */
  console.error(`${path}: thử 5 lần vẫn lỗi (${last})`);
  process.exit(75);
}
/* Ngày theo giờ Việt Nam (UTC+7) */
const vnDay = (d = new Date()) => new Date(d.getTime() + 7 * 3600e3).toISOString().slice(0, 10);
const addDays = (s, n) => { const d = new Date(s + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };

const today = vnDay();
const from30 = addDays(today, -29) < SINCE ? SINCE : addDays(today, -29);
/* GoatCounter nhận thời điểm RFC 3339 dạng UTC (…Z); đổi mốc 0 giờ, 24 giờ theo giờ Việt Nam sang UTC */
const utc = (day, h) => new Date(Date.parse(day + 'T00:00:00Z') - 7 * 3600e3 + h * 3600e3).toISOString().replace(/\.\d+Z$/, 'Z');
const rng = (start, end = today) => ({ start: utc(start, 0), end: utc(end, 24) > new Date().toISOString() ? new Date().toISOString().replace(/\.\d+Z$/, 'Z') : utc(end, 24) });

const totAll = await api('/stats/total', rng(SINCE));

/* Trang và sự kiện (In đề, Word…) trong toàn bộ thời gian, kèm số theo ngày (group=day) */
const hits = [];
/* GoatCounter trả tối đa 100 đường dẫn mỗi lần; trang sau phải gửi các mã đã lấy trong MỘT tham số exclude_paths, cách nhau
   bằng dấu phẩy. Gửi lặp nhiều tham số thì máy chủ chỉ nhận một mã, trang sau trả lại gần y trang trước và số bị cộng lặp. */
const daCo = new Set();
let more = true, guard = 0;
while (more && guard++ < 20) {
  const r = await api('/stats/hits', { ...rng(SINCE), limit: 100, group: 'day', ...(daCo.size ? { exclude_paths: [...daCo].join(',') } : {}) });
  const moi = (r.hits || []).filter(h => !daCo.has(h.path_id));
  for (const h of moi) { hits.push({ path: h.path, title: h.title, event: !!h.event, n: h.count, stats: h.stats || [] }); daCo.add(h.path_id); }
  more = r.more && moi.length > 0;
}
/* Lượt xem theo ngày chỉ tính lượt mở trang. Số "total" của /stats/total gộp cả sự kiện
   (bấm in, tải Word, bắt đầu hay nộp bài…), nên trước đây số lượt xem bị cộng thêm các thao tác này. */
const perDay = {};
for (const h of hits) if (!h.event) for (const s of h.stats) perDay[s.day] = (perDay[s.day] || 0) + (s.daily || 0);
const hasDaily = hits.some(h => !h.event && h.stats.length);
const tot30 = hasDaily ? null : await api('/stats/total', rng(addDays(today, -29)));  // dự phòng nếu API không trả số theo ngày
const days = [];
for (let d = addDays(today, -29); d <= today; d = addDays(d, 1)) {
  const s = tot30 && (tot30.stats || []).find(x => x.day === d);
  if (d >= SINCE) days.push({ day: d, n: tot30 ? (s ? s.daily : 0) : (perDay[d] || 0) });
}
const sumFrom = from => days.filter(x => x.day >= from).reduce((a, x) => a + x.n, 0);
for (const h of hits) delete h.stats;

/* Một mục lỗi (ví dụ GoatCounter đổi tên mục) không làm hỏng cả lần cập nhật */
const top = async (page, limit = 12) => {
  try { return ((await api('/stats/' + page, { ...rng(SINCE), limit })).stats || []).map(s => ({ name: s.name || s.id || '(không rõ)', n: s.count })); }
  catch (e) { console.warn('Bỏ qua mục', page, '-', e.message); return []; }
};

const out = {
  site: SITE, since: SINCE, updated: new Date().toISOString(),
  today: sumFrom(today), d7: sumFrom(addDays(today, -6)), d30: sumFrom(from30),
  all: (totAll.total ?? 0) - (totAll.total_events ?? 0), events: totAll.total_events ?? 0,
  days,
  pages: hits.filter(h => !h.event).slice(0, 20),
  actions: hits.filter(h => h.event),
  refs: await top('toprefs'),
  browsers: await top('browsers', 8),
  systems: await top('systems', 8),
  sizes: await top('sizes', 6),
  locations: await top('locations', 12),
};
mkdirSync(dirname(OUT) || '.', { recursive: true });
writeFileSync(OUT, JSON.stringify(out, null, 1));
console.log('Đã ghi', OUT, '— lượt xem:', out.all, '· sự kiện:', out.events, '· đường dẫn:', hits.length);
