/* Dựng trang Toán tiền lớp 1 (../toan-tien-lop-1.html) từ src/be5/. Chạy trong src/build.sh, sau sitegen.py.
   Phiếu in PDF xuất riêng bằng tools/xuat-phieu-be5.js. */
const fs=require('fs'),path=require('path');
const GOC=path.resolve(__dirname,'..'),rd=f=>fs.readFileSync(path.join(GOC,'src',f),'utf8');
let esbuild;for(const p of ['esbuild','/opt/npm-tools/node_modules/esbuild'])try{esbuild=require(p);break}catch(e){}
if(!esbuild){console.log('Không tìm thấy esbuild – giữ nguyên trang Toán tiền lớp 1 đang có');process.exit(0)}
const {CD,BAI}=require('../src/be5/bai.js'),HINH=require('../src/be5/hinh.js');
const HEAD=rd('head.html'),MAU=HEAD.match(/:root \{[\s\S]*?\n\}\n:root\[data-theme="dark"\] \{[\s\S]*?\n\}/)[0],PHONG=HEAD.match(/<link rel="stylesheet" href="https:\/\/fonts[^>]*>/)[0];
const js=esbuild.buildSync({entryPoints:[path.join(GOC,'src/be5/trang.js')],bundle:true,minify:true,write:false,format:'iife',charset:'utf8',target:'es2020',legalComments:'none'}).outputFiles[0].text.replace(/<\/script/g,'<\\/script');
const css=esbuild.transformSync(rd('be5/be5.css'),{loader:'css',minify:true,charset:'utf8'}).code;
const TEN='Toán tiền lớp 1 cho bé 5 tuổi: 30 bài có trò chơi, đọc to và phiếu in',MOTA='30 bài Toán cho bé 5–6 tuổi: đếm đến 10, tô số, nối, xếp hình, so sánh, vị trí, thời gian. Bé chạm tay chơi, máy đọc to câu hỏi, kèm 60 trang phiếu in miễn phí.',URL='https://congdh24p1999-blip.github.io/phieu-toan/toan-tien-lop-1.html',
  OG=fs.existsSync(path.join(GOC,'og-toan-tien-lop-1.png'))?'og-toan-tien-lop-1.png':'og.png';
const ic=(k,x,y,z)=>`<svg x="${x}" y="${y}" width="${z}" height="${z}" viewBox="0 0 32 32">${HINH[k]}</svg>`,hinh=(k,z)=>`<svg viewBox="0 0 32 32" width="${z}" height="${z}" aria-hidden="true">${HINH[k]}</svg>`;
const the=B=>`<li><a href="#bai-${B.n}" data-bai="${B.n}">${hinh(B.ic,56)}<small>Bài ${B.n}</small>${B.ten}<span class="tt"></span></a></li>`;
const html=`<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${TEN}</title>
<meta name="description" content="${MOTA}">
<link rel="canonical" href="${URL}">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Xưởng đề Toán">
<meta property="og:title" content="${TEN}">
<meta property="og:description" content="${MOTA}">
<meta property="og:url" content="${URL}">
<meta property="og:image" content="https://congdh24p1999-blip.github.io/phieu-toan/${OG}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="vi_VN">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f7f2e8">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'LearningResource',name:'Toán tiền lớp 1 cho bé 5 tuổi',url:URL,description:MOTA,inLanguage:'vi',isAccessibleForFree:true,typicalAgeRange:'5-6',learningResourceType:['trò chơi','phiếu bài tập'],teaches:CD})}</script>
<script>try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}</script>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${PHONG}
<style>
${MAU}
${css}</style>
</head>
<body>
<header class="dau"><div><a href="./">Xưởng đề Toán</a><a href="./?tuluyen=1">Tự luyện</a><a href="hoc/toan-1/">Toán lớp 1</a></div></header>
<main>
<div id="nha">
<div class="mo"><div><h1>Toán tiền lớp 1 cho bé 5 tuổi</h1><p class="lead">${BAI.length} bài ngắn để bé đếm, tô, nối và chơi bằng cách chạm vào hình. Máy đọc câu hỏi nên bé chưa biết chữ vẫn chơi được. Mỗi bài có 2 trang phiếu để in ra làm trên giấy.</p>
<div class="nuts"><a class="nut" id="vao" href="#bai-1">Bắt đầu bài 1</a><a class="nut phu" href="phieu-tien-lop-1/toan-tien-lop-1-tron-bo.pdf" download data-tai="tron-bo">Tải trọn bộ phiếu in</a></div></div>
<svg viewBox="0 0 250 190" role="img" aria-label="Bé đếm quả táo, ngôi sao và vịt con">${ic('gaubong',6,62,122)}${ic('tao',126,16,50)}${ic('tao',182,16,50)}${ic('sao',116,76,44)}${ic('sao',162,70,44)}${ic('sao',206,78,44)}${ic('vit',130,126,56)}${ic('buom',192,130,50)}</svg></div>
<p class="khong-g">Máy này chưa có giọng đọc tiếng Việt, nên bố mẹ đọc câu hỏi cho bé nhé. Trên điện thoại, có thể thêm giọng tiếng Việt trong phần cài đặt chuyển văn bản thành giọng nói.</p>
${CD.map((t,i)=>`<section class="cd"><h2>${t}</h2><ol>${BAI.filter(B=>B.cd===i).map(the).join('')}</ol></section>`).join('\n')}
<section class="pm" id="bo-me"><h2>Dành cho bố mẹ</h2>
<h3>Học bao lâu thì vừa?</h3><p>Mỗi lần 10 đến 15 phút, một bài có thể chia ra hai ba ngày. Bé chán thì dừng, hôm sau chơi tiếp. Nên ngồi cùng bé và hỏi bé đếm thế nào, vì sao chọn hình đó.</p>
<h3>Trang này không dạy gì?</h3><p>Không có phép tính cộng, trừ và không bắt bé viết chữ số cho đẹp. Bé chỉ tô theo nét, nối, khoanh, gộp và tách nhóm đồ vật. Bộ Giáo dục và Đào tạo yêu cầu trường mầm non <a href="https://lsvn.vn/truong-mam-non-khong-duoc-day-truoc-chuong-trinh-lop-mot-cho-tre-5-tuoi-a177613.html">không dạy trước chương trình lớp 1</a>, và vào lớp 1 bé sẽ được học lại từ đầu.</p>
<h3>Nội dung dựa vào đâu?</h3><p>Dựa vào phần làm quen với toán cho trẻ 5–6 tuổi trong <a href="https://luatvietnam.vn/giao-duc/van-ban-hop-nhat-01-vbhn-bgddt-bo-giao-duc-va-dao-tao-150202-d5.html">Chương trình Giáo dục mầm non</a>: số lượng, chữ số và thứ tự trong phạm vi 10, hình và khối, đo, so sánh, vị trí, thời gian. Nội dung do trang tự soạn, chưa có giáo viên mầm non đọc duyệt. Thấy chỗ nào chưa ổn, bố mẹ báo giúp qua trang <a href="gioi-thieu.html">Giới thiệu</a>.</p>
<h3>Kết quả của bé lưu ở đâu?</h3><p>Chỉ lưu trên máy đang dùng, không cần tài khoản. Đổi máy hoặc xoá dữ liệu trình duyệt thì số sao về lại từ đầu.</p></section>
</div>
<div id="bai" hidden><div class="tren"><div class="tb"><a href="#" aria-label="Về danh sách bài">Các bài</a><h1 id="tenBai"></h1><button type="button" id="tieng" aria-label="Bật, tắt tiếng"></button></div><nav id="phan" aria-label="Các phần của bài"></nav></div><div id="san"></div></div>
<noscript><p style="padding:20px">Trang cần bật JavaScript để chơi. Bố mẹ vẫn tải được phiếu in ở nút phía trên.</p></noscript>
</main>
<footer><a href="./">Tạo đề</a><a href="hoc/toan-1/">Học Toán lớp 1</a><a href="phieu-lop-1.html">Phiếu Toán lớp 1</a><a href="gioi-thieu.html">Giới thiệu</a><a href="quyen-rieng-tu.html">Quyền riêng tư</a><p>Hình minh hoạ: <a href="https://github.com/microsoft/fluentui-emoji">Fluent Emoji</a> của Microsoft, giấy phép MIT.</p></footer>
<script>
/*! © 2026 Xưởng đề Toán – bảo lưu mọi quyền. */
${js}</script>
<script>window.goatcounter={path:function(p){return p.split('?')[0]}};{const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter='https://xuongdetoan1.goatcounter.com/count';document.head.appendChild(s)}</script>
</body></html>
`;
fs.writeFileSync(path.join(GOC,'toan-tien-lop-1.html'),html);console.log('toan-tien-lop-1.html:',(html.length/1024).toFixed(0),'KB,',BAI.length,'bài');
