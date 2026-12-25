/* Kiểm tra đề chung ba phân môn của trang Khoa học tự nhiên (src/khtn/khtn-khung.js).
   Chạy: node tools/kiem-tra-khtn.js [số mã đề mỗi phạm vi] [lớp]   (không ghi lớp thì kiểm tra cả bốn lớp)
   Mỗi lớp, kì: dạy song song, dạy nối tiếp, từng bài lẻ, nhiều phạm vi ngẫu nhiên × ba độ khó × các cấu trúc. Điều kiện: đủ số câu, đủ 10 điểm, mọi câu đúng phạm vi và đúng nhóm bài,
   câu nào cũng qua tự kiểm, đề mặc định có đủ các phân môn và điểm mỗi phân môn lệch không quá 0,75 đ so với tỉ lệ số bài, không cảnh báo lặp thì không có hai câu cùng dạng; cùng mã thì ra cùng đề. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const c={console};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(__dirname,'../src/core-khtn.js'),'utf8')+'\n;Object.assign(this,{T,BLUEPRINT,STRUCTS,STRUCT_ORDER,DIFFS,LESSON_TITLES,YCCD,buildExam,bpOf,pvBai,pvTerm,pvDoc,matrixOf,examFP,khPM,khNhom,khDoc,khViet,KH_KI,RNG,buildWS,structTotal});',c);
const N=+process.argv[2]||1,LOP=process.argv[3]?[+process.argv[3]]:[6,7,8,9],loi=[];const macDinh=[];let n=0,lap=0;const r=new c.RNG('khtn');
for(const g of LOP)for(const l of c.pvBai(g)){if(!c.LESSON_TITLES[g][l])loi.push(`lớp ${g} bài ${l}: thiếu tên bài`);if((c.YCCD[g][l]||[]).length!==3)loi.push(`lớp ${g} bài ${l}: thiếu yêu cầu cần đạt`)}
for(const term of Object.keys(c.BLUEPRINT)){
  const b0=c.BLUEPRINT[term],g=b0.grade;if(!LOP.includes(g))continue;const ki=term.slice(-3),ss=c.khViet(b0.pvO);
  if(c.pvTerm(term,'ss')!==term||c.pvTerm(term,ss)!==term||c.pvTerm(term,'L9-1')!==term||c.pvTerm(term,'x')!==term)loi.push(`${term}: phạm vi mặc định hoặc phạm vi sai không trả về kì gốc`);
  const R=new Set(['ss','nt']),ng=p=>{const L=c.pvBai(g).filter(l=>c.khPM(g,l)===p),a=r.int(0,L.length-1),b=r.int(a,L.length-1);return`${p}${L[a]}-${L[b]}`};
  if(ki==='gk1')c.pvBai(g).forEach(l=>R.add(`${c.khPM(g,l)}${l}-${l}`));
  for(let i=0;i<12;i++){const P=['L','H','S'].filter(()=>r.chance(.75));if(P.length)R.add(P.map(ng).join('.'))}
  for(const pv of R)for(const sk of c.STRUCT_ORDER)for(const d of ['co_ban','chuan','nang_cao'])for(let i=0;i<(pv==='ss'||pv==='nt'?N*5:N);i++){
    if(!c.pvDoc(pv))loi.push(`${pv}: link không nhận`);
    const t=c.pvTerm(term,pv),st=c.STRUCTS[sk],ma=String(r.int(100,979)),ten=`${t} ${sk} ${d} mã ${ma}`;let ex;
    try{ex=c.buildExam(t,ma,d,st)}catch(e){loi.push(`${ten}: ${e.message}`);continue}
    n++;if((pv==='ss'||pv==='nt')&&(ex.bp.warn||[]).length)macDinh.push(ten+': '+ex.bp.warn.join('; '));const Q=[...ex.nlc,...ex.ds,...ex.tln,...ex.tl],o=c.BLUEPRINT[t].pvO,diem=Object.values(c.matrixOf(ex).rows).reduce((s,x)=>s+x.pts,0);
    if(ex.nlc.length!==st.n1||ex.ds.length!==st.n2||ex.tln.length!==st.n3||ex.tl.length!==st.n4)loi.push(`${ten}: sai số câu`);
    if(Math.abs(diem-10)>1e-6)loi.push(`${ten}: tổng ${diem} điểm`);
    for(const q of Q){const l=q.les[0],v=o[c.khPM(g,l)];if(!v||l<v[0]||l>v[1]||q.ch!==c.khNhom(g,l))loi.push(`${ten}: câu ${q.id} ngoài phạm vi`)}
    if(ex.qa.bad)loi.push(`${ten}: ${ex.qa.bad} câu chưa qua tự kiểm`);
    /* điểm từng phân môn tính lại từ các câu trong đề */
    const pm={},cong=(q,p)=>{const k=c.khPM(g,q.les[0]);pm[k]=(pm[k]||0)+p};ex.nlc.forEach(q=>cong(q,st.p1));ex.ds.forEach(q=>cong(q,1));ex.tln.forEach(q=>cong(q,st.p3));ex.tl.forEach(q=>cong(q,1));
    const W=c.BLUEPRINT[t].pmW,tw=Object.values(W).reduce((a,x)=>a+x,0);
    for(const k in W){if(Math.abs((pm[k]||0)-ex.bp.pmD[k])>1e-6)loi.push(`${ten}: điểm ghi ở ma trận khác điểm thật (${k})`);if((pv==='ss'||pv==='nt')&&(!pm[k]||Math.abs(pm[k]-10*W[k]/tw)>.75))loi.push(`${ten}: ${k} ${pm[k]||0} điểm, tỉ lệ số bài là ${(10*W[k]/tw).toFixed(2)}`)}
    const trung=Q.length-new Set(Q.map(q=>q.kind+q.id)).size;if(trung){lap++;if(!(ex.bp.warn||[]).length)loi.push(`${ten}: ${trung} câu cùng dạng mà không cảnh báo`)}
    if(i===0&&c.examFP(c.buildExam(t,ma,d,st)).join()!==c.examFP(ex).join())loi.push(`${ten}: cùng mã mà khác đề`);
  }
}
let ph=0,lp=[];for(const g of LOP)for(const l of c.pvBai(g))for(const d of ['co_ban','chuan','nang_cao']){const w=c.buildWS({grade:g,lessons:[l],n:10,kind:'mix',diff:d,code:'101'});ph++;const s=['nlc','ds','tln','tl'].reduce((a,k)=>a+w[k].length,0);if(s!==10)loi.push(`phiếu lớp ${g} bài ${l}: ${s} câu`);if(w.repeats)lp.push(`${g}.${l} ${d}: ${w.repeats}`)}
console.log(`core-khtn.js: ${n} đề, ${lap} đề có câu lặp dạng (đã cảnh báo trên trang); ${ph} phiếu một bài 10 câu, ${lp.length} phiếu có câu lặp dạng; ${loi.length} lỗi`);
if(macDinh.length)console.log('  phạm vi mặc định có lặp dạng:',macDinh.length,macDinh.slice(0,6).join(' | '));
if(lp.length)console.log('  phiếu lặp:',lp.slice(0,40).join(' | '));
[...new Set(loi)].slice(0,30).forEach(x=>console.log('  LỖI',x));process.exit(loi.length?1:0);
