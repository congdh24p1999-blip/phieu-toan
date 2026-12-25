/* Phần chung để ghép trang của một môn khác Toán từ bộ máy của trang Toán (dùng trong ghep-ly.js, ghep-hoa.js, ghep-khtn.js).
   core1.js, core2.js: giữ hàm dùng chung, bỏ các lệnh đăng kí dạng Toán 8.
   ghepMon({ma, thuMuc, lop, nen, cuoi, trang, ten, moTa, dai, MON}):
     ma: chữ đặt tên file core-<ma>.js; thuMuc: thư mục trong src/; lop: thứ tự ghép file dạng câu theo lớp; nen, cuoi: file ghép trước, sau các file dạng câu;
     trang: tên file html; ten: tên môn; moTa: thẻ description; dai: chữ chỉ lớp ("6 – 12"); nutLop: các lớp hiện ở ô chọn; MON: khai báo MON_HOC (xem mx.js; phamVi: dòng phạm vi bài học theo lớp đang chọn);
     riêng trang ghép nhiều phân môn (ghep-khtn.js): core (hàm tự ghép phần lõi), oPhamVi, css, giaoDien (ô chọn phạm vi, kiểu dáng, file giao diện riêng) */
const fs=require('fs'),path=require('path');
const SRC=path.join(__dirname,'../src'),rd=f=>fs.readFileSync(path.join(SRC,f),'utf8');
let acorn;for(const p of ['acorn','/opt/npm-tools/node_modules/acorn'])try{acorn=require(p);break}catch(e){}
if(!acorn)throw new Error('ghep-mon: cần gói acorn');
const REG=new Set(['NLC','DS','TLN','TL','reg']);
function boDang(js){
  let out='',i=0;
  for(const n of acorn.parse(js,{ecmaVersion:2022}).body)
    if(n.type==='ExpressionStatement'&&n.expression.type==='CallExpression'&&REG.has(n.expression.callee.name)){out+=js.slice(i,n.start);i=n.end}
  return out+js.slice(i);
}
const doi=(s,L)=>{for(const [a,b] of L){const n=typeof a==='string'?s.split(a).length-1:(s.match(a)||[]).length;if(!n)throw new Error('ghep-mon: head.html không còn đoạn '+String(a).slice(0,80));s=typeof a==='string'?s.split(a).join(b):s.replace(a,b)}return s};
const U='https://congdh24p1999-blip.github.io/phieu-toan/';
module.exports=function ghepMon(o){
  const ds=(tm,ma,g)=>fs.readdirSync(path.join(SRC,tm)).filter(f=>new RegExp(`^${ma}${g}[a-z]\\.js$`).test(f)).sort(); /* các file dạng câu của một lớp */
  const core=o.core?o.core({rd,ds,boDang,acorn}):[boDang(rd('core1.js')),boDang(rd('core2.js')),rd('mon-nen.js'),...o.nen.map(f=>rd(o.thuMuc+'/'+f)),...o.lop.flatMap(g=>ds(o.thuMuc,o.ma,g)).map(f=>rd(o.thuMuc+'/'+f)),rd('core3.js'),rd('mon-pham-vi.js'),...o.cuoi.map(f=>rd(o.thuMuc+'/'+f)),rd('core9ws.js'),o.chuong,rd('figtidy.js')].join('\n');
  fs.writeFileSync(path.join(SRC,`core-${o.ma}.js`),core);
  const X=`Xưởng đề ${o.ten}`;
  let h=doi(rd('head.html'),[
    [/<meta name="description" content="[^"]*">/,`<meta name="description" content="${o.moTa}">`],
    [/<meta property="og:description" content="[^"]*">/,`<meta property="og:description" content="${o.moTa}">`],
    ['Xưởng đề Toán – tạo đề kiểm tra Toán lớp 1 – 12',`${X} – tạo đề kiểm tra, phiếu bài tập ${o.ten} ${o.dai}`],
    [`<link rel="canonical" href="${U}">`,`<link rel="canonical" href="${U}${o.trang}">`],
    [`<meta property="og:url" content="${U}">`,`<meta property="og:url" content="${U}${o.trang}">`],
    ['<meta property="og:site_name" content="Xưởng đề Toán">',`<meta property="og:site_name" content="${X}">`],
    [/<script type="application\/ld\+json">[\s\S]*?<\/script>/,`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'WebApplication',name:X,url:U+o.trang,description:o.moTa,applicationCategory:'EducationalApplication',operatingSystem:'Mọi trình duyệt',inLanguage:'vi',isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:'VND'},author:{'@type':'Person',name:'Thầy Công',url:'https://congdh24p1999-blip.github.io/'}})}</script>`],
    ['<h1 class="brand">Xưởng <span>đề</span> Toán</h1>',`<h1 class="brand">Xưởng <span>đề</span> ${o.ten}</h1>`],
    [/<nav class="toplinks"[\s\S]*?<\/nav>/,'<nav class="toplinks" aria-label="Trang khác"><a class="toplink" href="./">Xưởng đề Toán</a><a class="toplink" href="huong-dan.html">Hướng dẫn</a></nav>'],
    [/(<p class="tagline" id="tagline">)[^<]*/,`$1Tạo đề kiểm tra ${o.ten} ${o.dai} có đáp án và hướng dẫn chấm. Mỗi lần bấm là một đề khác, in thẳng ra khổ A4.`],
    [/(<div class="seg" id="gradeSeg"[^>]*>)[\s\S]*?<\/div>/,`$1\n          ${o.nutLop.map(g=>`<label><input type="radio" name="grade" value="${g}">${g}</label>`).join('')}\n        </div>\n        <p class="hint" id="gradeHint"></p>`],
    [/<nav aria-label="Liên kết cuối trang">[\s\S]*?<\/nav>/,`<nav aria-label="Liên kết cuối trang">\n      <a href="${o.trang}">Tạo đề ${o.ten}</a><a href="./">Xưởng đề Toán</a><a href="huong-dan.html">Hướng dẫn, hỏi đáp</a><a href="gioi-thieu.html">Giới thiệu</a><a href="huong-dan-thu-diem.html">Thu điểm về Google Sheet</a><a href="quyen-rieng-tu.html">Quyền riêng tư</a><a href="gioi-thieu.html#lien-he">Liên hệ, góp ý</a>\n    </nav>`],
    ['© 2026 Xưởng đề Toán ·',`© 2026 ${X} ·`],
    [/<noscript>[\s\S]*?<\/noscript>/,'<noscript><p class="nojs">Trang tạo đề cần bật JavaScript. Bật JavaScript trong trình duyệt rồi tải lại trang.</p></noscript>'],
    [/<label><input type="radio" name="term" value="tn">[\s\S]*?<\/label>/,'<span hidden id="tnLbl"></span>'],
    ['        <p class="hint" id="boDe" hidden></p>\n      </div>\n',`        <p class="hint" id="boDe" hidden></p>
      </div>
      <div class="field only-exam" id="pvField" role="group" aria-labelledby="pvLbl">
        ${o.oPhamVi||`<span class="lbl" id="pvLbl">Phạm vi bài</span>
        <div class="pvbox"><label for="pvA">Từ</label><select id="pvA"></select><label for="pvB">đến</label><select id="pvB"></select></div>
        <button type="button" class="linkbtn" id="pvMac" hidden>Về phạm vi mặc định của kì</button>`}
      </div>
`],
    ['.sbox[hidden]{display:none}','.sbox[hidden]{display:none}\n.pvbox{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 8px;align-items:center;font-size:.9rem}\n.pvbox select{text-overflow:ellipsis}'+(o.css?'\n'+o.css:'')],
    ['<label class="switch"><input type="checkbox" id="ext">','<label class="switch" style="display:none"><input type="checkbox" id="ext">'],
    ['<a href="./?tuluyen=1">Tự luyện</a> · <a href="gioi-thieu.html">Giới thiệu Xưởng đề Toán</a>','<a href="gioi-thieu.html">Giới thiệu</a>'],
    ['Phòng/Sở GD&ĐT, ví dụ: Phòng GD&ĐT Quận 1','Sở GD&ĐT, ví dụ: Sở GD&ĐT Nghệ An'],
  ]);
  const page=h+core+'\n</script>\n<script>\n'+o.MON+'\n'+['mx.js','v10.js','thde.js','ui.js','docx.js','site.js','qr.js','online.js',...(o.giaoDien||[])].map(rd).join('')+`
</script>\n</body>\n</html>\n`;
  fs.writeFileSync(path.join(__dirname,'..',o.trang),page);
  const n={},vm=require('vm'),c={console};vm.createContext(c);vm.runInContext(core+'\n;this.T=T;',c);let t=0;for(const k in c.T)t+=n[k]=Object.keys(c.T[k]).length;console.log(`trang ${o.ten}:`,t,'dạng câu',JSON.stringify(n));
};
