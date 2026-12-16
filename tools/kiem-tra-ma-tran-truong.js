/* Kiểm tra đề theo ma trận riêng của trường (SCHOOL_MX trong src/core3.js):
   – mỗi câu đúng chương, đúng bài được phép, đúng mức độ (câu đúng/sai: đúng mức từng ý), ô mô hình hoá lấy dạng có bối cảnh thực tế;
   – tổng điểm theo mức độ khớp ma trận; mỗi vị trí câu có bao nhiêu dạng khác nhau qua N mã đề.
   Ma trận nào có ghi điểm mong đợi (KY) thì so luôn với số liệu ghi trên bản gốc của trường.
   Cách chạy: node tools/kiem-tra-ma-tran-truong.js [N=200] [mã ma trận, mặc định tất cả] */
const fs=require('fs'),vm=require('vm'),path=require('path');
vm.runInThisContext(fs.readFileSync(path.join(__dirname,'../src/core.js'),'utf8')+';globalThis.__m={T,buildExam,makeVariant,STRUCTS,SCHOOL_MX,lvPts,MX_MH,PTS};');
const {T,buildExam,makeVariant,STRUCTS,SCHOOL_MX,lvPts,MX_MH,PTS}=globalThis.__m;
const N=+process.argv[2]||200,only=process.argv[3];
/* số liệu ghi trên bản gốc ma trận của trường (để bắt lỗi chép ma trận) */
const KY={ql1:{chPts:{1:4.25,2:3.5,3:2.25},lv:{NB:4,TH:3,VD:3},lenh:[16,10,8],nl:{TD:5.25,GQ:2.25,MH:2.5},cot:{'TD|NB':16,'TD|TH':5,'GQ|TH':5,'GQ|VD':2,'MH|VD':6}}};
let fails=0;const bad=m=>{fails++;if(fails<30)console.log('LỖI',m)};
const near=(a,b)=>Math.abs(a-b)<1e-9;
for(const [k,M] of Object.entries(SCHOOL_MX)){
  if(only&&k!==only)continue;
  const st=STRUCTS[k],cells=x=>Array.isArray(x)?{les:[x[0]],lv:x[1]}:x;
  /* 1. ma trận khớp bản gốc */
  const ky=KY[k];
  if(ky){
    const pN=st.p1,pT=st.p3,chP={},lv={NB:0,TH:0,VD:0},ln=[0,0,0],nl={},cot={};const L={NB:0,TH:1,VD:2};
    const add=(ch,l,n,p)=>{chP[ch]=(chP[ch]||0)+p;lv[l]+=p;ln[L[l]]++;nl[n]=(nl[n]||0)+p;cot[n+'|'+l]=(cot[n+'|'+l]||0)+1};
    M.nlc.forEach(e=>add(e.ch,e.lv,e.nl,pN));M.ds.forEach(e=>e.lvs.forEach((l,j)=>add(e.ch,l,e.nls[j],PTS.dsItem)));M.tln.forEach(e=>add(e.ch,e.lv,e.nl,pT));
    for(const c in ky.chPts)if(!near(chP[c],ky.chPts[c]))bad(`${k}: điểm chương ${c} = ${chP[c]}, bản gốc ${ky.chPts[c]}`);
    for(const l in ky.lv)if(!near(lv[l],ky.lv[l]))bad(`${k}: điểm mức ${l} = ${lv[l]}, bản gốc ${ky.lv[l]}`);
    if(ln.join()!==ky.lenh.join())bad(`${k}: số lệnh hỏi theo mức ${ln}, bản gốc ${ky.lenh}`);
    for(const n in ky.nl)if(!near(nl[n],ky.nl[n]))bad(`${k}: điểm năng lực ${n} = ${nl[n]}, bản gốc ${ky.nl[n]}`);
    for(const c in ky.cot)if(cot[c]!==ky.cot[c])bad(`${k}: cột ${c} có ${cot[c]} lệnh, bản gốc ${ky.cot[c]}`);
    if(Object.keys(cot).length!==Object.keys(ky.cot).length)bad(`${k}: thừa cột ${Object.keys(cot)}`);
  }
  /* 2. đề sinh ra đúng từng ô */
  const kinds=['nlc','ds','tln','tl'],seen={};let lvBad=0;
  for(const diff of ['co_ban','chuan','nang_cao'])for(let b=0;b<N;b++){
    const ex=buildExam(M.term,String(100+b),diff,st);
    kinds.forEach(kd=>(M[kd]||[]).forEach((x,i)=>{
      const e=cells(x),q=ex[kd][i],t=T[kd][q.id],tag=`${k} ${diff} ${100+b} ${kd}${i+1} ${q.id}`;
      (seen[kd+i]=seen[kd+i]||new Set()).add(q.id);
      if(e.ch&&q.ch!==e.ch)bad(tag+' sai chương');
      if(!(t.les||[]).some(l=>e.les.includes(l)))bad(tag+' sai bài');
      if(e.lvs){if((t.lvs||[]).join()!==e.lvs.join())bad(tag+' mức từng ý '+t.lvs);
        if(e.nls&&e.nls[3]==='MH'&&!t.mh)bad(tag+' ô mô hình hoá nhưng dạng không có bối cảnh thực tế');}
      else{if(q.lv!==e.lv)lvBad++;
        if(e.nl==='MH'&&!(t.mh||MX_MH.has(t.id)))bad(tag+' ô mô hình hoá nhưng dạng không có bối cảnh thực tế');}
    }));
    if(ky){const p=lvPts(ex);for(const l in ky.lv)if(!near(p[l],ky.lv[l]))bad(`${k} ${diff} ${100+b}: điểm mức ${l} = ${p[l]}`)}
    const v=makeVariant(ex,1);v.ds.forEach((q,i)=>{if(q.lvs&&q.items.map(x=>x.text).join()!==ex.ds[i].items.map(x=>x.text).join())bad(k+' mã đề khác đảo thứ tự ý đúng/sai')});
  }
  const one=Object.entries(seen).filter(([,s])=>s.size<2).map(([p])=>p);
  console.log(`${k} (${M.term}): ${3*N} đề, ${lvBad} câu lệch mức so với ô ma trận; số dạng khác nhau theo vị trí: `+Object.entries(seen).map(([p,s])=>p+':'+s.size).join(' '));
  if(one.length)console.log(`  lưu ý: vị trí ${one.join(', ')} chỉ có 1 dạng`);
  if(ky&&lvBad)bad(`${k}: ${lvBad} câu lệch mức so với ô ma trận`);
}
console.log(fails?`${fails} lỗi`:'Đạt');process.exit(fails?1:0);
