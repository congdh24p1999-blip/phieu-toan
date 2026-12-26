/* Ghép trang tạo đề. Toán, Vật lí, Hoá học, Sinh học, Khoa học tự nhiên dùng chung MỘT trang (src/head.html), chọn môn ở đầu trang:
     mon/chung.js                       giao diện, bộ máy ra đề, Word, làm bài online: chung cho mọi môn
     mon/toan.js, ly.js, hoa.js, sinh.js, khtn.js  ngân hàng câu hỏi của từng môn, trang chỉ tải môn đang chọn (src/mon-chon.js); Toán tải thêm lop/<lớp>.js
     index.html                         trang chính, mở môn bằng ?mon=toan|ly|hoa|sinh|khtn
     vat-li.html, hoa-hoc.html, sinh-hoc.html, khoa-hoc-tu-nhien.html  cũng là trang đó, mở sẵn môn tương ứng: giữ cho link đã chia sẻ và để Google, Zalo hiện đúng tên môn
   Chạy trong build.sh, sau tach-lop.js. Các file html ghi ra chưa nén (minify.mjs nén sau). */
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const GOC=path.join(__dirname,'..'),SRC=path.join(GOC,'src'),rd=f=>fs.readFileSync(path.join(SRC,f),'utf8');
const {ghiMon}=require('./ghep-mon.js');
const U='https://congdh24p1999-blip.github.io/phieu-toan/';
ghiMon('toan','Xưởng đề Toán',['core-chung.js','yccd9.js','yccd.js'].map(rd).join('\n'));
const MON=[require('./ghep-ly.js'),require('./ghep-hoa.js'),require('./ghep-sinh.js'),require('./ghep-khtn.js')];
ghiMon('chung','Xưởng đề Toán',['mx.js','mon-dung.js','v10.js','thde.js','ui.js','docx.js','site.js','qr.js','moingay.js','online.js','tuluyen.js'].map(rd).join('\n'));
/* ngân hàng câu hỏi của môn và mon/chung.js chạy chung một trang: trùng tên ở ngoài cùng thì trình duyệt bỏ cả file, nên dừng ngay lúc dựng */
{let acorn;try{acorn=require('acorn')}catch(e){acorn=require(require('child_process').execSync('npm root -g').toString().trim()+'/acorn')}
  const ten=f=>acorn.parse(fs.readFileSync(path.join(GOC,'mon',f+'.js'),'utf8'),{ecmaVersion:'latest'}).body.flatMap(n=>n.type==='VariableDeclaration'?n.declarations.map(d=>d.id.name):n.type==='FunctionDeclaration'?[n.id.name]:[]).filter(Boolean),C=new Set(ten('chung'));
  for(const m of ['toan',...MON.map(o=>o.ma)]){const t=ten(m).filter(x=>C.has(x));if(t.length)throw new Error(`mon/${m}.js và mon/chung.js cùng khai báo: ${t.join(', ')}`)}}
const V=Object.fromEntries(['chung','toan',...MON.map(o=>o.ma)].map(k=>[k,crypto.createHash('sha1').update(fs.readFileSync(path.join(GOC,'mon',k+'.js'))).digest('hex').slice(0,8)]));

const doi=(s,L)=>{for(const [a,b] of L){const n=typeof a==='string'?s.split(a).length-1:(s.match(a)||[]).length;if(!n)throw new Error('ghep-trang: head.html không còn đoạn '+String(a).slice(0,80));s=typeof a==='string'?s.split(a).join(b):s.replace(a,()=>b)}return s};
const HEAD=rd('head.html'),TD=HEAD.match(/<title>(.*?)<\/title>/)[1],tieuDe=o=>`Xưởng đề ${o.ten} – tạo đề kiểm tra, phiếu bài tập ${o.ten} ${o.dai}`;
const DS={toan:{ten:'Toán',trang:'',ls:'',lop:[1,2,3,4,5,6,7,8,9,10,11,12],td:TD}};
for(const o of MON)DS[o.ma]={ten:o.ten,trang:o.trang,ls:'-'+o.ma,lop:o.nutLop,td:tieuDe(o)};
const NAP=`/* tải ngân hàng câu hỏi của môn đang chọn */
const MON_V=${JSON.stringify(V)};
function monLoi(){const p=document.createElement('p');p.className='nojs';p.textContent='Không tải được dữ liệu của môn này. Kiểm tra mạng rồi tải lại trang.';document.body.prepend(p)}
document.write('<script src="mon/'+MON_MD+'.js?v='+MON_V[MON_MD]+'" onerror="monLoi()"><\\/script>');
`;
const KHUNG=doi(HEAD,[['/*@MON-CHON@*/',doi(rd('mon-chon.js'),[['/*@MON-DS@*/{}',JSON.stringify(DS)]])]])
  +`<script>\n${NAP}${rd('lop-nap.js')}</script>\n<script src="mon/chung.js?v=${V.chung}"></script>\n</body>\n</html>\n`;
fs.writeFileSync(path.join(GOC,'index.html'),KHUNG);

for(const o of MON){
  const X=`Xưởng đề ${o.ten}`;
  fs.writeFileSync(path.join(GOC,o.trang),doi(KHUNG,[
    ['<html lang="vi">',`<html lang="vi" data-mon="${o.ma}">`],
    [/<meta name="description" content="[^"]*">/,`<meta name="description" content="${o.moTa}">`],
    [/<meta property="og:description" content="[^"]*">/,`<meta property="og:description" content="${o.moTa}">`],
    [`<title>${TD}</title>`,`<title>${tieuDe(o)}</title>`],
    [/<meta property="og:title" content="[^"]*">/,`<meta property="og:title" content="${tieuDe(o)}">`],
    [`<link rel="canonical" href="${U}">`,`<link rel="canonical" href="${U}${o.trang}">`],
    [`<meta property="og:url" content="${U}">`,`<meta property="og:url" content="${U}${o.trang}">`],
    [`<meta property="og:image" content="${U}og.png">`,`<meta property="og:image" content="${U}og-${o.trang.replace('.html','.png')}">`],   /* ảnh hiện khi dán link vào Zalo, Facebook; làm lại bằng tools/og-anh.py mon */
    ['<meta property="og:site_name" content="Xưởng đề Toán">',`<meta property="og:site_name" content="${X}">`],
    [/<script type="application\/ld\+json">[\s\S]*?<\/script>/,`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'WebApplication',name:X,url:U+o.trang,description:o.moTa,applicationCategory:'EducationalApplication',operatingSystem:'Mọi trình duyệt',inLanguage:'vi',isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:'VND'},author:{'@type':'Person',name:'Thầy Công',url:'https://congdh24p1999-blip.github.io/'}})}</script>`],
    ['<b class="tenmon">Toán</b>',`<b class="tenmon">${o.ten}</b>`],
    ['<span class="tenmon">Toán</span>',`<span class="tenmon">${o.ten}</span>`],
    [/<p class="tagline" id="tagline">[^<]*/,`<p class="tagline" id="tagline">Tạo đề kiểm tra ${o.ten} ${o.dai} có đáp án và hướng dẫn chấm. Mỗi lần bấm là một đề khác, in thẳng ra khổ A4.`],
    [/<noscript>[\s\S]*?<\/noscript>/,'<noscript><p class="nojs">Trang tạo đề cần bật JavaScript. Bật JavaScript trong trình duyệt rồi tải lại trang.</p></noscript>'],
  ]));
}
