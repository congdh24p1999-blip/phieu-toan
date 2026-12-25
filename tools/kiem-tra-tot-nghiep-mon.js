/* Kiểm tra đề ôn thi tốt nghiệp của trang Vật lí, Hoá học (khungTN, src/mon-tot-nghiep.js).
   Chạy: CORE=core-ly.js node tools/kiem-tra-tot-nghiep-mon.js [số mã đề mỗi độ khó, mặc định 150]   (sau src/build.sh)
   Mỗi đề: 18 + 4 + 6 câu, 10 điểm, đúng chủ đề từng câu, đáp số Phần III vừa 4 ô, không hai câu cùng bài toán gốc, không có câu Đúng – Sai chỉ gồm phát biểu lí thuyết rời,
   tỉ lệ mức độ khớp gợi ý trên trang (hintTN), cùng mã ra cùng đề. In thêm: tỉ lệ lệnh hỏi theo lớp, số dạng khác nhau đã dùng. */
const fs=require('fs'),vm=require('vm'),path=require('path'),CORE=process.env.CORE||'core-ly.js',N=+process.argv[2]||150;
const c={console};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(__dirname,'../src',CORE),'utf8')+'\n;Object.assign(this,{T,BLUEPRINT,STRUCTS,buildExam,fmtAns,lvPts,matrixOf,examFP});',c);
const ghep=fs.readFileSync(path.join(__dirname,CORE==='core-hoa.js'?'ghep-hoa.js':'ghep-ly.js'),'utf8').match(/hintTN:(\{.*\}),/);if(!ghep)throw new Error('không thấy hintTN');
const HINT=vm.runInNewContext('('+ghep[1].replace(/\\\\/g,'\\')+')'),muc=(t,l)=>+((t.match(new RegExp(`(?:^|[\\s·:])${l}\\s(\\d+)%`))||[])[1]||0);
const bp=c.BLUEPRINT['12tn'],loi=[];let n=0;
for(const diff of ['co_ban','chuan','nang_cao']){const lop={},dang=new Set(),tb={NB:0,TH:0,VD:0,VDC:0};let lenh=0;
  for(let i=0;i<N;i++){const ma=String(100+i),ten=`${diff} mã ${ma}`,ex=c.buildExam('12tn',ma,diff,c.STRUCTS.chuan),Q=[...ex.nlc,...ex.ds,...ex.tln];n++;
    if([ex.nlc.length,ex.ds.length,ex.tln.length,ex.tl.length].join()!=='18,4,6,0')loi.push(`${ten}: sai số câu`);
    if(Math.abs(Object.values(c.matrixOf(ex).rows).reduce((s,o)=>s+o.pts,0)-10)>1e-6)loi.push(`${ten}: không đủ 10 điểm`);
    if(ex.nlc.map(q=>q.ch).sort().join()!==bp.nlc.slice().sort().join())loi.push(`${ten}: Phần I lệch chủ đề`);
    for(const k of ['ds','tln'])ex[k].forEach((q,j)=>{if(![].concat(bp[k][j]).includes(q.ch))loi.push(`${ten}: ${q.id} lệch chủ đề`)});
    ex.tln.forEach(q=>{const a=c.fmtAns(q.ans);if(a.length>4)loi.push(`${ten}: ${q.id} đáp số ${a} dài quá 4 ô`)});
    ex.ds.forEach(q=>{if(c.T.ds[q.id].lt)loi.push(`${ten}: ${q.id} chỉ gồm phát biểu lí thuyết`)});
    const G=Q.map(q=>c.T[q.kind][q.id].grp);if(new Set(G).size!==G.length)loi.push(`${ten}: hai câu cùng bài toán gốc: ${G.filter((g,j)=>G.indexOf(g)!==j)}`);
    if(ex.qa.bad)loi.push(`${ten}: ${ex.qa.bad} câu chưa qua tự kiểm`);
    if(i<5&&c.examFP(c.buildExam('12tn',ma,diff,c.STRUCTS.tn)).join()!==c.examFP(ex).join())loi.push(`${ten}: cùng mã mà khác đề`);
    Q.forEach(q=>{const g=c.T[q.kind][q.id].g,x=q.kind==='ds'?4:1;lop[g]=(lop[g]||0)+x;lenh+=x;dang.add(q.kind+q.id)});
    const p=c.lvPts(ex);for(const l in tb)tb[l]+=p[l]*10/N}
  for(const l in tb)if(Math.abs(tb[l]-muc(HINT[diff],l))>1.5)loi.push(`${diff}: ${l} trung bình ${tb[l].toFixed(1)}%, gợi ý trên trang ghi ${muc(HINT[diff],l)}%`);
  console.log(` ${diff}: ${Object.entries(tb).map(([l,v])=>l+' '+v.toFixed(1)+'%').join(', ')}; lệnh hỏi theo lớp: ${Object.entries(lop).map(([g,v])=>`lớp ${g} ${(100*v/lenh).toFixed(0)}%`).join(', ')}; ${dang.size} dạng khác nhau trong ${N} đề`);
}
console.log(`${CORE}: ${n} đề ôn tốt nghiệp, ${loi.length} lỗi`);[...new Set(loi)].slice(0,30).forEach(x=>console.log('  LỖI',x));process.exit(loi.length?1:0);
