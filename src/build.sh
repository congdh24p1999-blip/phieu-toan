#!/bin/bash
# Ghép các file nguồn thành trang tạo đề (chạy trên GitHub Pages).
# Thứ tự file quan trọng: core3.js (cấu trúc đề) phải đứng cuối vì dùng các mẫu câu đã đăng kí.
set -e
cd "$(dirname "$0")"
cat core1.js core2.js core11a.js core11b.js core11c.js core11d.js core11e.js core11e2.js core11f.js core11f2.js core11g.js core11h.js core11h2.js core11i.js core11j.js core11k.js core11l.js core11m.js core11n.js core11o.js core11p.js core12a.js core12b.js core12c.js core12d.js core12e.js core12f.js core12g.js core12h.js core09a.js core10a.js core10b.js core10c.js core10d.js core10e.js core10f.js core10g.js core10h.js core09b.js core09c.js core09d.js core09e.js core09f.js core09g.js core09h.js core09i.js core09j.js core09k.js core09l.js core09m.js core09n.js core09o.js core06a.js core06b.js core06c.js core06d.js core06e.js core12i.js core12j.js core12k.js core12l.js core7.js core7b.js core7c.js core7d.js core7e.js core7f.js core7g.js core-ds.js core8a.js core8b.js core8c.js core8d.js core8e.js core8f.js core8g.js core8h.js core8i.js core8j.js core8k.js core8l.js core8m.js core8n.js core7h.js core7i.js core06f.js core06g.js core10i.js core10j.js core09p.js core-nc.js core-nc2.js core-nc3.js core-nc4.js core-nc5.js core9ext.js core9les.js les-fix.js core-les.js core-les2.js core-les3.js core-bo.js core-bo2.js core-th.js core-th2.js core01.js core02.js core03.js core04.js core05.js core-th-bs.js core01de.js core25de.js core3.js core9ws.js figtidy.js > core.js
# Tách dạng câu theo lớp: phần chung (core-chung.js) vào ../mon/toan.js, dạng của từng lớp ở ../lop/<lớp>.js, tải khi cần
node ../tools/tach-lop.js
# Ghép trang: một trang chung cho Toán, Vật lí, Hoá học, Sinh học, Khoa học tự nhiên (../index.html, ../vat-li.html…), ngân hàng câu hỏi từng môn ở ../mon/
node ../tools/ghep-trang.js
python3 gsgen.py && python3 sitegen.py
node --check core.js && node --check core-ly.js && node --check core-hoa.js && node --check core-sinh.js && node --check core-khtn.js && echo "core ok"
node ../tools/bang-dang.js
for f in ../mon/*.js; do node --check "$f"; done && echo "mon ok"
# nén mã khi xuất bản (bản dễ đọc vẫn là các file trong src/)
node minify.mjs ../index.html
node minify.mjs ../vat-li.html
node minify.mjs ../hoa-hoc.html
node minify.mjs ../sinh-hoc.html
node minify.mjs ../khoa-hoc-tu-nhien.html
# trang bài học ../hoc/<môn>-<lớp>/ (lý thuyết, dạng bài, tự luyện) từ hoc/*.js
node ../tools/ghep-hoc.js
# trang Toán tiền lớp 1 cho bé 5 tuổi (../toan-tien-lop-1.html) từ be5/
node ../tools/ghep-be5.js
wc -c ../index.html ../vat-li.html ../hoa-hoc.html ../sinh-hoc.html ../khoa-hoc-tu-nhien.html ../mon/*.js
