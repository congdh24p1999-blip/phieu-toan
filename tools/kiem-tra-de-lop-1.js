/* Kiểm tra đề kiểm tra lớp 1 (src/core01de.js): cuối học kì I (1ck1), cuối năm (1ck2), ba mức độ khó.
   – 6 câu trắc nghiệm + 6 câu tự luận, tổng 10 điểm; Số và phép tính 8 đ, Hình học và đo lường 2 đ;
   – điểm Mức 1 – 2 – 3 đúng như dòng gợi ý trên trang (Cơ bản 6–3–1, Chuẩn 5–3–2, Nâng cao 4–3–3);
   – mọi câu qua tự kiểm, không lặp dạng trong một đề; điểm từng dòng hướng dẫn chấm cộng lại đúng điểm của ý;
   – số không vượt phạm vi: cuối kì I đến 10, cuối năm đến 100; không có phép tính có nhớ;
   – không dùng kiến thức lớp 2 (ki-lô-gam, lít, phép nhân, phép chia, phút);
   – mã hoán vị giữ đúng đáp án; dạng câu của mỗi vị trí đều có lúc xuất hiện.
   Chạy: node tools/kiem-tra-de-lop-1.js [số mã đề mỗi loại, mặc định 300, tối đa 880]. Thoát mã 1 nếu có lỗi. */
const fs=require('fs'),vm=require('vm'),path=require('path');
vm.runInThisContext(fs.readFileSync(path.join(__dirname,'../src/core.js'),'utf8')+';globalThis.__a={buildExam,makeVariant,matrixOf,qPts,TH_DE,TH_YC,TH_YCQ,thDeIds,thMach,thNho,T,wsLessons};');
const A=globalThis.__a,N=Math.min(880,+process.argv[2]||300);let fails=0,n=0;const bad=m=>{if(++fails<=30)console.log('  LỖI',m)};
const MUC={co_ban:[6,3,1],chuan:[5,3,2],nang_cao:[4,3,3]},LV={NB:0,TH:1,VD:2};
const chu=h=>String(h).replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<br>|<\/div>|<\/li>/g,' ; ').replace(/<[^>]+>/g,'').replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/\s+/g,' ');
for(const k of Object.keys(A.TH_YCQ))if(!A.T.nlc[k]&&!A.T.tl[k])bad('TH_YCQ có mã dạng lạ '+k);
for(const term of ['1ck1','1ck2']){
  for(const s of A.TH_DE[term]){if(!A.TH_YC[s.yc])bad('thiếu yêu cầu cần đạt '+s.yc);for(const id of [...s.ids,...(s.cb||[]),...(s.nc||[])])if(!A.T[s.k][id])bad(`${term}: không có dạng ${id}`)}
  for(const d of Object.keys(MUC)){const seen=new Set(),want=new Set(A.TH_DE[term].flatMap(s=>A.thDeIds(s,d)));
    for(let c=0;c<N;c++){const code=String(100+c),tag=`${term} ${d} ${code}`,ex=A.buildExam(term,code,d),all=[...ex.nlc,...ex.tl];n++;
      if(ex.nlc.length!==6||ex.tl.length!==6||ex.ds.length||ex.tln.length)bad(tag+': sai số câu');
      if(ex.qa.bad||ex.qa.n!==12)bad(tag+': tự kiểm '+JSON.stringify(ex.qa));
      if(new Set(all.map(q=>q.id)).size!==12)bad(tag+': lặp dạng');
      const muc=[0,0,0],mach=[0,0];
      for(const q of all){seen.add(q.id);const p=q.kind==='tl'?A.qPts(q):.5;muc[LV[q.lv]]+=p;mach[A.thMach(q.ch)]+=p;
        if(!q.yc||!q.les||!q.les.length)bad(`${tag} ${q.id}: thiếu bài học hoặc yêu cầu cần đạt`);
        if(q.kind==='tl')q.parts.forEach((x,j)=>{const s=[...q.sol[j].matchAll(/<b class="pt">\(([\d,]+)/g)].reduce((a,m)=>a+parseFloat(m[1].replace(',','.')),0);if(Math.abs(s-x.pts)>1e-9)bad(`${tag} ${q.id} ý ${j+1}: hướng dẫn chấm cộng ${s}, ý ${x.pts} đ`)});
        const de=chu(q.kind==='tl'?q.parts.map(p=>p.html).join(' ; '):q.stem+' ; '+q.opts.join(' ; ')),so=(de.match(/\d+/g)||[]).map(Number),mx=term==='1ck1'?10:100;
        if(so.some(x=>x>mx))bad(`${tag} ${q.id}: số vượt ${mx}: ${de}`);
        if(/ki-lô-gam|\bkg\b|\blít\b|×|phút|đề-xi-mét/.test(de))bad(`${tag} ${q.id}: kiến thức lớp 2: ${de}`);
        for(const m of de.matchAll(/(\d+) ([+−]) (\d+)/g))if(term==='1ck2'&&A.thNho(+m[1],m[2],+m[3]))bad(`${tag} ${q.id}: phép tính có nhớ ${m[0]}`);
      }
      if(muc.some((x,i)=>Math.abs(x-MUC[d][i])>1e-9))bad(`${tag}: điểm theo mức ${muc.join('–')}, cần ${MUC[d].join('–')}`);
      if(mach[0]!==8||mach[1]!==2)bad(`${tag}: điểm theo mạch ${mach.join('–')}, cần 8–2`);
      if(Math.abs(Object.values(A.matrixOf(ex).rows).reduce((a,r)=>a+r.pts,0)-10)>1e-9)bad(tag+': tổng điểm khác 10');
      const da=new Set(ex.nlc.map(q=>q.stem+'|'+q.opts[q.ans]));for(let v=1;v<4;v++)for(const q of A.makeVariant(ex,v).nlc)if(!da.has(q.stem+'|'+q.opts[q.ans]))bad(tag+': mã hoán vị lệch đáp án '+q.id);
    }
    const th=[...want].filter(x=>!seen.has(x));if(N>=200&&th.length)bad(`${term} ${d}: dạng không bao giờ ra: ${th.join(', ')}`);
    console.log(`  ${term} ${d}: ${seen.size} dạng trên ${N} mã đề`)}}
for(const k in A.T)for(const id in A.T[k])if(/^de[12]-/.test(id)&&!A.T[k][id].mxo)bad(id+' lọt vào phiếu bài tập');
/* phiếu bài tập lớp 1 cũng không được có ki-lô-gam (lớp 2 mới học) */
{const {RNG}=vm.runInThisContext('({RNG})');for(const k in A.T)for(const id in A.T[k])if(/^th1-/.test(id))for(let s=1;s<=60;s++){const q=A.T[k][id].gen(new RNG(s*7+3));if(/ki-lô-gam|\d kg\b/.test(JSON.stringify(q))){bad(id+' có ki-lô-gam');break}}}
console.log(fails?`Đề lớp 1: ${fails} lỗi`:`Đề lớp 1: ${n} đề, không có lỗi`);process.exit(fails?1:0);
