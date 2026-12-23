/* Kiểm tra bản tách theo lớp (tools/tach-lop.js) sinh đề, phiếu giống hệt bản một file (src/core.js).
   Với mỗi lớp: chỉ nạp phần chung + các file lớp mà trang sẽ tải cho lớp đó, rồi so
   – dữ liệu và thứ tự của mọi dạng câu đã nạp,
   – đề mọi kì của lớp (3 mức độ, vài mã đề), danh sách bài và phiếu bài tập từng bài, đề ôn thi vào 10.
   Chạy: node tools/kiem-tra-tach.js [số mã đề mỗi kì, mặc định 3] [--nen: dùng file lớp đã nén trong lop/;
   bản nén có thể khác ở dấu qa.deep vì esbuild viết lại hàm chk, bản một file khi xuất bản cũng bị nén như vậy] */
const fs=require('fs'),path=require('path'),vm=require('vm');
const SRC=path.resolve(__dirname,'../src'),LOP=process.argv.includes('--nen')?path.resolve(__dirname,'../lop'):path.join(SRC,'out','lop'),NC=+process.argv[2]||3;
const rd=f=>fs.readFileSync(f,'utf8');
const v10=rd(path.join(SRC,'v10.js'));
const need=new Function(rd(path.join(SRC,'lop-nap.js')).match(/const lopNeed=[^\n]*/)[0]+';return lopNeed')();
const EXPORT=';this.__A={T,BLUEPRINT,buildExam,wsLessons,buildWS,buildV10,V10LAYOUT,DIFFS,STRUCTS,SCHOOL_MX};';
function world(scripts){const c={console:{log(){},warn(){},error(){}}};vm.createContext(c);for(const s of scripts)vm.runInContext(s,c);vm.runInContext(EXPORT,c);return c.__A}
const CORE=rd(path.join(SRC,'core.js'));
const DATA=t=>{const o={};for(const p of Object.keys(t).sort())if(!['gen','_tidy','_o'].includes(p)&&typeof t[p]!=='function')o[p]=t[p];return JSON.stringify(o)};
const J=x=>JSON.stringify(x);
let fails=0,checks=0;const bad=m=>{fails++;if(fails<=20)console.log('  LỖI',m)};
for(const g of [1,2,3,4,5,6,7,8,9,10,11,12]){
  /* mỗi lớp dùng hai bản mới tinh, gọi theo cùng một trình tự (một số bộ nhớ đệm phụ thuộc các lần gọi trước) */
  const F=world([CORE,v10]),ks=need(g),A=world([rd(path.join(SRC,'core-chung.js')),...ks.map(k=>rd(path.join(LOP,k+'.js'))),v10]);
  const gs=new Set(ks.map(k=>k==='tn'?'tn':+k));let nT=0;
  for(const k in F.T){
    const want=Object.keys(F.T[k]).filter(id=>gs.has(F.T[k][id].g||8)),have=Object.keys(A.T[k]).filter(id=>gs.has(A.T[k][id].g||8));
    if(J(want)!==J(have))bad(`lớp ${g} ${k}: thứ tự/danh sách dạng khác (${want.length} so với ${have.length})`);
    for(const id of want){nT++;if(!A.T[k][id]||DATA(A.T[k][id])!==DATA(F.T[k][id]))bad(`lớp ${g} ${k} ${id}: dữ liệu dạng khác`)}}
  const terms=Object.keys(F.BLUEPRINT).filter(t=>F.BLUEPRINT[t].grade===g);let nE=0,nW=0;
  for(const t of terms)for(const d of Object.keys(F.DIFFS))for(let c=0;c<NC;c++){const code=String(101+c*37);checks++;nE++;
    let a,b;try{a=J(F.buildExam(t,code,d))}catch(e){a='ERR '+e.message}try{b=J(A.buildExam(t,code,d))}catch(e){b='ERR '+e.message}
    if(a!==b)bad(`đề ${t} ${d} mã ${code} khác`)}
  /* đề theo ma trận riêng của trường (SCHOOL_MX) */
  for(const k of Object.keys(F.SCHOOL_MX).filter(k=>terms.includes(F.SCHOOL_MX[k].term)))for(const d of Object.keys(F.DIFFS))for(let c=0;c<NC;c++){const code=String(101+c*37),t=F.SCHOOL_MX[k].term;checks++;nE++;
    let a,b;try{a=J(F.buildExam(t,code,d,F.STRUCTS[k]))}catch(e){a='ERR '+e.message}try{b=J(A.buildExam(t,code,d,A.STRUCTS[k]))}catch(e){b='ERR '+e.message}
    if(a!==b||a.startsWith('ERR'))bad(`đề ${t} ma trận ${k} ${d} mã ${code} khác`)}
  const L=J(F.wsLessons(g));if(L!==J(A.wsLessons(g)))bad(`lớp ${g}: danh sách bài khác`);
  for(const l of F.wsLessons(g))for(const [d,code] of [['chuan','101'],['nang_cao','202']]){checks++;nW++;
    const o={grade:g,lessons:[l.n],n:15,kind:'mix',diff:d,code};let a,b;
    try{a=J(F.buildWS(o))}catch(e){a='ERR '+e.message}try{b=J(A.buildWS(o))}catch(e){b='ERR '+e.message}
    if(a!==b)bad(`phiếu lớp ${g} bài ${l.n} ${d} khác`)}
  if(g===9)for(const key of Object.keys(F.V10LAYOUT))for(const d of Object.keys(F.DIFFS)){checks++;
    if(J(F.buildV10('101',d,key))!==J(A.buildV10('101',d,key)))bad(`đề vào 10 ${key} ${d} khác`)}
  console.log(`lớp ${g} (tải ${ks.join(', ')}): ${nT} dạng, ${nE} đề, ${nW} phiếu`);
}
console.log(fails?`Bản tách: ${fails} chỗ khác bản một file`:`Bản tách: giống hệt bản một file (${checks} lần so)`);
process.exit(fails?1:0);
