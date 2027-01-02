/* Logic và phân tích số liệu (V-ACT). Bài suy luận: máy liệt kê hết các cách xếp thoả mãn rồi mới đặt câu hỏi nên đáp án luôn đúng. */
const {CHUM,f,fx,tron,i_,ps,M,MS,N,D,S,K,bang,duong,cot,banh}=require('./nen.js');
const hv=a=>a.length<2?[a]:a.flatMap((x,i)=>hv([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
const tap=(a,k)=>k===0?[[]]:a.length<k?[]:[...tap(a.slice(1),k-1).map(x=>[a[0],...x]),...tap(a.slice(1),k)];
const TEN=['An','Bình','Chi','Dũng','Giang','Hà','Khoa','Lan','Minh','Nga'];

CHUM('logic','thutu','Xếp thứ tự theo điều kiện','',r=>{
  const X=r.pick([['năm học sinh','thuyết trình','lượt'],['năm vận động viên','vào chạy tiếp sức','lượt'],['năm bạn','biểu diễn văn nghệ','lượt']]),T=r.shuffle(TEN).slice(0,5),P=hv([0,1,2,3,4]);   /* p[i] = vị trí của người i */
  const dk=()=>{const [a,b]=r.shuffle([0,1,2,3,4]),k=r.int(1,5);return r.pick([
    {t:`${T[a]} ở trước ${T[b]}.`,ok:p=>p[a]<p[b],s:'t'+a+b},{t:`${T[a]} ngay sau ${T[b]}.`,ok:p=>p[a]===p[b]+1,s:'n'+a+b},{t:`${T[a]} không ở lượt đầu và không ở lượt cuối.`,ok:p=>p[a]>0&&p[a]<4,s:'g'+a},
    {t:`${T[a]} và ${T[b]} không liền nhau.`,ok:p=>Math.abs(p[a]-p[b])>1,s:'k'+Math.min(a,b)+Math.max(a,b)},{t:`${T[a]} không ở lượt thứ ${k}.`,ok:p=>p[a]!==k-1,s:'o'+a}])};
  for(let z=0;z<4000;z++){
    const C=[dk(),dk(),dk(),dk()];if(new Set(C.map(c=>c.s)).size<4||C.filter(c=>c.s[0]==='o').length>1||C.filter(c=>c.s[0]==='g').length>1)continue;
    const L=P.filter(p=>C.every(c=>c.ok(p)));if(L.length<4||L.length>7)continue;
    if(C.some((c,i)=>P.filter(p=>C.every((d,j)=>i===j||d.ok(p))).length===L.length))continue;   /* điều kiện thừa */
    const ten=p=>[0,1,2,3,4].map(v=>T[p.indexOf(v)]).join(', '),liet=L.map(ten).sort();
    /* câu 2: cố định một người ở một lượt thì còn đúng một người chắc chắn ở lượt khác */
    const ds=[];for(let a=0;a<5;a++)for(let v=0;v<5;v++){const Q=L.filter(p=>p[a]===v);if(!Q.length||Q.length===L.length)continue;for(let w=0;w<5;w++)if(w!==v){const ai=[...new Set(Q.map(p=>p.indexOf(w)))];if(ai.length===1&&new Set(L.map(p=>p.indexOf(w))).size>1)ds.push([a,v,w,ai[0]])}}
    const khong=[];for(let a=0;a<5;a++){const co=new Set(L.map(p=>p[a]));if(co.size===4||co.size===1)khong.push([a,co])}
    if(!ds.length)continue;
    const sai=r.shuffle(P.filter(p=>C.filter(c=>!c.ok(p)).length===1)),s3=[];for(const c of C){const x=sai.find(p=>!c.ok(p)&&!s3.includes(p));if(x)s3.push(x)}if(s3.length<3)continue;
    const [a,v,w,b]=r.pick(ds),q=[
      M(r,'Thứ tự nào dưới đây có thể xảy ra (từ lượt 1 đến lượt 5)?',ten(r.pick(L)),s3.slice(0,3).map(ten),`Các phương án còn lại đều vi phạm một điều kiện: ${s3.slice(0,3).map(p=>`${ten(p)} trái với “${C.find(c=>!c.ok(p)).t.replace(/\.$/,'')}”`).join('; ')}.`),
      M(r,`Nếu ${T[a]} ở lượt thứ ${v+1} thì ai chắc chắn ở lượt thứ ${w+1}?`,T[b],T.filter((x,i)=>i!==b&&i!==a),`Với ${T[a]} ở lượt ${v+1}, các thứ tự thoả mãn là: ${L.filter(p=>p[a]===v).map(ten).join('; ')}. Lượt ${w+1} luôn là ${T[b]}.`),
      MS(r,'Có tất cả bao nhiêu thứ tự thoả mãn các điều kiện?',L.length,[L.length+1,L.length+2,L.length-1,L.length-2],`Các thứ tự thoả mãn: ${liet.join('; ')}.`,{k:0})];
    return{nl:`<p>${X[0][0].toUpperCase()+X[0].slice(1)} ${T.join(', ')} ${X[1]} lần lượt từ lượt 1 đến lượt 5, mỗi lượt một bạn, thoả mãn:</p><ul>${C.map(c=>`<li>${c.t}</li>`).join('')}</ul>`,q}}
  throw new Error('không tìm được bộ điều kiện')});

CHUM('logic','chonnhom','Chọn nhóm theo điều kiện','',r=>{
  const T=r.shuffle(TEN).slice(0,7),all=tap([0,1,2,3,4,5,6],4);
  const viec=r.pick(['đi thi hùng biện','tham gia ban tổ chức hội chợ','dự trại hè khoa học']);
  for(let z=0;z<4000;z++){
    const [a,b,c,d,e,g,h]=r.shuffle([0,1,2,3,4,5,6]),co=(s,x)=>s.includes(x);
    const C=[{t:`Nếu chọn ${T[a]} thì phải chọn ${T[b]}.`,ok:s=>!co(s,a)||co(s,b)},{t:`Không chọn cả ${T[c]} và ${T[d]}.`,ok:s=>!(co(s,c)&&co(s,d))},{t:`Phải chọn ít nhất một trong hai bạn ${T[e]}, ${T[c]}.`,ok:s=>co(s,e)||co(s,c)},
      r.pick([{t:`Nếu chọn ${T[g]} thì không chọn ${T[b]}.`,ok:s=>!co(s,g)||!co(s,b)},{t:`${T[g]} và ${T[h]} phải cùng được chọn hoặc cùng không được chọn.`,ok:s=>co(s,g)===co(s,h)}])];
    const L=all.filter(s=>C.every(x=>x.ok(s)));if(L.length<4||L.length>12)continue;
    const ten=s=>s.map(x=>T[x]).join(', '),s1=r.shuffle(all.filter(s=>C.filter(x=>!x.ok(s)).length===1)),s3=[];for(const x of C){const y=s1.find(s=>!x.ok(s)&&!s3.includes(s));if(y)s3.push(y)}if(s3.length<3)continue;
    /* câu 2: nếu chọn x thì ai chắc chắn được chọn */
    const ds=[];for(let x=0;x<7;x++){const Q=L.filter(s=>co(s,x));if(!Q.length)continue;const ch=[0,1,2,3,4,5,6].filter(y=>y!==x&&Q.every(s=>co(s,y)));if(ch.length===1&&!L.every(s=>co(s,ch[0])))ds.push([x,ch[0],Q])}
    const k2=[];for(let x=0;x<7;x++)for(let y=x+1;y<7;y++)if(!L.some(s=>co(s,x)&&co(s,y)))k2.push([x,y]);
    const k1=[];for(let x=0;x<7;x++)for(let y=x+1;y<7;y++)if(L.some(s=>co(s,x)&&co(s,y)))k1.push([x,y]);
    const ng=k2.filter(([x,y])=>!(x===Math.min(c,d)&&y===Math.max(c,d)));if(!ds.length||!ng.length)continue;
    const [x,y,Q]=r.pick(ds),[u,v]=r.pick(ng),cap=([m,n])=>`${T[m]} và ${T[n]}`;
    return{nl:`<p>Cần chọn 4 trong 7 bạn ${T.join(', ')} ${viec}, thoả mãn:</p><ul>${C.map(c=>`<li>${c.t}</li>`).join('')}</ul>`,q:[
      M(r,'Nhóm nào dưới đây thoả mãn mọi điều kiện?',ten(r.pick(L)),s3.slice(0,3).map(ten),`Các nhóm còn lại đều vi phạm một điều kiện: ${s3.slice(0,3).map(s=>`${ten(s)} trái với “${C.find(c=>!c.ok(s)).t.replace(/\.$/,'')}”`).join('; ')}.`),
      M(r,`Nếu chọn ${T[x]} thì bạn nào chắc chắn cũng được chọn?`,T[y],T.filter((_,i)=>i!==x&&i!==y),`Các nhóm thoả mãn có ${T[x]}: ${Q.map(ten).join('; ')}. Nhóm nào cũng có ${T[y]}.`),
      M(r,'Hai bạn nào không thể cùng được chọn?',cap([u,v]),r.shuffle(k1).slice(0,3).map(cap),`Trong ${L.length} nhóm thoả mãn (${L.map(ten).join('; ')}), không nhóm nào có cả ${cap([u,v])}.`)]}}
  throw new Error('không tìm được bộ điều kiện')});

CHUM('logic','ghepdoi','Ghép người với môn học và ngày trực','',r=>{
  const T=r.shuffle(TEN).slice(0,4),MH=r.shuffle(['Toán','Vật lí','Hoá học','Sinh học','Tin học']).slice(0,4),NG=['thứ Hai','thứ Ba','thứ Tư','thứ Năm'],P=hv([0,1,2,3]),all=P.flatMap(m=>P.map(n=>({m,n})));
  const dich=r.pick(all),m=dich.m,n=dich.n,nm=x=>m.indexOf(x),nn=x=>n.indexOf(x);   /* m[i]: môn của người i; n[i]: ngày của người i */
  const kho=[];
  for(let i=0;i<4;i++){for(let j=0;j<4;j++){if(m[i]!==j)kho.push({t:`${T[i]} không giỏi nhất môn ${MH[j]}.`,ok:z=>z.m[i]!==j,w:1});if(n[i]!==j)kho.push({t:`${T[i]} không trực ${NG[j]}.`,ok:z=>z.n[i]!==j,w:1})}
    for(let j=0;j<4;j++)if(i!==j){if(n[i]<n[j])kho.push({t:`${T[i]} trực trước ${T[j]}.`,ok:z=>z.n[i]<z.n[j],w:2});if(n[i]===n[nm(j)]+1)kho.push({t:`${T[i]} trực ngay sau bạn giỏi ${MH[j]}.`,ok:z=>z.n[i]===z.n[z.m.indexOf(j)]+1,w:4});if(n[i]!==n[nm(j)]&&n[i]<n[nm(j)])kho.push({t:`${T[i]} trực trước bạn giỏi ${MH[j]}.`,ok:z=>z.n[i]<z.n[z.m.indexOf(j)],w:3})}
    kho.push({t:`Bạn giỏi ${MH[m[i]]} trực ${NG[n[i]]}.`,ok:z=>z.n[z.m.indexOf(m[i])]===n[i],w:3})}
  let C=[],L=all;for(const c of r.shuffle(kho).sort((a,b)=>b.w-a.w+(r.f()-.5)*2)){const k=L.filter(c.ok);if(k.length<L.length){C.push(c);L=k}if(L.length===1)break}
  for(let i=C.length-1;i>=0;i--){const D_=C.filter((_,j)=>j!==i);if(all.filter(z=>D_.every(c=>c.ok(z))).length===1)C=D_}
  C=r.shuffle(C);const kq=`Lời giải duy nhất: ${T.map((t,i)=>`${t} giỏi ${MH[m[i]]}, trực ${NG[n[i]]}`).join('; ')}.`,a=r.int(0,3),b=r.pick([0,1,2,3].filter(x=>x!==a)),c=r.pick([0,1,2,3].filter(x=>x!==a&&x!==b));
  return{nl:`<p>Bốn bạn ${T.join(', ')} mỗi người giỏi nhất một môn trong các môn ${MH.join(', ')} và mỗi người trực nhật một ngày từ thứ Hai đến thứ Năm, không ai trùng môn, trùng ngày. Biết rằng:</p><ul>${C.map(x=>`<li>${x.t}</li>`).join('')}</ul>`,q:[
    M(r,`${T[a]} giỏi nhất môn nào?`,MH[m[a]],MH.filter((_,i)=>i!==m[a]),`Lập bảng người – môn – ngày rồi loại trừ dần theo từng điều kiện. ${kq}`),
    M(r,`Ai trực nhật ${NG[n[b]]}?`,T[b],T.filter((_,i)=>i!==b),kq),
    M(r,`Bạn giỏi ${MH[m[c]]} trực nhật ngày nào?`,NG[n[c]][0].toUpperCase()+NG[n[c]].slice(1),NG.filter((_,i)=>i!==n[c]).map(x=>x[0].toUpperCase()+x.slice(1)),kq)]}});

CHUM('solieu','thiphan','Hai biểu đồ tròn','',r=>{
  const H=['Hãng A','Hãng B','Hãng C','Khác'],[a,b]=r.pick([[[40,25,15,20],[30,35,20,15]],[[35,30,20,15],[30,25,35,10]],[[45,20,15,20],[36,32,12,20]]]),t0=r.pick([10,20]),t1=t0*1.5,sl=(v,t)=>v.map(x=>x*t/100),x0=sl(a,t0),x1=sl(b,t1),tang=x1.map((x,i)=>x/x0[i]),j=tang.indexOf(Math.max(...tang)),c=0;
  return{nl:`<p>Biểu đồ thể hiện thị phần điện thoại (theo số máy bán ra) ở một thị trường. Tổng số máy bán ra là ${t0} triệu máy năm 2020 và ${t1} triệu máy năm 2025.</p>`+banh(H,[['Năm 2020',a],['Năm 2025',b]],`Thị phần năm 2020: ${H.map((h,i)=>h+' '+a[i]+'%').join(', ')}; năm 2025: ${H.map((h,i)=>h+' '+b[i]+'%').join(', ')}`)+'<p class="nguon">Số liệu giả định để ra đề.</p>',
  q:[
    MS(r,'Năm 2025, hãng B bán được nhiều hơn năm 2020 bao nhiêu triệu máy?',tron(x1[1]-x0[1],3),[(b[1]-a[1])*t1/100,x1[1],(b[1]-a[1])*t0/100,x0[1]],`${t1}·${b[1]}% − ${t0}·${a[1]}% = ${f(x1[1])} − ${f(x0[1])} = ${f(x1[1]-x0[1])} triệu máy.`,{dv:'triệu máy'}),
    M(r,`Nhận định nào về hãng A là đúng?`,x1[0]>x0[0]?'Thị phần giảm nhưng số máy bán ra tăng.':'Thị phần giảm và số máy bán ra giảm.',[x1[0]>x0[0]?'Thị phần giảm và số máy bán ra giảm.':'Thị phần giảm nhưng số máy bán ra tăng.','Thị phần tăng và số máy bán ra tăng.','Thị phần tăng nhưng số máy bán ra giảm.'],`Số máy từ ${f(x0[0])} lên ${f(x1[0])} triệu, thị phần từ ${a[0]}% còn ${b[0]}%.`),
    M(r,'Hãng (nhóm) nào có tốc độ tăng số máy bán ra lớn nhất từ 2020 đến 2025?',H[j],H.filter((_,i)=>i!==j),`Tỉ số số máy 2025 so với 2020: ${H.map((h,i)=>h+' '+f(tang[i])).join(', ')}.`)]}});

CHUM('solieu','tanso','Bảng tần số ghép nhóm','toan-11/9',r=>{
  const k=r.pick([0,1,2]),F=[[40,90,160,140,70],[30,80,150,150,90],[50,110,170,120,50]][k],B=r.pick([40,45]),w=5,n=F.reduce((a,b)=>a+b),m=F.map((_,i)=>B+w*(i+.5)),tb=F.reduce((s,x,i)=>s+x*m[i],0)/n;let cf=0,i=0;while(cf+F[i]<n/2){cf+=F[i];i++}const me=B+w*i+(n/2-cf)/F[i]*w,N_=j=>`[${B+w*j}; ${B+w*(j+1)})`,tren=F[3]+F[4];
  return{nl:`<p>Cân nặng của ${n} học sinh lớp 12 ở một trường được ghi trong bảng.</p>`+bang(['Cân nặng (kg)',...F.map((_,j)=>N_(j))],[['Số học sinh',...F]]),
  q:[
    M(r,'Trung vị của mẫu số liệu thuộc nhóm nào?',N_(i),F.map((_,j)=>N_(j)).filter((_,j)=>j!==i),`n/2 = ${n/2}. Cộng dồn đến nhóm trước là ${cf}, đến nhóm này là ${cf+F[i]} nên trung vị thuộc ${N_(i)}.`),
    MS(r,'Trung vị của mẫu số liệu gần nhất với',me,[tb+1.5,B+w*i,B+w*(i+1),B+w*(i+.5)+.9],`Me = ${B+w*i} + (${n/2} − ${cf})/${F[i]}·${w} ≈ ${f(me)} kg.`,{dv:'kg',k:1}),
    MS(r,'Số trung bình của mẫu số liệu gần nhất với',tb,[tb-w/2,tb+w/2,me+1.4],`Dùng giá trị đại diện ${m.map(x=>f(x)).join('; ')}: trung bình ≈ ${f(tb)} kg.`,{dv:'kg',k:1}),
    MS(r,`Số học sinh nặng từ ${B+w*3} kg trở lên chiếm bao nhiêu phần trăm?`,tren/n*100,[F[4]/n*100,F[3]/n*100,100-tren/n*100],`(${F[3]} + ${F[4]})/${n} = ${f(tren/n*100)}%.`,{dv:'%',k:1})]}});

CHUM('solieu','doanhthu','Doanh thu và chi phí theo quý','',r=>{
  const [dt,cp]=r.pick([[[40,50,70,60],[30,35,45,45]],[[50,60,80,90],[40,45,50,70]],[[60,50,80,100],[45,40,55,80]]]),lai=dt.map((x,i)=>x-cp[i]),j=lai.indexOf(Math.max(...lai)),Q=['Quý I','Quý II','Quý III','Quý IV'],ts=dt.map((x,i)=>lai[i]/x*100),jt=ts.indexOf(Math.max(...ts)),tg=(dt[2]/dt[1]-1)*100;
  return{nl:`<p>Biểu đồ thể hiện doanh thu và chi phí của một công ty trong năm. Lợi nhuận bằng doanh thu trừ chi phí.</p>`+cot(Q,[{ten:'Doanh thu',v:dt},{ten:'Chi phí',v:cp}],[0,Math.max(...dt)>90?120:100,Math.max(...dt)>90?30:25],'Tỉ đồng',`Doanh thu bốn quý: ${dt.join(', ')}; chi phí: ${cp.join(', ')} tỉ đồng`)+'<p class="nguon">Số liệu giả định để ra đề.</p>',
  q:[
    M(r,'Lợi nhuận cao nhất ở quý nào?',Q[j],Q.filter((_,i)=>i!==j),`Lợi nhuận bốn quý: ${lai.join('; ')} tỉ đồng.`),
    MS(r,'So với quý II, doanh thu quý III tăng khoảng',tg,[dt[2]-dt[1],(1-dt[1]/dt[2])*100,tg/2],`(${dt[2]} − ${dt[1]})/${dt[1]} ≈ ${f(tg,1)}%.`,{dv:'%',k:1}),
    MS(r,'Lợi nhuận cả năm là',lai.reduce((a,b)=>a+b),[dt.reduce((a,b)=>a+b),lai.reduce((a,b)=>a+b)+10,lai.reduce((a,b)=>a+b)-15],`${lai.join(' + ')} = ${lai.reduce((a,b)=>a+b)} tỉ đồng.`,{dv:'tỉ đồng',k:0})]}});

CHUM('solieu','khaosat','Khảo sát hai lựa chọn','toan-10/2',r=>{
  const n=r.pick([120,150,200]),a=n*r.pick([.6,.7]),b=n*.5,c=n*r.pick([.3,.35]),A=Math.round(a),B=Math.round(b),C=Math.round(c),hop=A+B-C,kh=n-hop,c1=A+B-2*C;
  return{nl:`<p>Khảo sát ${n} học sinh về hai môn thể thao: ${A} bạn chơi bóng đá, ${B} bạn chơi cầu lông, ${C} bạn chơi cả hai môn.</p>`,
  q:[
    MS(r,'Có bao nhiêu bạn không chơi môn nào trong hai môn?',kh,[n-A,n-B,kh+10,C-10],`Số bạn chơi ít nhất một môn: ${A} + ${B} − ${C} = ${hop}. Không chơi môn nào: ${n} − ${hop} = ${kh}.`,{dv:'bạn',k:0}),
    MS(r,'Có bao nhiêu bạn chỉ chơi đúng một môn?',c1,[hop,A-C,B-C,c1+C+5],`(${A} − ${C}) + (${B} − ${C}) = ${c1}.`,{dv:'bạn',k:0}),
    MS(r,'Chọn ngẫu nhiên một bạn chơi cầu lông. Xác suất bạn đó cũng chơi bóng đá là',C/B,[C/n,C/A,A/n],`${C}/${B} = ${f(C/B)}.`,{k:2})]}});

CHUM('solieu','bangcheo','Bảng số liệu hai chiều','toan-12/18',r=>{
  const [a,b,c,d]=r.pick([[120,80,60,140],[90,60,110,140],[150,50,90,110]]),n=a+b+c+d;
  return{nl:`<p>Một trung tâm hỏi ${n} học viên về hình thức học và việc có hoàn thành khoá học hay không.</p>`+bang(['','Hoàn thành','Không hoàn thành'],[['Học trực tiếp',a,b],['Học trực tuyến',c,d]])+'<p class="nguon">Số liệu giả định để ra đề.</p>',
  q:[
    MS(r,'Tỉ lệ hoàn thành khoá học của nhóm học trực tiếp là',a/(a+b)*100,[a/n*100,a/(a+c)*100,c/(c+d)*100],`${a}/${a+b} = ${f(a/(a+b)*100)}%.`,{dv:'%',k:1}),
    MS(r,'Trong số học viên đã hoàn thành, tỉ lệ người học trực tuyến là',c/(a+c)*100,[c/(c+d)*100,c/n*100,a/(a+c)*100],`${c}/(${a} + ${c}) ≈ ${f(c/(a+c)*100,1)}%.`,{dv:'%',k:1}),
    M(r,'Nhận định nào phù hợp với bảng số liệu?','Người học trực tiếp có tỉ lệ hoàn thành cao hơn người học trực tuyến.',['Người học trực tuyến có tỉ lệ hoàn thành cao hơn người học trực tiếp.','Hai hình thức có tỉ lệ hoàn thành bằng nhau.','Không thể so sánh vì số người ở hai nhóm khác nhau.'],`${f(a/(a+b)*100,1)}% so với ${f(c/(c+d)*100,1)}%. Số người khác nhau vẫn so sánh được bằng tỉ lệ.`)]}});
