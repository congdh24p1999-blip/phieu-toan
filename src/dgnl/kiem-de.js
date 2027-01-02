/* Soát các đề đã xuất trong dgnl/ (gọi từ tools/kiem-tra-dgnl.js). */
const fs=require('fs'),path=require('path');
module.exports=(bao,soat,tho,GOC)=>{
  const {KY,CD,SO_DE}=require('./khung.js');let n=0;const thay={};
  for(const ky in KY)for(let so=1;so<=SO_DE;so++){
    const ma=`${ky}-${so}`,F=path.join(GOC,'dgnl',ma+'.json');if(!fs.existsSync(F)){bao('thiếu đề '+ma);continue}
    const E=JSON.parse(fs.readFileSync(F,'utf8'));if(E.ma!==ma)bao(ma+': sai mã');
    for(const p of E.phan){const f=KY[ky].phan[p.id];if(p.cau.length!==f.so||p.phut!==f.phut)bao(`${ma} ${p.id}: ${p.cau.length} câu, ${p.phut} phút`);
      const de=new Set;p.cau.forEach((q,i)=>{const t=`${ma} ${p.id} câu ${i+1} (${q.id})`;soat(q,t);n++;if(!CD[q.c])bao(t+': thiếu chủ đề');if(q.h&&!fs.existsSync(path.join(GOC,'hoc',q.h+'.html')))bao(t+': link bài học hỏng '+q.h);if(q.n!=null&&!E.nl[q.n])bao(t+': thiếu ngữ liệu');
        const k=tho(q.d)+(q.n!=null?'@'+q.n:'')+(q.p?[...q.p].sort():'');if(de.has(k))bao(t+': lặp câu');de.add(k);
        if(ky==='vact'&&q.k!=='mot')bao(t+': V-ACT chỉ có câu chọn một');if(ky==='hsa'&&!['mot','dien'].includes(q.k))bao(t+': HSA chỉ có câu chọn một và điền')});
      const v=p.cau.filter(q=>q.k==='mot').map(q=>q.a);for(let i=0;i<4;i++){const c=v.filter(x=>x===i).length/v.length;if(c<.08||c>.45)console.log(`  (chú ý) ${ma} ${p.id}: phương án ${'ABCD'[i]} đúng ${Math.round(c*100)}%`)}}
  }
  console.log(`Đề đã xuất: ${n} câu đã soát`)};
