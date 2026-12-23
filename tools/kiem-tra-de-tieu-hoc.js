/* Kiểm tra đề kiểm tra lớp 2 – 5 (src/core25de.js): 12 kì, ba mức độ khó.
   – 6 câu trắc nghiệm 3 đ + 5 câu tự luận 7 đ; điểm Mức 1 – 2 – 3: Cơ bản 6–3–1, Chuẩn 5–3–2, Nâng cao 4–3–3;
   – mọi câu qua tự kiểm, không lặp dạng trong một đề; hướng dẫn chấm cộng đúng điểm của ý, phép tính trong lời giải đúng;
   – bài học đúng phạm vi của kì; có đủ yêu cầu cần đạt; kiến thức chưa học không xuất hiện (số thập phân ở lớp 2 – 4, phân số ở lớp 2, đề kì I lớp 4…);
   – mã hoán vị giữ đúng đáp án; dạng của mỗi vị trí đều có lúc xuất hiện; dạng của đề không lọt vào phiếu bài tập;
   – phiếu bài tập lớp 1 – 5: mỗi bài có ít nhất 15 dạng, phiếu 15 câu của một bài không lặp dạng ở cả ba mức độ khó.
   Chạy: node tools/kiem-tra-de-tieu-hoc.js [số mã đề mỗi loại, mặc định 200, tối đa 880] [kì, ví dụ 4gk1]. Thoát mã 1 nếu có lỗi. */
const fs=require('fs'),vm=require('vm'),path=require('path');
vm.runInThisContext(fs.readFileSync(path.join(__dirname,'../src/core.js'),'utf8')+';globalThis.__a={buildExam,makeVariant,matrixOf,qPts,TH_DE,TH_KI,TH_YCB,LESSON_TITLES,thDeChon,thMach,thHK,thPT,T,BLUEPRINT,buildWS};');
const A=globalThis.__a,N=Math.min(880,+process.argv[2]||200),chi=process.argv[3];let fails=0,n=0;const dem={},bad=(m,k=m)=>{fails++;dem[k]=(dem[k]||0)+1;if(dem[k]===1&&Object.keys(dem).length<=40)console.log('  LỖI',m)};
const MUC={co_ban:[6,3,1],chuan:[5,3,2],nang_cao:[4,3,3]},LV={NB:0,TH:1,VD:2};
const chu=h=>String(h).replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<sup>2<\/sup>/g,'²').replace(/<br>|<\/div>|<\/li>/g,' ; ').replace(/<[^>]+>/g,'').replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/\s+/g,' ');
/* phạm vi bài của từng kì */
const PV={'4gk1':[1,21],'4gk2':[1,59],'5gk1':[1,18],'5gk2':[1,55]};
for(const t in A.TH_KI)for(const l of A.TH_KI[t].tn.flat())if(!A.TH_YCB[t[0]].some(x=>x[0].includes(l)))bad(`${t} bài ${l}: thiếu yêu cầu cần đạt`);
for(const term of Object.keys(A.TH_KI)){if(chi&&chi!==term)continue;const g=+term[0],[lo,hi]=PV[term]||[1,99];
  for(const d of Object.keys(MUC)){const seen=new Set(),want=new Set(A.TH_DE[term].flatMap(s=>{const L=A.thDeChon(term,s,d).map(t=>t.id);if(L.length<(s.cau===7?1:2))bad(`${term} ${d}: vị trí ${s.cau||'TN bài '+s.bai} chỉ có ${L.length} dạng`);return s.k==='tl'?L:[]}));
    for(let c=0;c<N;c++){const code=String(100+c),tag=`${term} ${d} ${code}`,ex=A.buildExam(term,code,d),all=[...ex.nlc,...ex.tl];n++;
      if(ex.nlc.length!==6||ex.tl.length!==5||ex.ds.length||ex.tln.length)bad(tag+': sai số câu','số câu');
      if(ex.qa.bad||ex.qa.n!==11)bad(tag+': tự kiểm '+JSON.stringify(ex.qa),'tự kiểm '+term);
      const goc=all.map(q=>q.id.replace(/^de-\w+-\d+-\w\w-/,''));if(new Set(goc).size!==11)bad(tag+': lặp dạng '+goc.filter((x,i)=>goc.indexOf(x)!==i),'lặp dạng '+term);
      if(new Set(ex.nlc.map(q=>q.stem+[...q.opts].sort())).size!==6)bad(tag+': lặp câu','lặp câu');
      const muc=[0,0,0];let hinh=0;
      for(const q of all){seen.add(q.id);const K=k=>`${q.id}: ${k}`,p=q.kind==='tl'?A.qPts(q):.5;muc[LV[q.lv]]+=p;if(A.thMach(q))hinh+=p;
        if(!q.yc||!q.les||!q.les.length)bad(`${tag} ${q.id}: thiếu yêu cầu cần đạt (bài ${q.les})`,K('yc'));
        if(q.les.some(l=>l<lo||l>hi)||(/1$/.test(term)&&q.les.some(l=>A.thHK(g,l)!==1)))bad(`${tag} ${q.id}: bài ${q.les} ngoài phạm vi`,K('pv'));
        if(q.kind==='tl')q.parts.forEach((x,j)=>{const s=[...q.sol[j].matchAll(/<b class="pt">\(([\d,]+)/g)].reduce((a,m)=>a+parseFloat(m[1].replace(',','.')),0);if(Math.abs(s-x.pts)>1e-9)bad(`${tag} ${q.id} ý ${j+1}: hướng dẫn chấm cộng ${s}, ý ${x.pts} đ`,K('điểm'))});
        const de=chu(q.kind==='tl'?q.parts.map(p=>p.html).join(' ; '):q.stem+' ; '+q.opts.join(' ; ')),giai=chu(q.kind==='tl'?q.sol.join(' ; '):q.sol);
        if(/undefined|NaN|\[object|Infinity|null/.test(de+giai))bad(`${tag} ${q.id}: chữ lạ: ${de} | ${giai}`,K('chữ lạ'));
        if(A.thPT(String(q.kind==='tl'?q.sol.join('; '):q.sol).replace(/<b class="pt">.*?<\/b>/g,';').replace(/\((đặt tính.*?)\)/g,';'))===false)bad(`${tag} ${q.id}: phép tính sai trong lời giải: ${giai}`,K('phép tính'));
        if(g<5&&/\d,\d/.test(de))bad(`${tag} ${q.id}: số thập phân: ${de}`,K('tp'));
        if((g===2||term==='4gk1'||term==='4ck1')&&/class="fr/.test(JSON.stringify(q)))bad(`${tag} ${q.id}: phân số`,K('ps'));
        if(term==='2ck1'&&/ [×:] \d/.test(de))bad(`${tag} ${q.id}: nhân chia ở kì I lớp 2: ${de}`,K('nc'));
        if(/ dạng đúng$|□.*= \?/.test(de))bad(`${tag} ${q.id}: ${de}`,K('khác'));
      }
      if(muc.some((x,i)=>Math.abs(x-MUC[d][i])>1e-9))bad(`${tag}: điểm theo mức ${muc.join('–')}, cần ${MUC[d].join('–')}`,'mức '+term+d);
      if(hinh<1||hinh>5.5)bad(`${tag}: Hình học, đo lường, thống kê ${hinh} đ`,'mạch '+term);
      if(Math.abs(Object.values(A.matrixOf(ex).rows).reduce((a,r)=>a+r.pts,0)-10)>1e-9)bad(tag+': tổng điểm khác 10','tổng');
      const da=new Set(ex.nlc.map(q=>q.stem+'|'+q.opts[q.ans]));for(let v=1;v<4;v++)for(const q of A.makeVariant(ex,v).nlc)if(!da.has(q.stem+'|'+q.opts[q.ans]))bad(tag+': mã hoán vị lệch đáp án '+q.id,'hv');
    }
    const th=[...want].filter(x=>!seen.has(x));if(N>=200&&th.length)bad(`${term} ${d}: dạng không bao giờ ra: ${th.join(', ')}`);
    console.log(`  ${term} ${d}: ${seen.size} dạng trên ${N} mã đề`)}}
for(const k in A.T)for(const id in A.T[k])if(/^de-/.test(id)&&!A.T[k][id].mxo)bad(id+' lọt vào phiếu bài tập');
if(!chi)for(const g of [1,2,3,4,5]){const c={};for(const k in A.T)for(const t of Object.values(A.T[k]))if(t.g===g&&t.les&&!t.mxo)t.les.forEach(l=>c[l]=(c[l]||0)+1);
  for(const l of Object.keys(A.LESSON_TITLES[g]).map(Number)){if((c[l]||0)<15)bad(`lớp ${g} bài ${l}: mới có ${c[l]||0} dạng, cần 15`);
    for(const d in MUC)for(const code of ['101','102','103']){const r=A.buildWS({grade:g,lessons:[l],n:15,kind:'mix',diff:d,code}).repeats;if(r&&(r.length===undefined?r:r.length))bad(`lớp ${g} bài ${l} ${d}, mã ${code}: phiếu 15 câu lặp dạng`)}}}
if(fails)console.log(Object.entries(dem).map(([k,v])=>`${v}× ${k.slice(0,90)}`).slice(0,60).join('\n'));
console.log(fails?`Đề lớp 2 – 5: ${fails} lỗi`:`Đề lớp 2 – 5: ${n} đề, không có lỗi`);process.exit(fails?1:0);
