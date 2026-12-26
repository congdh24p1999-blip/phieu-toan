/* Nén mã JavaScript của trang khi xuất bản: bỏ chú thích, khoảng trắng, đổi tên biến cục bộ.
   Tên hàm, hằng ở cấp ngoài cùng giữ nguyên (các bộ kiểm tra gọi chúng). Bản dễ đọc vẫn ở src/. */
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let esbuild;
for (const p of ['esbuild', '/opt/npm-tools/node_modules/esbuild']) { try { esbuild = require(p); break; } catch {} }
if (!esbuild) { console.error('Không tìm thấy esbuild – giữ nguyên bản chưa nén'); process.exit(0); }
const f = process.argv[2];let html = readFileSync(f, 'utf8'),a = 0,b = 0,first = true;
/* trang có vài khối <script> (phần chung, đoạn tải lớp, giao diện): nén từng khối */
html = html.replace(/<script>\n([\s\S]*?)<\/script>/g, (all, js) => {
  const out = esbuild.transformSync(js, { minify: true, legalComments: 'none', charset: 'utf8', target: 'es2020',
    banner: first ? '/*! © 2026 ' + (/vat-li\.html$/.test(f) ? 'Xưởng đề Vật lí' : /hoa-hoc\.html$/.test(f) ? 'Xưởng đề Hoá học' : /sinh-hoc\.html$/.test(f) ? 'Xưởng đề Sinh học' : /khoa-hoc-tu-nhien\.html$/.test(f) ? 'Xưởng đề Khoa học tự nhiên' : 'Xưởng đề Toán') + ' – bảo lưu mọi quyền. Không sao chép, phát hành lại khi chưa được đồng ý. */' : '' });
  first = false;a += js.length;b += out.code.length;return '<script>\n' + out.code + '</script>';
});
writeFileSync(f, html);
console.log('nén JS:', a, '→', b, 'kí tự');
