/* Kiểm tra thẻ Ma trận và bảng tóm tắt ma trận xếp đúng chương:
   – mỗi bài học nằm đúng chương SGK của nó và chỉ xuất hiện dưới một chương;
   – không câu nào bị rơi khỏi ma trận (tổng điểm các dòng = tổng điểm đề);
   – bảng tóm tắt (matrixOf) và thẻ Ma trận (mxData) cho cùng số điểm theo chương;
   – bảng LES_CH_END (les-fix.js) khớp với chương mà đa số dạng của mỗi bài được gắn (wsLessons).
   Cách chạy: node tools/kiem-tra-chuong-ma-tran.js [N=30] [lớp] (sau khi có src/core.js). */
const fs=require('fs'),vm=require('vm'),path=require('path');
const SRC=path.join(__dirname,'../src'),rd=f=>fs.readFileSync(path.join(SRC,f),'utf8');
/* ui.js cần trình duyệt nên chỉ lấy các khai báo mà mx.js, v10.js dùng */
const ui=rd('ui.js'),i0=ui.indexOf('function partTitles(bp){'),i1=ui.indexOf('\n}\n',i0);
if(i0<0||i1<0)throw new Error('không tìm thấy partTitles trong ui.js');
const line=s=>{const l=ui.split('\n').find(x=>x.startsWith(s));if(!l)throw new Error('không tìm thấy '+s);return l};
vm.runInThisContext([rd('core.js'),line('const ROM10='),ui.slice(i0,i1+2),rd('mx.js'),rd('v10.js'),
  'globalThis.__m={BLUEPRINT,STRUCTS,LES_CH_END,LESSON_TITLES,V10LAYOUT,buildExam,makeVariant,matrixOf,mxData,buildV10,v10BP,wsLessons,setExt:v=>{ALLOW_EXT=v}};'].join('\n;\n'));
const M=globalThis.__m,N=+process.argv[2]||30,only=+process.argv[3]||0;
const chOf=(g,l)=>M.LES_CH_END[g].findIndex(b=>l<=b)+1;
let fails=0,n=0;const bad=m=>{fails++;if(fails<=30)console.log('LỖI',m)};
const near=(a,b)=>Math.abs(a-b)<1e-9;

for(const g of Object.keys(M.LES_CH_END).map(Number)){
  if(only&&g!==only)continue;
  M.wsLessons(g).filter(l=>l.n<100).forEach(l=>{if(chOf(g,l.n)!==l.ch)bad(`bảng LES_CH_END lớp ${g}: Bài ${l.n} ở chương ${chOf(g,l.n)}, các dạng gắn chương ${l.ch}`)});
  const last=Math.max(...Object.keys(M.LESSON_TITLES[g]).map(Number).filter(x=>x<100));
  if(M.LES_CH_END[g][M.LES_CH_END[g].length-1]!==last)bad(`bảng LES_CH_END lớp ${g}: bài cuối phải là ${last}`);
}
function check(tag,v,bp){
  n++;const d=M.mxData(v,bp),seen={};let p=0;const byCh={};
  d.used.forEach(c=>c.list.forEach(r=>{
    p+=r.pts;byCh[c.c]=(byCh[c.c]||0)+r.pts;
    if(!r.les||bp.tn)return;
    const c0=chOf(bp.grade,r.les);
    if(c0!==c.c&&bp.chapters.includes(c0))bad(`${tag}: Bài ${r.les} (chương ${c0}) xếp dưới chương ${c.c}`);
    if(seen[r.les])bad(`${tag}: Bài ${r.les} có mặt ở chương ${seen[r.les]} và ${c.c}`);seen[r.les]=c.c;
  }));
  if(!near(p,d.tot.all))bad(`${tag}: các dòng cộng được ${p} điểm, đề ${d.tot.all} điểm`);
  return byCh;
}
for(const term of Object.keys(M.BLUEPRINT)){
  const g=M.BLUEPRINT[term].grade;if(!M.LES_CH_END[g]||only&&g!==only)continue;
  for(const [sk,st] of Object.entries(M.STRUCTS))for(const diff of ['co_ban','chuan','nang_cao'])for(const ext of [false,true]){
    M.setExt(ext);
    for(let b=0;b<N;b++){
      let ex;try{ex=M.buildExam(term,String(101+b),diff,st)}catch(e){break}   /* cấu trúc không dùng cho đề này */
      const tag=`${term} ${sk} ${diff}${ext?' mở rộng':''} mã ${101+b}`,by=check(tag,M.makeVariant(ex,0),ex.bp),m=M.matrixOf(ex);
      for(const c in m.rows)if(!near(m.rows[c].pts,by[c]||0))bad(`${tag}: chương ${c} bảng tóm tắt ${m.rows[c].pts} điểm, thẻ Ma trận ${by[c]||0} điểm`);
    }
  }
}
if(!only||only===9){M.setExt(false);for(const k of Object.keys(M.V10LAYOUT))for(const diff of ['co_ban','chuan','nang_cao'])for(let b=0;b<N;b++){
  const ex=M.buildV10(String(101+b),diff,k);check(`9tn ${k} ${diff} mã ${101+b}`,{code:ex.code,nlc:[],ds:[],tln:[],tl:ex.tl},M.v10BP())}}
console.log(`${n} đề, ${fails?fails+' lỗi':'Đạt'}`);process.exit(fails?1:0);
