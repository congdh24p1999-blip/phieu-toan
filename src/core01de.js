/* ================================================================
   LỚP 1 – đề kiểm tra định kì: cuối học kì I (1ck1) và cuối năm học (1ck2), 12/2026.
   Căn cứ: Thông tư 27/2020/TT-BGDĐT, Điều 7 (lớp 1 chỉ có bài kiểm tra định kì môn Toán vào cuối học kì I và cuối năm học,
   không có giữa kì; đề gồm câu hỏi theo 3 mức; chấm thang điểm 10) và yêu cầu cần đạt lớp 1 của Chương trình môn Toán 2018.
   Cấu trúc (tham khảo, không phải khung bắt buộc): 6 câu trắc nghiệm × 0,5 đ + 6 câu tự luận 7 đ = 10 đ;
   Số và phép tính 8 đ, Hình học và đo lường 2 đ; mức Chuẩn: Mức 1 – 2 – 3 là 5 – 3 – 2 điểm.
   Câu trắc nghiệm lấy từ các dạng phiếu bài tập lớp 1 (core01.js) theo danh sách chọn sẵn cho từng vị trí (TH_DE).
   Câu tự luận là các dạng riêng dưới đây (id de1-*: cuối kì I, de2-*: cuối năm), mxo: không vào phiếu bài tập.
   Mức độ: NB = Mức 1, TH = Mức 2, VD = Mức 3. Ghép sau core02.js, trước core3.js.
   ================================================================ */
const DE1=(id,ch,les,lv,gen)=>reg('tl',id,ch,lv,gen,{g:1,hk:id.startsWith('de1')?1:2,les,role:'de',mxo:true});
/* lead: câu lệnh chung; parts: [[điểm, nội dung]]; sols: lời giải từng ý, mỗi ý là [[dòng, điểm]] */
const deTL=(title,lead,parts,sols,chk)=>({kind:'tl',title,parts:parts.map(([p,h],i)=>({pts:p,html:i===0?`${lead}<br>${h}`:h})),sol:sols.map(stepsHTML),chk:chk||(()=>true)});
const deO='<span class="obox">□</span>',deCham=n=>'…'.repeat(n);
const deLuoi=(k,L)=>`<div class="opts c${k} thluoi">${L.map(x=>`<div>${x}</div>`).join('')}</div>`;
/* năm ô vuông để viết phép tính, như SGK Toán 1 */
const dePT=`Phép tính: <span class="obox">□ □ □ □ □</span>`;
const dePTd=`Phép tính: ${deCham(16)}`;
const deSet=(r,k,f)=>{const o=[],s=new Set();for(let i=0;i<900&&o.length<k;i++){const x=f();if(!x)continue;const e=JSON.stringify(x);if(!s.has(e)){s.add(e);o.push(x)}}if(o.length<k)throw new Error('deSet');return o};
const deSg=(a,b)=>a>b?'&gt;':a<b?'&lt;':'=';
/* phép tính trong phạm vi 10 (hk 1) và không nhớ trong phạm vi 100 (hk 2) */
const deP10=(r,op)=>{if(op==='+'){const c=r.int(3,10),a=r.int(1,c-1);return[a,op,c-a]}const a=r.int(3,10);return[a,op,r.int(1,a-1)]};
const deP100=(r,op,one)=>{for(;;){const a=r.int(21,89),b=one?r.int(2,8):r.int(11,68);if(b%10===0&&r.chance(.6))continue;const c=thV(a,op,b);if(c>=10&&c<=99&&!thNho(a,op,b))return[a,op,b]}};

/* ---------- Tính, đặt tính rồi tính (Mức 1, 2 điểm) ---------- */
DE1('de1-tinh',3,[10,11],'NB',r=>{const X=[...deSet(r,2,()=>deP10(r,'+')),...deSet(r,2,()=>deP10(r,'−'))],Y=[X[0],X[2],X[1],X[3]];
  return deTL('Tính','Tính:',[[2,deLuoi(2,Y.map(x=>`${thE(...x)} = ${deCham(4)}`))]],[Y.map(x=>[`${thE(...x)} = ${thV(...x)}`,.5])],()=>Y.every(x=>thV(...x)>=0&&thV(...x)<=10))});
DE1('de2-dat',8,[29,30,31,32],'NB',r=>{const Y=[deP100(r,'+',true),deP100(r,'+',false),deP100(r,'−',true),deP100(r,'−',false)];
  return deTL('Đặt tính rồi tính','Đặt tính rồi tính:',[[2,deLuoi(4,Y.map(x=>`${thE(...x)}<br>${[0,0,0].map(()=>deCham(6)).join('<br>')}`))]],[Y.map(x=>[`${thE(...x)} = ${thV(...x)} (đặt tính đúng 0,25 đ; tính đúng 0,25 đ)`,.5])],()=>Y.every(x=>!thNho(...x)&&thV(...x)<100))});

/* ---------- Đọc, viết, sắp xếp số ---------- */
const de4=(r,lo,hi)=>r.shuffle(deSet(r,4,()=>r.int(lo,hi)));
function deXep(id,ch,les,lo,hi){
  DE1(id+'-xep',ch,les,'NB',r=>{const A=de4(r,lo,hi),S=[...A].sort((a,b)=>a-b),up=r.chance(.5),T_=up?S:[...S].reverse();
    return deTL('Sắp xếp số',`Cho các số: ${A.join('; ')}.`,[[.5,`Viết các số trên theo thứ tự từ ${up?'bé đến lớn':'lớn đến bé'}: ${deCham(14)}`],[.5,`Số lớn nhất là ${deCham(3)}; số bé nhất là ${deCham(3)}`]],
      [[[`${T_.join('; ')}.`,.5]],[[`Số lớn nhất là ${S[3]}.`,.25],[`Số bé nhất là ${S[0]}.`,.25]]],()=>Math.max(...A)===S[3]&&Math.min(...A)===S[0])})}
deXep('de1',1,[4],0,10);deXep('de2',6,[22],11,99);
DE1('de1-viet',1,[1,2],'NB',r=>{const [k1,k2]=r.shuffle(TH_VK),a=r.int(3,5),b=r.int(6,9),s=r.int(1,5),h=r.shuffle([1,2,3,4]).slice(0,2),D=[0,1,2,3,4,5].map(i=>s+i);
  return deTL('Đếm và viết số','Viết số thích hợp:',[[.5,`Có ${deCham(3)} ${TH_VAT[k1]}: ${thRow(k1,a)}<br>Có ${deCham(3)} ${TH_VAT[k2]}: ${thRow(k2,b)}`],[.5,`Điền vào ô trống: ${D.map((v,i)=>h.includes(i)?deO:v).join(', ')}`]],
    [[[`Có ${a} ${TH_VAT[k1]}.`,.25],[`Có ${b} ${TH_VAT[k2]}.`,.25]],[[`${D.join(', ')} (mỗi số đúng 0,25 đ).`,.5]]],()=>D[5]<=10)});
DE1('de2-viet',6,[21],'NB',r=>{const N=deSet(r,2,()=>{const n=r.int(21,99);return n%10?n:null}),M=deSet(r,2,()=>{const n=r.int(2,9)*10+r.pick([1,4,5,r.int(2,9)]);return N.includes(n)?null:n});
  return deTL('Đọc, viết số','Đọc số, viết số:',[[.5,`Viết số: ${thDoc(N[0])}: ${deCham(4)}; ${thDoc(N[1])}: ${deCham(4)}`],[.5,`Đọc số: ${M[0]}: ${deCham(9)}; ${M[1]}: ${deCham(9)}`]],
    [[[`${thCap(thDoc(N[0]))}: ${N[0]}.`,.25],[`${thCap(thDoc(N[1]))}: ${N[1]}.`,.25]],[[`${M[0]}: ${thDoc(M[0])}.`,.25],[`${M[1]}: ${thDoc(M[1])}.`,.25]]])});
DE1('de1-day',1,[2,4],'TH',r=>{const s=r.int(6,10),h=r.shuffle([1,2,3,4]).slice(0,2),D=[0,1,2,3,4,5].map(i=>s-i),a=r.int(1,6),b=a+r.int(3,4),G=[];for(let i=a+1;i<b;i++)G.push(i);
  return deTL('Dãy số','Viết số thích hợp:',[[.5,`Đếm ngược rồi điền số vào ô trống: ${D.map((v,i)=>h.includes(i)?deO:v).join(', ')}`],[.5,`Các số lớn hơn ${a} và bé hơn ${b} là: ${deCham(8)}`]],
    [[[`${D.join(', ')} (mỗi số đúng 0,25 đ).`,.5]],[[`${G.join('; ')} (thiếu hoặc thừa một số trừ 0,25 đ).`,.5]]],()=>D[5]>=1&&G.every(x=>x>a&&x<b))});
DE1('de2-day',6,[22,23],'TH',r=>{const u=r.int(1,8),t=r.int(1,3),h=r.shuffle([1,2,3,4]).slice(0,2),D=[0,1,2,3,4,5].map(i=>10*(t+i)+u),a=r.int(3,8)*10+r.int(7,9),b=a+r.int(3,4),G=[];for(let i=a+1;i<b;i++)G.push(i);
  return deTL('Dãy số','Viết số thích hợp:',[[.5,`Đếm thêm 10 rồi điền số vào ô trống: ${D.map((v,i)=>h.includes(i)?deO:v).join(', ')}`],[.5,`Các số lớn hơn ${a} và bé hơn ${b} là: ${deCham(10)}`]],
    [[[`${D.join(', ')} (mỗi số đúng 0,25 đ).`,.5]],[[`${G.join('; ')} (thiếu hoặc thừa một số trừ 0,25 đ).`,.5]]],()=>D[5]<100&&G.every(x=>x>a&&x<b))});

/* ---------- Điền dấu, điền số (Mức 2, 1 điểm) ---------- */
function deDau(id,ch,les,gen,lim){
  DE1(id+'-dau',ch,les,'TH',r=>{for(let t=0;t<200;t++){const ops=r.shuffle(['+','−','+','−']);
      const X=ops.map((op,i)=>{const x=gen(r,op,i),c=thV(...x),k=c+r.pick([0,0,1,-1,2,-2]);return{L:thE(...x),k,c,flip:i===3}});
      if(X.some(x=>x.k<0||x.k>lim)||new Set(X.map(x=>x.L)).size<4)continue;
      const S=X.map(x=>x.flip?deSg(x.k,x.c):deSg(x.c,x.k));if(new Set(S).size<3)continue;
      return deTL('Điền dấu','Điền dấu &gt;, &lt;, = thích hợp vào chỗ chấm:',[[1,deLuoi(2,X.map(x=>x.flip?`${x.k} ${deCham(2)} ${x.L}`:`${x.L} ${deCham(2)} ${x.k}`))]],
        [X.map((x,i)=>[`${x.flip?`${x.k} ${S[i]} ${x.L}`:`${x.L} ${S[i]} ${x.k}`} (vì ${x.L} = ${x.c})`,.25])],()=>X.length===4)}
    throw new Error('deDau')});
  DE1(id+'-so',ch,les,'TH',r=>{const F=[['+',2],['−',2],['+',0],['−',0]],X=deSet(r,2,()=>gen(r,'+',0)).concat(deSet(r,2,()=>gen(r,'−',1))),Z=[X[0],X[2],X[1],X[3]].map((x,i)=>({x,h:F[i][1],c:thV(...x)}));
    const w=(z,s)=>z.h===2?`${z.x[0]} ${z.x[1]} ${s} = ${z.c}`:`${s} ${z.x[1]} ${z.x[2]} = ${z.c}`;
    return deTL('Điền số','Viết số thích hợp vào ô trống:',[[1,deLuoi(2,Z.map(z=>w(z,deO)))]],[Z.map(z=>[w(z,`<b>${z.x[z.h]}</b>`),.25])],()=>Z.every(z=>thV(...z.x)===z.c))})}
deDau('de1',3,[4,10,11],(r,op)=>deP10(r,op),10);
deDau('de2',8,[22,29,30,31,32],(r,op,i)=>deP100(r,op,i%2===0),99);

/* ---------- Hình học (1 điểm) ---------- */
const DE_F='fill="#f6f6f6" stroke="#222" stroke-width="1.6"';
const deV=(x,y,a)=>`<rect x="${x}" y="${y}" width="${a}" height="${a}" ${DE_F}/>`,deN=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" ${DE_F}/>`,
  deT=(x,y,q)=>`<circle cx="${x}" cy="${y}" r="${q}" ${DE_F}/>`,deG=(x,y,w,h)=>`<path d="M${x} ${y}h${w}l${-w/2} ${-h}z" ${DE_F}/>`;
/* ba tranh ghép từ hình vuông (v), hình tròn (t), hình tam giác (g), hình chữ nhật; trả về số hình mỗi loại (chỉ hỏi v, t, g) */
const DE_TRANH={
  nha:r=>{const w=r.int(2,4),c=r.int(1,3),B=w*36+(w===2?48:24),x0=48+(B-w*36+14)/2;let s=deG(36,62,B+24,46)+deN(48,62,B,84)+deN(48+B/2-13,104,26,42);
    for(let i=0;i<w;i++)s+=deV(x0+i*36,72,22);for(let i=0;i<c;i++)s+=deG(B+84+i*52,122,44,60)+deN(B+101+i*52,122,10,24);s+=deT(20,22,15);const q=r.int(1,3);for(let i=0;i<q;i++)s+=deT(B+100+i*40,26,11);
    return{ten:'ngôi nhà và hàng cây',svg:thSvg(B+Math.max(92+c*52,78+q*40),150,s,'Tranh ghép hình'),n:{v:w,t:1+q,g:1+c}}},
  tau:r=>{const k=r.int(2,4);let s=deN(8,50,74,56)+deV(18,58,24)+deG(48,50,28,28)+deT(26,116,10)+deT(64,116,10),v=1,g=1;
    for(let i=0;i<k;i++){const x=100+i*92,u=r.chance(.5);s+=`<line x1="${x-18}" y1="92" x2="${x}" y2="92" stroke="#222" stroke-width="2"/>`+deN(x,58,74,48)+deT(x+18,116,10)+deT(x+56,116,10);
      if(u){s+=deV(x+26,68,24);v++}else{s+=deG(x+20,96,34,28);g++}}
    return{ten:'đoàn tàu',svg:thSvg(100+k*92,130,s,'Tranh ghép hình'),n:{v,t:2+2*k,g}}},
  robot:r=>{const k=r.int(1,3),c=r.int(1,3);let s='';
    for(let j=0;j<c;j++){const x=8+j*112;s+=deG(x+34,30,30,24)+deV(x+27,30,44)+deT(x+40,46,5)+deT(x+58,46,5)+deN(x+16,78,66,42)+deN(x-2,82,14,36)+deN(x+86,82,14,36)+deN(x+26,120,16,36)+deN(x+56,120,16,36);
      for(let i=0;i<k;i++)s+=k===1?deG(x+36,116,26,24):deV(x+27+i*(k===2?26:15),98,k===2?18:13)}
    return{ten:c>1?'các bạn rô-bốt':'bạn rô-bốt',svg:thSvg(12+c*112,160,s,'Tranh ghép hình'),n:{v:k===1?c:c*(1+k),t:2*c,g:k===1?2*c:c}}}};
function deTranh(id,les){Object.keys(DE_TRANH).forEach(k=>DE1(`${id}-${k}`,2,les,'TH',r=>{let P;do{P=DE_TRANH[k](r)}while(Object.values(P.n).some(x=>x>10));const [a,b]=r.shuffle(['v','t','g']);
  return deTL('Đếm hình',`Quan sát tranh ${P.ten}:<div class="figure">${P.svg}</div>Viết số thích hợp vào chỗ chấm:`,[[.5,`Có ${deCham(3)} ${TH_HTEN[a]}.`],[.5,`Có ${deCham(3)} ${TH_HTEN[b]}.`]],[[[`Có ${P.n[a]} ${TH_HTEN[a]}.`,.5]],[[`Có ${P.n[b]} ${TH_HTEN[b]}.`,.5]]],
    ()=>{const T_=P.svg,c={t:(T_.match(/<circle/g)||[]).length,g:(T_.match(/<path/g)||[]).length,v:[...T_.matchAll(/width="([\d.]+)" height="([\d.]+)" fill/g)].filter(m=>m[1]===m[2]).length};return c[a]===P.n[a]&&c[b]===P.n[b]})}))}
deTranh('de1',[7]);deTranh('de2',[7,40]);
/* hình ghép: đếm cả hình to và hình nhỏ (Mức 3) */
const DE_GHEP=[
  {k:'g',n:3,why:'2 hình tam giác nhỏ và 1 hình tam giác to',s:r=>{const x=r.pick([44,60,76]);return thSvg(128,92,`<path d="M4 86h120L64 6z" ${DE_F}/><line x1="64" y1="6" x2="${x}" y2="86" stroke="#222" stroke-width="1.6"/>`,'Hình ghép')}},
  {k:'g',n:3,why:'2 hình tam giác nhỏ và 1 hình tam giác to',s:()=>thSvg(128,92,`<path d="M6 6v80h116z" ${DE_F}/><line x1="6" y1="86" x2="52" y2="37.7" stroke="#222" stroke-width="1.6"/>`,'Hình ghép')},
  {k:'g',n:5,why:'4 hình tam giác nhỏ và 1 hình tam giác to',s:()=>thSvg(128,96,`<path d="M4 92h120L64 4z" ${DE_F}/><path d="M34 48h60l-30 44z" fill="none" stroke="#222" stroke-width="1.6"/>`,'Hình ghép')},
  {k:'v',n:5,why:'4 hình vuông nhỏ và 1 hình vuông to',s:()=>thSvg(92,92,`<rect x="4" y="4" width="84" height="84" ${DE_F}/><path d="M46 4v84M4 46h84" stroke="#222" stroke-width="1.6"/>`,'Hình ghép')},
  {k:'v',n:6,why:'5 hình vuông nhỏ và 1 hình vuông to',s:r=>thSvg(134,92,`<rect x="4" y="4" width="84" height="84" ${DE_F}/><path d="M46 4v84M4 46h84" stroke="#222" stroke-width="1.6"/><rect x="88" y="${r.pick([4,46])}" width="42" height="42" ${DE_F}/>`,'Hình ghép')}];
function deGhep(id,les){DE1(id+'-ghep',2,les,'VD',r=>{const A=r.pick(DE_GHEP.filter(x=>x.k==='g')),B=r.pick(DE_GHEP.filter(x=>x.k==='v'));
  return deTL('Đếm hình ghép','Đếm cả hình nhỏ và hình to ghép lại, rồi viết số thích hợp vào chỗ chấm:',[[.5,`Hình bên dưới có ${deCham(3)} hình tam giác.<div class="figure">${A.s(r)}</div>`],[.5,`Hình bên dưới có ${deCham(3)} hình vuông.<div class="figure">${B.s(r)}</div>`]],
    [[[`Có ${A.n} hình tam giác: ${A.why}.`,.5]],[[`Có ${B.n} hình vuông: ${B.why}.`,.5]]])})}
deGhep('de1',[7,8]);deGhep('de2',[7,8]);

/* ---------- Đo lường, thời gian (cuối năm, 1 điểm) ---------- */
DE1('de2-do',7,[26,27],'TH',r=>{const [X,Y]=r.pick([['Bút chì','Cục tẩy'],['Cái thìa','Cái ghim'],['Cái bút','Cái chìa khoá']]),a=r.int(6,10),b=r.int(2,a-3);
  return deTL('Đo độ dài','Quan sát hình rồi viết số thích hợp vào chỗ chấm:',[[.5,`${X} (đoạn thẳng trên thước thứ nhất) dài ${deCham(3)} cm; ${thLow(Y)} (đoạn thẳng trên thước thứ hai) dài ${deCham(3)} cm.<div class="figure">${thRuler(0,a)} ${thRuler(0,b)}</div>`],[.5,`${X} dài hơn ${thLow(Y)} ${deCham(3)} cm.`]],
    [[[`${X} dài ${a} cm.`,.25],[`${Y} dài ${b} cm.`,.25]],[[`${a} − ${b} = ${a-b}. ${X} dài hơn ${thLow(Y)} ${a-b} cm.`,.5]]],()=>a-b>=3)});
DE1('de2-gio',9,[34,35],'TH',r=>{const h=r.int(1,9),d=r.int(1,3),i=r.int(1,5);
  return deTL('Xem giờ, xem lịch','Viết tiếp vào chỗ chấm:',[[.5,`Đồng hồ chỉ ${deCham(3)} giờ. ${d} giờ nữa là ${deCham(3)} giờ.<div class="figure">${thClock(h,0)}</div>`],[.5,`Hôm nay là ${thLow(thThu(i))}. Ngày mai là ${deCham(7)}; hôm qua là ${deCham(7)}`]],
    [[[`Đồng hồ chỉ ${h} giờ.`,.25],[`${d} giờ nữa là ${h+d} giờ.`,.25]],[[`Ngày mai là ${thLow(thThu(i+1))}.`,.25],[`Hôm qua là ${thLow(thThu(i-1))}.`,.25]]],()=>h+d<=12)});
DE1('de2-lich',9,[34,35,36],'VD',r=>{const i=r.int(1,6),n=r.int(3,20),h=r.int(7,9),d=r.int(2,3);
  return deTL('Xem lịch, xem giờ','Viết tiếp vào chỗ chấm:',[[.5,`${thThu(i)} tuần này là ngày ${n}. ${thThu(i)} tuần sau là ngày ${deCham(3)}`],[.5,`Lan đến nhà bà lúc đồng hồ chỉ như hình dưới đây. Lan ở nhà bà ${d} giờ rồi về. Lan ra về lúc ${deCham(3)} giờ.<div class="figure">${thClock(h,0)}</div>`]],
    [[[`Một tuần có 7 ngày: ${n} + 7 = ${n+7}. ${thThu(i)} tuần sau là ngày ${n+7}.`,.5]],[[`Lan đến lúc ${h} giờ, sau ${d} giờ là ${h+d} giờ.`,.5]]],()=>n+7<=28&&h+d<=12)});

/* ---------- Viết phép tính theo tranh, theo bài toán (Mức 3, 1 điểm) ---------- */
const deBT=(lead,x,q,pt)=>{const c=thV(...x);return deTL('Bài toán',lead,[[.5,pt],[.5,q.replace('#',deCham(3))]],[[[`${thE(...x)} = ${c}${x[1]==='+'&&x[0]!==x[2]?` (viết ${thE(x[2],'+',x[0])} = ${c} vẫn cho đủ điểm)`:''}`,.5]],[[q.replace('#',`<b>${c}</b>`),.5]]],()=>c>=0)};
DE1('de1-them',3,[10],'VD',r=>{const c=r.int(5,10),b=r.int(2,Math.min(4,c-2)),a=c-b,k=r.pick(TH_VK);
  return deBT(`Viết phép tính thích hợp với tranh rồi trả lời câu hỏi. Có một số ${TH_VAT[k]}, thêm một số ${TH_VAT[k]} nữa. Có tất cả bao nhiêu ${TH_VAT[k]}?${thRows([['Có',k,a],['Thêm',k,b]])}`,[a,'+',b],`Trả lời: Có tất cả # ${TH_VAT[k]}.`,dePT)});
DE1('de1-bot',3,[11],'VD',r=>{const a=r.int(5,9),b=r.int(2,a-2),k=r.pick(['tao','cam','bong','hoa']);
  return deBT(`Viết phép tính thích hợp với tranh rồi trả lời câu hỏi. Mai đã cho bạn những ${TH_VAT[k]} bị gạch chéo. Mai còn lại bao nhiêu ${TH_VAT[k]}?<div>${th1RowX(k,a,b)}</div>`,[a,'−',b],`Trả lời: Mai còn lại # ${TH_VAT[k]}.`,dePT)});
const deLV=(id,ch,les,f,pt)=>DE1(id,ch,les,'VD',r=>{const x=f(r),w=thWP(r,...x,1);return deBT(`${w.s} Viết phép tính thích hợp rồi trả lời.`,x,`Trả lời: ${w.q} # ${w.u}.`,pt)});
deLV('de1-lvc',3,[10],r=>{const c=r.int(5,10),a=r.int(2,c-2);return[a,'+',c-a]},dePT);
deLV('de1-lvt',3,[11],r=>{const a=r.int(5,10);return[a,'−',r.int(2,a-2)]},dePT);
deLV('de2-lvc',8,[29,30],r=>deP100(r,'+',r.chance(.3)),dePTd);
deLV('de2-lvt',8,[31,32],r=>deP100(r,'−',r.chance(.3)),dePTd);
DE1('de2-lvcm',8,[26,32],'VD',r=>{const x=deP100(r,'−',false),[t,v]=r.pick([['Sợi dây','cắt đi'],['Băng giấy','cắt đi'],['Thanh gỗ','cưa đi']]);
  return deBT(`${t} dài ${x[0]} cm, người ta ${v} ${x[2]} cm. Hỏi ${thLow(t)} còn lại dài bao nhiêu xăng-ti-mét? Viết phép tính thích hợp rồi trả lời.`,x,`Trả lời: ${t} còn lại dài # cm.`,dePTd)});

/* ---------- Câu cuối (1 điểm): Mức 2 ở đề Cơ bản, Mức 3 ở đề Chuẩn, Nâng cao ---------- */
function deChuoi(id,ch,les,gen,ok){DE1(id+'-chuoi',ch,les,'TH',r=>{const X=deSet(r,2,()=>{const [a,o,b]=gen(r,r.pick(['+','−'])),c=thV(a,o,b),p=r.pick(['+','−']),d=r.int(1,8),e=thV(c,p,d);return e>=0&&ok(c,p,d,e)?[a,o,b,p,d,c,e]:null});
  return deTL('Tính','Tính:',[[1,deLuoi(2,X.map(([a,o,b,p,d])=>`${thE(a,o,b)} ${p} ${d} = ${deCham(4)}`))]],[X.map(([a,o,b,p,d,c,e])=>[`${thE(a,o,b)} ${p} ${d} = ${e} (${thE(a,o,b)} = ${c}; ${c} ${p} ${d} = ${e})`,.5])],()=>X.every(([a,o,b,p,d,,e])=>thV(thV(a,o,b),p,d)===e))})}
deChuoi('de1',3,[12],deP10,(c,p,d,e)=>e<=10);
deChuoi('de2',8,[33],(r,op)=>deP100(r,op,false),(c,p,d,e)=>e<=99&&!thNho(c,p,d));
function deLap(id,ch,les,gen){DE1(id+'-lap',ch,les,'VD',r=>{let x;do{x=gen(r)}while(x[0]===x[2]);const [a,,b]=x,c=a+b,S=r.shuffle([a,b,c]);
  return deTL('Lập phép tính',`Dùng cả ba số ${S.join(', ')} và các dấu +, −, = để viết các phép tính đúng.`,[[1,`Viết 4 phép tính:<br>${deLuoi(2,[0,0,0,0].map(()=>deCham(12)))}`]],[[[`${a} + ${b} = ${c}`,.25],[`${b} + ${a} = ${c}`,.25],[`${c} − ${a} = ${b}`,.25],[`${c} − ${b} = ${a}`,.25]]],()=>a+b===c&&a!==b)})}
deLap('de1',3,[12],r=>{const c=r.int(5,10),a=r.int(1,c-1);return[a,'+',c-a]});
deLap('de2',8,[33],r=>deP100(r,'+',false));
function deCan(id,ch,les,gen,hi){DE1(id+'-can',ch,les,'VD',r=>{for(let i=0;i<500;i++){
    const p=gen(r,'−'),c=thV(...p),q=gen(r,'+'),e=thV(...q),x=r.int(1,Math.min(c-1,9)),y=r.int(1,8);
    if(c<2||e+y>hi||thNho(c,'−',x)||thNho(e,'+',y)||c-x<1)continue;
    return deTL('Điền số','Viết số thích hợp vào ô trống:',[[.5,`${x} + ${deO} = ${thE(...p)}`],[.5,`${deO} − ${y} = ${thE(...q)}`]],
      [[[`${thE(...p)} = ${c}; ${x} + <b>${c-x}</b> = ${c}. Số cần điền là ${c-x}.`,.5]],[[`${thE(...q)} = ${e}; <b>${e+y}</b> − ${y} = ${e}. Số cần điền là ${e+y}.`,.5]]],()=>x+(c-x)===thV(...p)&&(e+y)-y===thV(...q))}
  throw new Error('deCan')})}
deCan('de1',3,[12],deP10,10);
deCan('de2',8,[33],(r,op)=>deP100(r,op,true),99);
DE1('de1-tim',3,[4,12],'VD',r=>{for(;;){const n=r.int(3,8),p=deP10(r,'+'),q=deP10(r,'−');if(thV(...p)!==n-1||thV(...q)!==n+1)continue;const u=r.int(1,2);
  return deTL('Tìm số',`Tìm một số, biết số đó lớn hơn kết quả của ${thE(...p).replace(/ /g,'\u00a0')} và bé hơn kết quả của ${thE(...q).replace(/ /g,'\u00a0')}.`,[[.5,`Số cần tìm là ${deCham(4)}`],[.5,`Lấy số vừa tìm được cộng với ${u} thì được ${deCham(4)}`]],
    [[[`${thE(...p)} = ${n-1}; ${thE(...q)} = ${n+1}. Số lớn hơn ${n-1} và bé hơn ${n+1} là ${n}.`,.5]],[[`${n} + ${u} = ${n+u}.`,.5]]],()=>n+u<=10&&thV(...p)<n&&n<thV(...q))}});
DE1('de2-cs',6,[21,22],'VD',r=>{const D=r.shuffle([1,2,3,4,5,6,7,8,9]).slice(0,3),L=[];D.forEach(a=>D.forEach(b=>{if(a!==b)L.push(10*a+b)}));L.sort((a,b)=>a-b);
  return deTL('Lập số',`Cho ba chữ số ${D.join(', ')}.`,[[.5,`Viết các số có hai chữ số khác nhau từ ba chữ số trên: ${deCham(16)}`],[.5,`Trong các số vừa viết, số lớn nhất là ${deCham(3)}; số bé nhất là ${deCham(3)}`]],
    [[[`${L.join('; ')} (viết được từ 3 đến 5 số cho 0,25 đ).`,.5]],[[`Số lớn nhất là ${L[5]}.`,.25],[`Số bé nhất là ${L[0]}.`,.25]]],()=>new Set(L).size===6)});
DE1('de2-tim',6,[21],'VD',r=>{const t=r.int(4,8),d=r.int(1,3),n=10*t+t-d,u=r.int(2,9),v=r.int(1,9);
  return deTL('Tìm số','Viết số thích hợp vào chỗ chấm:',[[.5,`Số có hai chữ số, chữ số hàng chục là ${t}, chữ số hàng đơn vị bé hơn chữ số hàng chục ${d} đơn vị. Số đó là ${deCham(4)}`],[.5,`Số tròn chục lớn hơn ${10*u-v} và bé hơn ${10*u+v} là ${deCham(4)}`]],
    [[[`Chữ số hàng đơn vị là ${t} − ${d} = ${t-d}. Số đó là ${n}.`,.5]],[[`Số tròn chục cần tìm là ${10*u}.`,.5]]],()=>n<100&&10*u<=90)});

/* ---------- Vị trí câu của từng đề ----------
   ids: dạng câu cho mức Chuẩn (cb, nc: khi đề Cơ bản, Nâng cao dùng danh sách khác); yc: yêu cầu cần đạt (Chương trình môn Toán 2018, lớp 1). */
const TH_I=s=>s.trim().split(/\s+/);
const TH_YC={
  so10:'Đếm, đọc, viết được các số trong phạm vi 10.',ss:'So sánh, xếp được thứ tự các số trong phạm vi 10 (nhóm không quá 4 số).',
  tach:'Nhận biết được cách tách, gộp số; ý nghĩa của phép cộng, phép trừ.',ct10:'Thực hiện được phép cộng, phép trừ trong phạm vi 10.',
  hinh:'Nhận dạng được hình vuông, hình tròn, hình tam giác, hình chữ nhật, khối lập phương, khối hộp chữ nhật.',
  kgi:'Nhận dạng, đếm được hình khối, hình ghép; nhận biết được vị trí trước – sau, phải – trái, ở giữa.',
  bt:'Viết được phép tính cộng, trừ phù hợp với tranh hoặc bài toán có lời văn và tính đúng kết quả.',
  hai:'Tính được dãy có hai dấu phép tính cộng, trừ (từ trái sang phải); vận dụng quan hệ giữa phép cộng và phép trừ.',
  so100:'Đếm, đọc, viết được các số trong phạm vi 100; nhận biết được chục và đơn vị.',ss100:'So sánh, xếp được thứ tự các số trong phạm vi 100 (nhóm không quá 4 số).',
  ct100:'Thực hiện được phép cộng, phép trừ (không nhớ) các số trong phạm vi 100.',
  tg:'Đọc được giờ đúng trên đồng hồ; nhận biết được các ngày trong tuần.',
  do:'Đo, ước lượng, so sánh được độ dài với đơn vị cm; giải quyết được tình huống đơn giản về giờ, lịch.'};
const TH_DE={
  '1ck1':[
    {k:'nlc',yc:'so10',ids:TH_I('th1-1-dem th1-2-dem th1-1-day th1-2-day th1-2-doc th1-1-nhom th1-2-nhom th1-3-nhat th1-3-bang th1-1-xcham th1-2-xcham')},
    {k:'nlc',yc:'ss',ids:TH_I('th1-4-max th1-4-min th1-4-dung th1-4-hinh')},
    {k:'nlc',yc:'tach',ids:TH_I('th1-5-cach th1-5-hinh th1-5-tay th1-5-sai th1-10-o1 th1-11-o1 th1-10-bang th1-11-bang th1-10-hinh th1-11-hinh th1-3-them th1-5-xche th1-10-cung th1-11-cung th1-12-cung th1-10-dempt th1-11-dempt'),cb:TH_I('th1-5-xthe th1-5-gom th1-2-viet th1-3-chon th1-3-ss2')},
    {k:'nlc',yc:'ct10',ids:TH_I('th1-10-kq th1-11-kq th1-12-kq')},
    {k:'nlc',yc:'hinh',ids:TH_I('th1-7-ten th1-7-vat th1-7-chon th1-7-vat2 th1-14-vat th1-14-hinh th1-14-ten th1-14-chon')},
    {k:'nlc',yc:'kgi',ids:TH_I('th1-14-dem th1-15-phai th1-15-xep th1-15-truoc th1-8-luoi th1-14-xcot th1-15-xthu'),cb:TH_I('th1-15-xgiua th1-15-xgach th1-15-giua th1-15-tren')},
    {k:'tl',p:2,yc:'ct10',ids:['de1-tinh']},
    {k:'tl',p:1,yc:'ss',ids:['de1-xep','de1-viet'],nc:['de1-day']},
    {k:'tl',p:1,yc:'ct10',ids:['de1-dau','de1-so']},
    {k:'tl',p:1,yc:'hinh',ids:['de1-nha','de1-tau','de1-robot'],nc:['de1-ghep']},
    {k:'tl',p:1,yc:'bt',ids:['de1-them','de1-bot','de1-lvc','de1-lvt']},
    {k:'tl',p:1,yc:'hai',ids:['de1-lap','de1-can','de1-tim'],cb:['de1-chuoi']}],
  '1ck2':[
    {k:'nlc',yc:'so100',ids:TH_I('th1-21-doc th1-21-viet th1-21-gom th1-21-tach')},
    {k:'nlc',yc:'ss100',ids:TH_I('th1-22-max th1-22-min th1-22-dung')},
    {k:'nlc',yc:'ct100',ids:TH_I('th1-29-o1 th1-31-o1 th1-29-bang th1-30-bang th1-31-bang th1-32-bang th1-30-max th1-32-max th1-21-que th1-23-lien th1-23-xmanh th1-23-xcuoi th1-29-cung th1-30-cung th1-31-cung th1-32-cung th1-29-dempt th1-32-dempt'),cb:TH_I('th1-23-day th1-21-gom th1-21-tach')},
    {k:'nlc',yc:'ct100',ids:TH_I('th1-29-kq th1-30-kq th1-31-kq th1-32-kq')},
    {k:'nlc',yc:'tg',ids:TH_I('th1-34-dh th1-34-kim th1-35-mai th1-35-nghi th1-34-xviec th1-35-xbieu')},
    {k:'nlc',yc:'do',ids:TH_I('th1-25-cao th1-27-uoc th1-27-so th1-34-som th1-35-lich th1-35-xep th1-36-gio th1-25-xdem th1-26-xdem th1-34-xhai th1-35-xqua th1-35-xngay'),cb:TH_I('th1-26-xo th1-26-xnhat th1-25-xngan th1-26-thuoc th1-26-doc th1-25-dai th1-25-cot')},
    {k:'tl',p:2,yc:'ct100',ids:['de2-dat']},
    {k:'tl',p:1,yc:'ss100',ids:['de2-xep','de2-viet'],nc:['de2-day']},
    {k:'tl',p:1,yc:'ct100',ids:['de2-dau','de2-so']},
    {k:'tl',p:1,yc:'do',ids:['de2-do','de2-gio','de2-nha','de2-tau','de2-robot'],nc:['de2-ghep','de2-lich']},
    {k:'tl',p:1,yc:'bt',ids:['de2-lvc','de2-lvt','de2-lvcm']},
    {k:'tl',p:1,yc:'hai',ids:['de2-lap','de2-can','de2-cs','de2-tim'],cb:['de2-chuoi']}]};
/* yêu cầu cần đạt theo nội dung thật của câu (vị trí câu có nhiều loại nội dung) */
const TH_YCQ={'de1-viet':'so10','de2-viet':'so100','de1-day':'so10','de2-day':'so100','de2-nha':'hinh','de2-tau':'hinh','de2-robot':'hinh','de2-ghep':'hinh','de2-gio':'tg','de2-cs':'so100','de2-tim':'so100','de1-tim':'ss','th1-21-que':'so100','th1-23-lien':'so100','th1-23-xmanh':'so100','th1-23-xcuoi':'so100','th1-23-day':'so100','th1-21-gom':'so100','th1-21-tach':'so100','th1-2-viet':'so10','th1-3-chon':'so10','th1-3-ss2':'so10','th1-3-them':'so10'};
/* Mạch kiến thức theo chủ đề: 0 Số và phép tính, 1 Hình học và đo lường */
const TH_MACH=['Số và phép tính','Hình học và đo lường','Thống kê và xác suất'],thMach=q=>q.m!==undefined?q.m:[2,4,7,9].includes(q.ch)?1:0;
const thDeIds=(s,diff)=>diff==='co_ban'&&s.cb||diff==='nang_cao'&&s.nc||s.ids;
const thKhung=(term,o)=>{const S=TH_DE[term],n=k=>S.filter(s=>s.k===k),g=+term[0];return{grade:g,th:true,school:'TIỂU HỌC',mon:'Toán '+g,chName:TH_CHU[g],time:g===1?35:40,
  nlc:n('nlc').map(()=>0),ds:[],tln:[],tl:n('tl').map(()=>({role:'de'})),tlQ:n('tl').map(s=>s.p),...o}};
