/* Kiểm tra đề theo phạm vi bài tự chọn (src/mon-pham-vi.js) của trang Vật lí, Hoá học.
   Chạy: CORE=core-ly.js node tools/kiem-tra-pham-vi.js [số mã đề mỗi phạm vi]
   Mỗi lớp, kì: từng bài lẻ và nhiều phạm vi ngẫu nhiên × ba độ khó × hai cấu trúc. Điều kiện: đủ số câu, đủ 10 điểm, mọi câu đúng phạm vi, câu nào cũng qua tự kiểm,
   không cảnh báo lặp thì không có hai câu cùng dạng; cùng mã thì ra cùng đề; phạm vi trùng mặc định thì ra đúng đề của kì. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const c={console};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(__dirname,'../src',process.env.CORE||'core-ly.js'),'utf8')+'\n;Object.assign(this,{T,BLUEPRINT,STRUCTS,buildExam,bpOf,pvBai,pvMac,pvTerm,matrixOf,examFP,RNG});',c);
const N=+process.argv[2]||2,loi=[];let n=0,lap=0;const r=new c.RNG('pham-vi');
for(const term of Object.keys(c.BLUEPRINT)){if(c.BLUEPRINT[term].tn)continue; /* đề ôn tốt nghiệp không chọn phạm vi bài */
  const bp0=c.BLUEPRINT[term],L=c.pvBai(bp0.grade),[x,y]=c.pvMac(term);
  if(c.pvTerm(term,x,y)!==term)loi.push(`${term}: phạm vi mặc định ${x}–${y} không trả về kì gốc`);
  if(c.pvTerm(term,y,x)!==term&&x!==y)loi.push(`${term}: nhận phạm vi ngược`);
  const R=new Map(L.map(l=>[l+'-'+l,[l,l]]));for(let i=0;i<25;i++){const a=r.int(0,L.length-1),b=r.int(a,L.length-1);R.set(L[a]+'-'+L[b],[L[a],L[b]])}
  for(const [a,b] of R.values())for(const sk of ['chuan','tn','tn46'])for(const d of ['co_ban','chuan','nang_cao'])for(let i=0;i<N;i++){
    const t=c.pvTerm(term,a,b),st=c.STRUCTS[sk],ma=String(r.int(100,979)),ten=`${t} ${sk} ${d} mã ${ma}`;let ex;
    try{ex=c.buildExam(t,ma,d,st)}catch(e){loi.push(`${ten}: ${e.message}`);continue}
    n++;const Q=[...ex.nlc,...ex.ds,...ex.tln,...ex.tl],diem=Object.values(c.matrixOf(ex).rows).reduce((s,o)=>s+o.pts,0);
    if(ex.nlc.length!==st.n1||ex.ds.length!==st.n2||ex.tln.length!==st.n3||ex.tl.length!==st.n4)loi.push(`${ten}: sai số câu`);
    if(Math.abs(diem-10)>1e-6)loi.push(`${ten}: tổng ${diem} điểm`);
    if(Q.some(q=>q.les[0]<a||q.les[0]>b))loi.push(`${ten}: câu ngoài phạm vi`);
    if(ex.qa.bad)loi.push(`${ten}: ${ex.qa.bad} câu chưa qua tự kiểm`);
    const trung=Q.length-new Set(Q.map(q=>q.kind+q.id)).size;if(trung){lap++;if(!(ex.bp.warn||[]).length)loi.push(`${ten}: ${trung} câu cùng dạng mà không cảnh báo`)}
    if(i===0&&c.examFP(c.buildExam(t,ma,d,st)).join()!==c.examFP(ex).join())loi.push(`${ten}: cùng mã mà khác đề`);
  }
}
console.log(`${process.env.CORE||'core-ly.js'}: ${n} đề theo phạm vi, ${lap} đề có câu lặp dạng (đã cảnh báo trên trang), ${loi.length} lỗi`);
[...new Set(loi)].slice(0,30).forEach(x=>console.log('  LỖI',x));process.exit(loi.length?1:0);
