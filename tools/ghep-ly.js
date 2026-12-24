/* Ghép trang Vật lí (../vat-li.html) từ bộ máy chung của trang Toán và ngân hàng câu hỏi trong src/ly/.
   core1.js, core2.js: giữ hàm dùng chung, bỏ các lệnh đăng kí dạng Toán 8. Chạy trong build.sh, sau tach-lop.js.
   Đầu ra: src/core-ly.js (cho các bộ kiểm tra: đặt biến môi trường CORE=core-ly.js) và vat-li.html (chưa nén). */
const fs=require('fs'),path=require('path');
const SRC=path.join(__dirname,'../src'),rd=f=>fs.readFileSync(path.join(SRC,f),'utf8');
let acorn;for(const p of ['acorn','/opt/npm-tools/node_modules/acorn'])try{acorn=require(p);break}catch(e){}
if(!acorn)throw new Error('ghep-ly: cần gói acorn');
const REG=new Set(['NLC','DS','TLN','TL','reg']);
function boDang(js){
  let out='',i=0;
  for(const n of acorn.parse(js,{ecmaVersion:2022}).body)
    if(n.type==='ExpressionStatement'&&n.expression.type==='CallExpression'&&REG.has(n.expression.callee.name)){out+=js.slice(i,n.start);i=n.end}
  return out+js.slice(i);
}
/* lớp 11, 12 trước, lớp 10, 9, 8, 7, 6 sau (dùng lại các kí hiệu khai báo ở lớp 11, 12) */
const LY=[11,12,10,9,8,7,6].flatMap(g=>fs.readdirSync(path.join(SRC,'ly')).filter(f=>new RegExp(`^ly${g}[a-z]\\.js$`).test(f)).sort());
const core=[boDang(rd('core1.js')),boDang(rd('core2.js')),rd('ly/ly-nen.js'),...LY.map(f=>rd('ly/'+f)),rd('core3.js'),rd('ly/ly-khung.js'),rd('ly/ly-yccd.js'),rd('core9ws.js'),'WS_CH_NAMES[6]=CHL6;WS_CH_NAMES[7]=CHL7;WS_CH_NAMES[8]=CHL8;WS_CH_NAMES[9]=CHL9;WS_CH_NAMES[10]=CHL10;WS_CH_NAMES[11]=CHL;WS_CH_NAMES[12]=CHL12;',rd('figtidy.js')].join('\n');
fs.writeFileSync(path.join(SRC,'core-ly.js'),core);

/* ---- Trang ---- */
const doi=(s,L)=>{for(const [a,b] of L){const n=typeof a==='string'?s.split(a).length-1:(s.match(a)||[]).length;if(!n)throw new Error('ghep-ly: head.html không còn đoạn '+String(a).slice(0,80));s=typeof a==='string'?s.split(a).join(b):s.replace(a,b)}return s};
const U='https://congdh24p1999-blip.github.io/phieu-toan/';
const MT='Tạo đề kiểm tra giữa kì, cuối kì và phiếu bài tập Vật lí 6 – 12 (Kết nối tri thức), có đáp án, hướng dẫn chấm, ma trận, xuất Word, in khổ A4. Miễn phí.';
let h=doi(rd('head.html'),[
  [/<meta name="description" content="[^"]*">/,`<meta name="description" content="${MT}">`],
  [/<meta property="og:description" content="[^"]*">/,`<meta property="og:description" content="${MT}">`],
  ['Xưởng đề Toán – tạo đề kiểm tra Toán lớp 1 – 12','Xưởng đề Vật lí – tạo đề kiểm tra, phiếu bài tập Vật lí 6 – 12'],
  [`<link rel="canonical" href="${U}">`,`<link rel="canonical" href="${U}vat-li.html">`],
  [`<meta property="og:url" content="${U}">`,`<meta property="og:url" content="${U}vat-li.html">`],
  ['<meta property="og:site_name" content="Xưởng đề Toán">','<meta property="og:site_name" content="Xưởng đề Vật lí">'],
  [/<script type="application\/ld\+json">[\s\S]*?<\/script>/,`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'WebApplication',name:'Xưởng đề Vật lí',url:U+'vat-li.html',description:MT,applicationCategory:'EducationalApplication',operatingSystem:'Mọi trình duyệt',inLanguage:'vi',isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:'VND'},author:{'@type':'Person',name:'Thầy Công',url:'https://congdh24p1999-blip.github.io/'}})}</script>`],
  ['<h1 class="brand">Xưởng <span>đề</span> Toán</h1>','<h1 class="brand">Xưởng <span>đề</span> Vật lí</h1>'],
  [/<nav class="toplinks"[\s\S]*?<\/nav>/,'<nav class="toplinks" aria-label="Trang khác"><a class="toplink" href="./">Xưởng đề Toán</a><a class="toplink" href="huong-dan.html">Hướng dẫn</a></nav>'],
  [/(<p class="tagline" id="tagline">)[^<]*/,'$1Tạo đề kiểm tra Vật lí 6 – 12 có đáp án và hướng dẫn chấm. Mỗi lần bấm là một đề khác, in thẳng ra khổ A4.'],
  [/(<div class="seg" id="gradeSeg"[^>]*>)[\s\S]*?<\/div>/,'$1\n          <label><input type="radio" name="grade" value="6">6</label><label><input type="radio" name="grade" value="7">7</label><label><input type="radio" name="grade" value="8">8</label><label><input type="radio" name="grade" value="9">9</label><label><input type="radio" name="grade" value="10">10</label><label><input type="radio" name="grade" value="11">11</label><label><input type="radio" name="grade" value="12">12</label>\n        </div>\n        <p class="hint">Hiện có phần Vật lí của Khoa học tự nhiên 6 (Bài 1 – 8, Bài 40 – 55), Khoa học tự nhiên 7 (Bài 1, Bài 8 – 20), Khoa học tự nhiên 8 (Bài 1, Bài 13 – 29) và Khoa học tự nhiên 9 (Bài 1 – 17), Vật lí 10 (Bài 1 – 34), Vật lí 11 (Bài 1 – 26), Vật lí 12 (Bài 1 – 25), cả năm.</p>'],
  [/<nav aria-label="Liên kết cuối trang">[\s\S]*?<\/nav>/,'<nav aria-label="Liên kết cuối trang">\n      <a href="vat-li.html">Tạo đề Vật lí</a><a href="./">Xưởng đề Toán</a><a href="huong-dan.html">Hướng dẫn, hỏi đáp</a><a href="gioi-thieu.html">Giới thiệu</a><a href="huong-dan-thu-diem.html">Thu điểm về Google Sheet</a><a href="quyen-rieng-tu.html">Quyền riêng tư</a><a href="gioi-thieu.html#lien-he">Liên hệ, góp ý</a>\n    </nav>'],
  ['© 2026 Xưởng đề Toán ·','© 2026 Xưởng đề Vật lí ·'],
  [/<noscript>[\s\S]*?<\/noscript>/,'<noscript><p class="nojs">Trang tạo đề cần bật JavaScript. Bật JavaScript trong trình duyệt rồi tải lại trang.</p></noscript>'],
  [/<label><input type="radio" name="term" value="tn">[\s\S]*?<\/label>/,'<span hidden id="tnLbl"></span>'],
  ['<label class="switch"><input type="checkbox" id="ext">','<label class="switch" style="display:none"><input type="checkbox" id="ext">'],
  ['<a href="./?tuluyen=1">Tự luyện</a> · <a href="gioi-thieu.html">Giới thiệu Xưởng đề Toán</a>','<a href="gioi-thieu.html">Giới thiệu</a>'],
  ['Phòng/Sở GD&ĐT, ví dụ: Phòng GD&ĐT Quận 1','Sở GD&ĐT, ví dụ: Sở GD&ĐT Nghệ An'],
]);
const MON=`const MON_HOC={ten:'Vật lí',hoa:'VẬT LÍ',file:'VatLi',xuong:'Xưởng đề Vật lí',trang:'vat-li.html',ls:'-ly',ev:'ly-',lop:[6,7,8,9,10,11,12],phut:45,chDu:true,
  /* thành phần năng lực vật lí theo Chương trình môn Vật lí 2018 */
  nl:(q,l)=>/^l6-[1-8]-|^l7-(1|9|20)-|^l8-(1|14|25|27)-|^l9-(1|9)-|^l[6-9]-\\d+-tn|^l10-(3|6|11|22|30)-|^l11-(10|15|26)-|^l1[02]-\\d+-tn/.test(q.id||'')?'TH':l<2?'NT':'VD',nlTxt:'NT – nhận thức vật lí; TH – tìm hiểu thế giới tự nhiên dưới góc độ vật lí; VD – vận dụng kiến thức, kĩ năng đã học',
  monLop:Object.fromEntries([6,7,8,9].map(g=>[g,{ten:'Khoa học tự nhiên (phần Vật lí)',hoa:'KHTN (PHẦN VẬT LÍ)',ct:'Khoa học tự nhiên',nlTxt:'NT – nhận thức khoa học tự nhiên; TH – tìm hiểu tự nhiên; VD – vận dụng kiến thức, kĩ năng đã học'}])),
  vdc:'“vận dụng cao” ở đây là bài cần thêm một bước suy luận, không phải bài thi học sinh giỏi',de:'Tạo đề kiểm tra Vật lí'};`;
const page=h+core+'\n</script>\n<script>\n'+MON+'\n'+['mx.js','v10.js','thde.js','ui.js','docx.js','site.js','qr.js','online.js'].map(rd).join('')+`
</script>\n</body>\n</html>\n`;
fs.writeFileSync(path.join(__dirname,'../vat-li.html'),page);
const n={};{const vm=require('vm'),c={console};vm.createContext(c);vm.runInContext(core+'\n;this.T=T;',c);let t=0;for(const k in c.T)t+=n[k]=Object.keys(c.T[k]).length;console.log('trang Vật lí:',t,'dạng câu',JSON.stringify(n))}
