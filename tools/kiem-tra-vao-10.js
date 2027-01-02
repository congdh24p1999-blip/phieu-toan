/* Trang Ôn thi vào lớp 10 (on-thi-vao-10.html, dựng từ src/on_thi_v10.py): số câu và điểm từng chủ đề ghi trên trang phải khớp đề sinh ra.
   Chạy: node tools/kiem-tra-vao-10.js [số mã đề mỗi mức độ, mặc định 60]   (sau src/build.sh)
   Mỗi kiểu đề: đủ 10 điểm, đúng số câu đã ghi, điểm trung bình từng chủ đề lệch không quá 0,3 so với số trên trang; gộp chương và tên chủ đề khớp QZ_ONV10 (online.js). */
const fs=require('fs'),vm=require('vm'),path=require('path'),GOC=path.join(__dirname,'..'),rd=f=>fs.readFileSync(path.join(GOC,f),'utf8'),N=+process.argv[2]||60;
const c={console};vm.createContext(c);vm.runInContext([rd('src/core.js'),rd('src/v10.js'),'Object.assign(this,{STRUCTS,V10LAYOUT,buildExam,buildV10,qPts})'].join('\n;\n'),c);
const html=rd('on-thi-vao-10.html'),K=JSON.parse(html.match(/,K=(\{.*?\}),Y=/)[1]),T=JSON.parse(html.match(/var T=(\{.*?\}),K=/)[1]);
const on=vm.runInNewContext('('+rd('src/online.js').match(/const QZ_ONV10=(\{.*\});/)[1]+')'),loi=[];
const cd=Object.fromEntries([...html.matchAll(/id="cd-(\d+)".*?<b>(.*?)<\/b>/g)].map(x=>[x[1],x[2]]));
if(JSON.stringify(cd)!==JSON.stringify(on.cd))loi.push('tên chủ đề trên trang khác QZ_ONV10.cd trong online.js');
for(const t in T)if(!K[T[t]])loi.push(`${t}: không có kiểu đề ${T[t]}`);
for(const k in K){const tong={};
  for(const d of ['co_ban','chuan','nang_cao'])for(let i=0;i<N;i++){const ma=String(100+i),st=c.STRUCTS[k],ex=c.V10LAYOUT[k]?{nlc:[],ds:[],tln:[],...c.buildV10(ma,d,k)}:c.buildExam('9tn',ma,d,st);
    const cau=[...ex.nlc.map(q=>[q,st.p1]),...ex.ds.map(q=>[q,1]),...ex.tln.map(q=>[q,st.p3]),...ex.tl.map(q=>[q,c.qPts(q)])];
    if(Math.abs(cau.reduce((a,x)=>a+x[1],0)-10)>1e-6)loi.push(`${k} ${d} mã ${ma}: không đủ 10 điểm`);
    cau.forEach(([q,p])=>{const m=on.gom[q.ch]||q.ch;tong[m]=(tong[m]||0)+p/N/3});
    if(i<5){const so=r=>+(K[k].ta.match(r)||[0,0])[1],dem=[ex.nlc.length,ex.ds.length,ex.tln.length,ex.tl.length],ghi=[so(/(\d+) câu nhiều lựa chọn/),so(/(\d+) câu đúng sai/),so(/(\d+) câu trả lời ngắn/),ex.bai?so(/thành (\d+) câu/):so(/(\d+) bài tự luận/)];
      if(dem.join()!==ghi.join())loi.push(`${k} mã ${ma}: đề có ${dem} câu, trang ghi ${ghi}`);
      if(ex.bai&&ex.bai.length!==so(/^(\d+) bài/))loi.push(`${k}: đề có ${ex.bai.length} bài lớn, trang ghi khác`)}
  }
  for(const m in {...tong,...K[k].d})if(Math.abs((tong[m]||0)-(K[k].d[m]??99))>.3)loi.push(`${k}, chủ đề ${m}: trung bình ${(tong[m]||0).toFixed(2)} điểm, trang ghi ${K[k].d[m]}`);
  console.log(` ${k}: `+Object.entries(tong).map(([m,v])=>m+' '+v.toFixed(2)).join(', '));
}
console.log(`Ôn thi vào lớp 10: ${Object.keys(K).length} kiểu đề, ${Object.keys(T).length} tỉnh, ${loi.length} lỗi`);[...new Set(loi)].slice(0,30).forEach(x=>console.log('  LỖI',x));process.exit(loi.length?1:0);
