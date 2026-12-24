/* ================================================================
   Vật lí 11, Chương II. Sóng (Bài 8 – 15)
   ================================================================ */
const u_=I('u'),D_=I('D'),a_=I('a'),i_=I('i'),d_=I('d');
/* phương trình sóng u = Acos(kπt − nπx) hoặc có mẫu */
const ptSong=(A,k,n)=>`${u_} = ${A}cos(${kpi(k)}${t_} ${MINUS} ${kpi(n)}${X_}) (cm)`;
/* đồ thị li độ – khoảng cách tại một thời điểm, s = ±1: dạng sin hoặc −sin */
const dtSong=(A,L,n,s,o={})=>doThi({f:x=>s*A*Math.sin(2*Math.PI*x/L),tm:n*L*1.05,xm:n*L,ym:A,nx:'x (cm)',ny:'u (cm)',ty:[[A,so(A)],[0,'0'],[-A,so(-A)]],tx:(o.tx||[L/2,L]).map(v=>[v,so(v)])});
/* màn hình dao động kí: n chu kì trên 10 ô ngang */
function hinhDDK(k,cao){ /* k: số ô ngang của một chu kì */
  const W=300,H=132,c=26,l=20,t=14,cy=t+52;let s=`<svg class="chart" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Màn hình dao động kí"><rect x="${l}" y="${t}" width="260" height="104" fill="none" stroke="#000" stroke-width="1.2"/>`;
  for(let i=1;i<10;i++)s+=`<line x1="${l+c*i}" y1="${t}" x2="${l+c*i}" y2="${t+104}" stroke="#999" stroke-width="0.6"/>`;
  for(let i=1;i<4;i++)s+=`<line x1="${l}" y1="${t+c*i}" x2="${l+260}" y2="${t+c*i}" stroke="#999" stroke-width="0.6"/>`;
  let d='';for(let j=0;j<=240;j++){const x=10*j/240;d+=(j?'L':'M')+(l+c*x).toFixed(1)+','+(cy-c*(cao||1.5)*Math.sin(2*Math.PI*x/k)).toFixed(1)+' '}
  return `<div class="figure">${s}<path d="${d}" fill="none" stroke="#000" stroke-width="1.8"/></svg></div>`;
}

/* ---------------- Bài 8. Mô tả sóng ---------------- */
LT(8,'lt','NB','sóng cơ và các đại lượng đặc trưng của sóng',[
  ['Sóng cơ là dao động cơ lan truyền trong môi trường đàn hồi.','Sóng cơ là sự lan truyền của các phần tử môi trường từ nơi này đến nơi khác.','Khi có sóng, dao động lan truyền còn các phần tử môi trường chỉ dao động quanh vị trí cân bằng của chúng.'],
  ['Bước sóng là quãng đường sóng truyền được trong một chu kì.','Bước sóng là quãng đường sóng truyền được trong một giây.','λ = vT: quãng đường sóng truyền đi trong một chu kì.'],
  ['Biên độ sóng tại một điểm là biên độ dao động của phần tử môi trường tại điểm đó.','Biên độ sóng tại một điểm là khoảng cách từ điểm đó đến nguồn sóng.','Biên độ sóng là độ dịch chuyển cực đại của phần tử môi trường khỏi vị trí cân bằng.'],
  ['Tốc độ truyền sóng là tốc độ lan truyền dao động trong môi trường.','Tốc độ truyền sóng là tốc độ dao động cực đại của các phần tử môi trường.','v = λ/T là tốc độ lan truyền dao động, khác với tốc độ dao động của phần tử môi trường.'],
  ['Các phần tử môi trường có sóng truyền qua dao động cùng tần số với nguồn sóng.','Các phần tử môi trường ở càng xa nguồn thì dao động với tần số càng nhỏ.','Tần số sóng bằng tần số của nguồn và không đổi khi sóng truyền đi.'],
  ['Hai điểm gần nhau nhất trên cùng phương truyền sóng dao động cùng pha cách nhau một bước sóng.','Hai điểm gần nhau nhất trên cùng phương truyền sóng dao động cùng pha cách nhau nửa bước sóng.','Cách nhau λ thì cùng pha, cách nhau λ/2 thì ngược pha.'],
  ['Khi sóng truyền từ môi trường này sang môi trường khác, tần số của sóng không đổi.','Khi sóng truyền từ môi trường này sang môi trường khác, bước sóng luôn không đổi.','Tần số do nguồn quyết định; tốc độ thay đổi nên bước sóng λ = v/f thay đổi.'],
  ['Cường độ sóng là năng lượng sóng truyền qua một đơn vị diện tích vuông góc với phương truyền sóng trong một đơn vị thời gian.','Cường độ sóng là năng lượng sóng truyền qua một đơn vị diện tích trong một chu kì.','I = E/(S·Δt), đơn vị W/m².']]);
HD(8,{
  ct:['NB',`Một sóng có tần số ${F_}, chu kì ${T_} truyền với tốc độ ${V_}. Bước sóng ${LA} được tính bằng công thức`,`${LA} = ${V_}${T_} = ${fr(V_,F_)}.`,[`${LA} = ${V_}${F_} = ${fr(V_,T_)}.`,`${LA} = ${fr(T_,V_)} = ${V_}${F_}.`,`${LA} = 2π${V_}${T_}.`,`${LA} = ${fr(F_,V_)}.`],'Bước sóng là quãng đường sóng truyền trong một chu kì: λ = vT = v/f.'],
  dvI:['NB','Đơn vị của cường độ sóng là','W/m².',['W/m.','J/m².','W·m².','J/s.'],'I = E/(S·Δt) nên đơn vị là J/(m²·s) = W/m².'],
  pt:['TH',`Một nguồn O dao động với phương trình ${u_} = ${A_}cos ${OM}${t_}. Sóng truyền dọc theo chiều dương trục O${X_} với bước sóng ${LA}, chu kì ${T_}, biên độ không đổi. Phương trình sóng tại điểm M có toạ độ ${X_} là`,`${u_} = ${A_}cos(${fr('2π',T_)}${t_} − ${fr('2π',LA)}${X_}).`,[`${u_} = ${A_}cos(${fr('2π',T_)}${t_} + ${fr('2π',LA)}${X_}).`,`${u_} = ${A_}cos(${fr('2π',LA)}${t_} − ${fr('2π',T_)}${X_}).`,`${u_} = ${A_}cos(${fr('2π',T_)}${t_} − ${fr('π',LA)}${X_}).`],'Dao động tại M trễ hơn dao động tại O khoảng thời gian x/v nên u = Acos[2π(t − x/v)/T] = Acos(2πt/T − 2πx/λ).']
});
NX(8,{
  lp:['TH',r=>{const [L,[n,d]]=r.pick(tich([8,12,20,24,40,60],[[1,2],[1,4],[1,3],[3,4],[1,6]]).filter(([L,[n,d]])=>tk(L*n/d))),x=L*n/d;return{q:`Một sóng cơ có bước sóng ${L} cm truyền trên một sợi dây. Hai điểm trên cùng một phương truyền sóng cách nhau ${so(x)} cm dao động lệch pha nhau`,a:`${kpi(2*n/d)} rad.`,w:r.shuffle([.25,1/3,.5,2/3,1,1.5,2].filter(v=>!gan(v,2*n/d))).slice(0,3).map(v=>`${kpi(v)} rad.`),s:`Δφ = 2πd/λ = 2π·${so(x)}/${L} = ${kpi(2*n/d)} rad.`}}],
  huong:['VD',r=>{const A=r.pick([2,3,4,5]),L=r.pick([20,40,60,80]);return{q:`Hình dưới là hình dạng của một sợi dây tại một thời điểm khi có sóng ngang truyền theo chiều từ trái sang phải.${dtSong(A,L,1.5,1)}Tại thời điểm này, phần tử dây ở vị trí ${X_} = ${so(L/2)} cm`,a:'qua vị trí cân bằng và đang đi lên.',w:['qua vị trí cân bằng và đang đi xuống.','đang ở vị trí cao nhất.','đang ở vị trí thấp nhất.'],s:`Sóng truyền sang phải: ngay sau đó hình dạng sóng dịch sang phải, đỉnh sóng ở x = ${so(L/4)} cm tiến về phía điểm x = ${so(L/2)} cm nên phần tử tại đó đang đi lên.`}}]
});
BT(8,{
  lam:['NB',r=>{const f=r.pick([2,4,5,10,20,25,50]),v=r.pick([2,4,5,6,8,10,1,3]),L=v/f*100;return{d:`Một sóng cơ có tần số ${f} Hz truyền trong một môi trường với tốc độ ${v} m/s.`,h:'bước sóng',a:L,u:'cm',w:[v*f,L/2,2*L,L/10],s:`λ = v/f = ${v}/${f} = ${so(v/f)} m = ${so(L)} cm.`}}],
  v:['NB',r=>{const T=r.pick([.2,.25,.4,.5,.8,2]),L=r.pick([20,30,40,50,60,80,100]);return{d:`Một sóng cơ có bước sóng ${L} cm và chu kì ${so(T)} s.`,h:'tốc độ truyền sóng',a:L/T,u:'cm/s',w:[L*T,L/T/2,2*L/T],s:`v = λ/T = ${L}/${so(T)} = ${so(L/T)} cm/s.`}}],
  dinh:['TH',r=>{const n=r.int(4,9),L=r.pick([2,3,4,5,6,8,10]);return{d:`Trên mặt nước có sóng truyền theo một phương, khoảng cách giữa ${n} đỉnh sóng liên tiếp là ${(n-1)*L} cm.`,h:'bước sóng',a:L,u:'cm',w:[(n-1)*L/n,2*L,L/2,(n-1)*L/(n+1)],s:`${n} đỉnh sóng liên tiếp cách nhau ${n-1} bước sóng nên λ = ${(n-1)*L}/${n-1} = ${L} cm.`}}],
  phao:['VD',r=>{const n=r.int(5,11),T=r.pick([1.5,2,2.5,3,4]),L=r.pick([2,3,4,6,8,10]);return{d:`Một người ngồi ở bờ biển thấy chiếc phao nhô lên ${n} lần trong ${so((n-1)*T)} s và khoảng cách giữa hai đỉnh sóng liên tiếp là ${L} m.`,h:'tốc độ truyền sóng biển',a:L/T,tr:2,u:'m/s',w:[L*T,L*n/((n-1)*T),L/T/2],s:`${n} lần nhô lên ứng với ${n-1} chu kì: T = ${so((n-1)*T)}/${n-1} = ${so(T)} s; v = λ/T = ${L}/${so(T)} ${gan(lam(L/T,2),L/T)?'=':'≈'} ${so(lam(L/T,2))} m/s.`}}],
  ptv:['VD',r=>{const A=r.pick([2,3,4,5]),k=r.pick([4,10,20,40]),n=r.pick([.1,.2,.25,.5]),v=k/n;return{d:`Một sóng ngang truyền dọc theo trục O${X_} có phương trình ${ptSong(A,k,n)}, trong đó ${X_} tính bằng cm, ${t_} tính bằng s.`,h:'tốc độ truyền sóng',a:v,u:'cm/s',w:[2*v,v/2,k*n,1/n],s:`2π/T = ${kpi(k)} nên T = ${so(2/k)} s; 2π/λ = ${kpi(n)} nên λ = ${so(2/n)} cm. v = λ/T = ${so(v)} cm/s.`,k:()=>gan((2/n)/(2/k),v)}}],
  ptl:['TH',r=>{const A=r.pick([2,3,4,5]),k=r.pick([4,10,20]),n=r.pick([.05,.1,.2,.25,.5]);return{d:`Một sóng ngang truyền dọc theo trục O${X_} có phương trình ${ptSong(A,k,n)}, trong đó ${X_} tính bằng cm, ${t_} tính bằng s.`,h:'bước sóng',a:2/n,u:'cm',w:[1/n,4/n,2/k,k/2],s:`2π/λ = ${kpi(n)} nên λ = ${so(2/n)} cm.`}}],
  I:['TH',r=>{const S=r.pick([2,4,5,10]),t=r.pick([5,10,20]),J=r.pick([.2,.4,.5,.6,.8,1.5]),E=J*S*t;return{d:`Trong ${t} s, một sóng truyền năng lượng ${so(E)} J qua một diện tích ${S} m² đặt vuông góc với phương truyền sóng.`,h:'cường độ sóng',a:J,u:'W/m²',w:[E/S,E/t,E*S/t,J*2],s:`I = E/(S·Δt) = ${so(E)}/(${S}·${t}) = ${so(J)} W/m².`}}],
  Ing:['VDC',r=>{const h=r.pick([2,3,4,5]),R=r.pick([1,2,5]),J=r.pick([.02,.04,.05,.08,.1])*h*h;return{d:`Một nguồn âm điểm phát sóng đều theo mọi hướng trong không gian, bỏ qua sự hấp thụ năng lượng của môi trường. Tại điểm cách nguồn ${R} m, cường độ sóng là ${so(J)} W/m².`,h:`cường độ sóng tại điểm cách nguồn ${R*h} m`,a:J/h/h,u:'W/m²',w:[J/h,J/h/h/2,J/2/h],s:`Năng lượng sóng phân bố đều trên mặt cầu S = 4πr² nên I tỉ lệ nghịch với r². Khoảng cách tăng ${h} lần thì I giảm ${h*h} lần: I = ${so(J)}/${h*h} = ${so(J/h/h)} W/m².`}}],
  dt:['TH',r=>{const A=r.pick([2,3,4,5]),L=r.pick([20,30,40,50,60,80]);return{d:`Hình dưới là đồ thị li độ của các phần tử trên một sợi dây theo khoảng cách ${X_} tại một thời điểm khi có sóng truyền qua.${dtSong(A,L,1.5,r.pick([1,-1]),{tx:[L/2]})}`,h:'bước sóng',a:L,u:'cm',w:[L/2,2*L,L/4],s:`Trên đồ thị, khoảng cách giữa hai điểm liên tiếp có u = 0 là λ/2 = ${so(L/2)} cm nên λ = ${L} cm.`}}]
});
DB(8,{
  d1:['TH',r=>{const A=r.pick([2,3,4,5]),k=r.pick([4,10,20]),n=r.pick([.1,.2,.5]),L=2/n,T=2/k;return{d:`Một sóng ngang truyền trên sợi dây rất dài theo trục O${X_} có phương trình ${ptSong(A,k,n)}, trong đó ${X_} tính bằng cm, ${t_} tính bằng s.`,i:[
    [`Biên độ sóng là ${A} cm.`,`Biên độ sóng là ${2*A} cm.`,`Từ phương trình, A = ${A} cm.`],
    [`Tần số sóng là ${so(k/2)} Hz.`,`Tần số sóng là ${so(k)} Hz.`,`2πf = ${kpi(k)} nên f = ${so(k/2)} Hz.`],
    [`Bước sóng là ${so(L)} cm.`,`Bước sóng là ${so(L/2)} cm.`,`2π/λ = ${kpi(n)} nên λ = ${so(L)} cm.`],
    [`Tốc độ truyền sóng là ${so(L/T/100)} m/s.`,`Tốc độ truyền sóng là ${so(L*T/100)} m/s.`,`v = λ/T = ${so(L)}/${so(T)} = ${so(L/T)} cm/s = ${so(L/T/100)} m/s.`]]}}],
  d2:['VD',r=>{const f=r.pick([5,10,20,25]),L=r.pick([4,8,12,20,40]),v=L*f;return{d:`Một nguồn O trên mặt nước dao động điều hoà với tần số ${f} Hz, tạo ra sóng truyền trên mặt nước với tốc độ ${so(v)} cm/s.`,i:[
    [`Bước sóng là ${L} cm.`,`Bước sóng là ${2*L} cm.`,`λ = v/f = ${so(v)}/${f} = ${L} cm.`],
    [`Hai điểm trên cùng phương truyền sóng cách nhau ${L/2} cm dao động ngược pha.`,`Hai điểm trên cùng phương truyền sóng cách nhau ${L/2} cm dao động cùng pha.`,`d = ${L/2} cm = λ/2 nên Δφ = π: hai điểm dao động ngược pha.`],
    [`Trong 1 s, sóng truyền được quãng đường bằng ${f} lần bước sóng.`,`Trong 1 s, sóng truyền được quãng đường bằng một bước sóng.`,`Trong 1 s có ${f} chu kì, mỗi chu kì sóng truyền được một bước sóng.`],
    [`Nếu tần số của nguồn tăng gấp đôi mà tốc độ truyền sóng không đổi thì bước sóng còn ${L/2} cm.`,`Nếu tần số của nguồn tăng gấp đôi mà tốc độ truyền sóng không đổi thì bước sóng là ${2*L} cm.`,`λ = v/f nên f tăng 2 lần thì λ giảm 2 lần, còn ${L/2} cm.`]]}}]
});
TA(8,{
  t1:['TH',r=>{const n=r.int(5,9),L=r.pick([4,5,6,8,10,12]),f=r.pick([5,10,20,25]);return{d:`Một cần rung tạo sóng trên mặt nước với tần số ${f} Hz. Trên một phương truyền sóng, khoảng cách giữa ${n} đỉnh sóng liên tiếp là ${(n-1)*L} cm.`,p:[
    ['Tính bước sóng và tốc độ truyền sóng trên mặt nước.',[[`λ = ${(n-1)*L}/${n-1} = ${L} cm`,.25],[`v = λf = ${L}·${f} = ${L*f} cm/s`,.25]]],
    [`Tính độ lệch pha giữa hai điểm trên cùng phương truyền sóng, cách nhau ${so(L/4)} cm.`,[['Δφ = 2πd/λ',.25],[`Δφ = 2π·${so(L/4)}/${L} = ${kpi(.5)} rad`,.25]]]]}}],
  t2:['VD',r=>{const A=r.pick([2,3,4,5]),k=r.pick([4,10,20]),n=r.pick([.1,.2,.5]),L=2/n,T=2/k,x=L*r.pick([1.5,2.5,2,3]),m=x/L;return{d:`Một sóng ngang truyền trên sợi dây rất dài có phương trình ${ptSong(A,k,n)}, trong đó ${X_} tính bằng cm, ${t_} tính bằng s.`,p:[
    ['Tính bước sóng, chu kì và tốc độ truyền sóng.',[[`2π/λ = ${kpi(n)} suy ra λ = ${so(L)} cm; 2π/T = ${kpi(k)} suy ra T = ${so(T)} s`,.25],[`v = λ/T = ${so(L/T)} cm/s`,.25]]],
    [`Hai điểm M, N trên dây cách nhau ${so(x)} cm. Hỏi M và N dao động cùng pha hay ngược pha? Vì sao?`,[[`MN/λ = ${so(x)}/${so(L)} = ${so(m)} nên Δφ = 2π·${so(m)} = ${kpi(2*m)} rad`,.25],[m%1?'Độ lệch pha là số lẻ lần π nên M, N dao động ngược pha':'Độ lệch pha là số chẵn lần π nên M, N dao động cùng pha',.25]]]]}}],
  t3:['VDC',r=>{const f=r.pick([10,20,25,50]),d=r.pick([10,12,15,20]),k=r.pick([2,3,4]);
    /* hai điểm cách d dao động ngược pha: v = df/(k+0,5); chọn khoảng để duy nhất */
    const vv=d*f/(k+.5),lo=Math.ceil((d*f/(k+1.5)+vv)/2),hi=Math.floor((d*f/(k-.5)+vv)/2),L=d/(k+.5),V=lam(vv,1);return{d:`Một sóng cơ có tần số ${f} Hz truyền trên mặt nước với tốc độ trong khoảng từ ${lo} cm/s đến ${hi} cm/s. Hai điểm M, N trên cùng một phương truyền sóng, cách nhau ${d} cm, luôn dao động ngược pha.`,p:[
    [`Viết biểu thức tốc độ truyền sóng theo số nguyên ${K_}.`,[[`M, N ngược pha: MN = (k + 0,5)λ = (k + 0,5)v/f`,.25],[`v = ${d}·${f}/(k + 0,5) = ${so(d*f)}/(k + 0,5) (cm/s)`,.25]]],
    ['Tính tốc độ truyền sóng (làm tròn đến hàng phần mười, nếu cần).',[[`${lo} ≤ ${so(d*f)}/(k + 0,5) ≤ ${hi} suy ra k = ${k}`,.25],[`v = ${so(d*f)}/${so(k+.5)} ${gan(V,vv)?'=':'≈'} ${so(V)} cm/s`,.25]]]],
    k:()=>{let c=0;for(let j=0;j<50;j++){const v=d*f/(j+.5);if(v>=lo&&v<=hi)c++}return c===1}}}]
});

/* ---------------- Bài 9. Sóng ngang, sóng dọc ---------------- */
LT(9,'nd','NB','sóng ngang và sóng dọc',[
  ['Sóng ngang là sóng có các phần tử môi trường dao động theo phương vuông góc với phương truyền sóng.','Sóng ngang là sóng luôn truyền theo phương nằm ngang.','Tên gọi dựa vào phương dao động so với phương truyền sóng, không dựa vào phương nằm ngang.'],
  ['Sóng dọc là sóng có các phần tử môi trường dao động theo phương trùng với phương truyền sóng.','Sóng dọc là sóng có các phần tử môi trường dao động theo phương vuông góc với phương truyền sóng.','Sóng dọc: phương dao động trùng với phương truyền sóng.'],
  ['Sóng âm truyền trong không khí là sóng dọc.','Sóng âm truyền trong không khí là sóng ngang.','Các phần tử không khí dao động dọc theo phương truyền âm, tạo ra vùng nén, vùng dãn.'],
  ['Sóng cơ không truyền được trong chân không.','Sóng cơ truyền trong chân không nhanh hơn trong không khí.','Sóng cơ cần môi trường vật chất để lan truyền dao động.'],
  ['Sóng truyền trên sợi dây đàn hồi được rung theo phương vuông góc với dây là sóng ngang.','Sóng truyền trên sợi dây đàn hồi được rung theo phương vuông góc với dây là sóng dọc.','Các phần tử dây dao động vuông góc với dây, tức là vuông góc với phương truyền sóng.'],
  ['Khi nén, dãn vài vòng ở đầu một lò xo dài thì trên lò xo có sóng dọc.','Khi nén, dãn vài vòng ở đầu một lò xo dài thì trên lò xo có sóng ngang.','Các vòng lò xo dao động dọc theo trục lò xo, trùng với phương truyền sóng.']]);
LT(9,'nl','TH','sự truyền năng lượng của sóng cơ và sóng âm',[
  ['Quá trình truyền sóng là quá trình truyền năng lượng.','Quá trình truyền sóng là quá trình truyền các phần tử môi trường đi xa.','Sóng mang năng lượng của nguồn đi xa; các phần tử môi trường chỉ dao động tại chỗ.'],
  ['Âm có tần số càng lớn thì nghe càng cao.','Âm có tần số càng lớn thì nghe càng trầm.','Độ cao của âm gắn với tần số: tần số lớn thì âm cao (bổng).'],
  ['Âm có biên độ càng lớn thì nghe càng to (cùng tần số).','Âm có biên độ càng lớn thì nghe càng cao (cùng tần số).','Độ to của âm gắn với biên độ dao động, độ cao gắn với tần số.'],
  ['Chiếc lá trên mặt nước nhấp nhô tại chỗ khi có sóng truyền qua.','Chiếc lá trên mặt nước bị sóng đẩy đi xa cùng với tốc độ truyền sóng.','Phần tử nước và chiếc lá chỉ dao động quanh vị trí cân bằng, không di chuyển theo sóng.'],
  ['Âm truyền trong chất rắn thường nhanh hơn trong không khí.','Âm truyền trong không khí nhanh hơn trong chất rắn.','Ví dụ âm truyền trong thép khoảng 5 000 m/s, trong không khí khoảng 340 m/s.'],
  ['Tiếng nổ lớn có thể làm rung cửa kính vì sóng âm mang năng lượng.','Tiếng nổ lớn làm rung cửa kính vì không khí ở nơi nổ bay đến đập vào cửa.','Năng lượng do sóng âm truyền tới làm cửa kính dao động, không khí chỉ dao động tại chỗ.']]);
HD(9,{
  ct:['NB','Để phân biệt sóng ngang và sóng dọc, người ta dựa vào','phương dao động của phần tử môi trường và phương truyền sóng.',['tốc độ truyền sóng và bước sóng.','phương truyền sóng và tần số sóng.','biên độ và tần số của sóng.','môi trường truyền sóng và năng lượng sóng.'],'Vuông góc là sóng ngang, trùng nhau là sóng dọc.'],
  ck:['TH','Đặt chuông điện đang kêu trong bình kín rồi rút dần không khí trong bình ra. Âm nghe được nhỏ dần rồi hầu như tắt hẳn, vì','sóng âm không truyền được trong chân không.',['chuông ngừng dao động khi không còn không khí.','tần số âm của chuông giảm dần về 0.','âm bị thành bình phản xạ hoàn toàn.'],'Sóng âm là sóng cơ, cần môi trường vật chất để truyền. Khi không khí loãng dần, âm truyền ra ngoài yếu dần.'],
  loxo:['TH','Trên một lò xo dài có sóng dọc truyền qua. Khoảng cách giữa tâm của hai vùng nén liên tiếp bằng','một bước sóng.',['nửa bước sóng.','một phần tư bước sóng.','hai bước sóng.','biên độ sóng.'],'Hai vùng nén liên tiếp ở cùng trạng thái dao động nên cách nhau một bước sóng.']
});
BT(9,{
  set:['TH',r=>{const v=340,t=r.pick([2,2.5,3,3.5,4,5,6,7,8]);return{d:`Một người nhìn thấy tia chớp và sau ${so(t)} s mới nghe thấy tiếng sấm. Lấy tốc độ truyền âm trong không khí là ${v} m/s, coi như ánh sáng truyền đến tức thời.`,h:'khoảng cách từ người đó đến nơi có sét',a:v*t/1000,u:'km',w:[v*t/2000,v*t/500,v/t/100],s:`s = vt = ${v}·${so(t)} = ${so(v*t)} m = ${so(v*t/1000)} km.`}}],
  sonar:['VD',r=>{const v=1500,t=r.pick([.2,.3,.4,.5,.6,.8,1,1.2]);return{d:`Máy dò trên tàu phát siêu âm thẳng đứng xuống đáy biển và nhận được tín hiệu phản xạ sau ${so(t)} s. Tốc độ truyền âm trong nước biển là 1 500 m/s.`,h:'độ sâu của đáy biển tại đó',a:v*t/2,u:'m',w:[v*t,v*t/4,v/t],s:`Siêu âm đi rồi về nên h = vt/2 = 1 500·${so(t)}/2 = ${so(v*t/2)} m.`}}],
  lamk:['NB',r=>{const f=r.pick([170,340,680,850,1000,200,500]);return{d:`Một âm thoa phát âm có tần số ${f===1000?'1 000':f} Hz trong không khí, tốc độ truyền âm là 340 m/s.`,h:'bước sóng của âm trong không khí',a:340/f*100,u:'cm',w:[f/340*100,340/f*50,340/f*200],s:`λ = v/f = 340/${f===1000?'1 000':f} = ${so(340/f)} m = ${so(34000/f)} cm.`}}],
  mt:['VD',r=>{const [L,v2]=r.pick([[34,1530],[34,1360],[34,1700],[68,1530],[68,1360],[68,1700],[17,1360],[17,1700],[50,1530],[50,1360],[50,1700],[20,1530],[20,1360],[20,1700]]),L2=L/100*v2/340;return{d:`Một sóng âm truyền từ không khí vào nước. Trong không khí, tốc độ truyền âm là 340 m/s và bước sóng là ${L} cm; trong nước, tốc độ truyền âm là ${v2===1530?'1 530':v2===1360?'1 360':'1 700'} m/s.`,h:'bước sóng của âm trong nước',a:L2,u:'m',w:[L/100,L/100*340/v2,L2/2,2*L2],s:`Tần số không đổi nên λ₂/λ₁ = v₂/v₁, suy ra λ₂ = ${so(L/100)}·${v2/340} = ${so(L2)} m.`}}],
  lx:['TH',r=>{const n=r.int(4,8),L=r.pick([10,12,15,20,25]),f=r.pick([2,3,4,5]);return{d:`Trên một lò xo dài có sóng dọc với tần số ${f} Hz. Khoảng cách từ tâm vùng nén thứ nhất đến tâm vùng nén thứ ${n} là ${(n-1)*L} cm.`,h:'tốc độ truyền sóng trên lò xo',a:L*f,u:'cm/s',w:[(n-1)*L*f/n,L/f,2*L*f,L*f/2],s:`λ = ${(n-1)*L}/${n-1} = ${L} cm; v = λf = ${L}·${f} = ${L*f} cm/s.`}}],
  ray:['VDC',r=>{const s=r.pick([85,170,340,510,680]),v2=r.pick([5000,5100,4900]),t=s/340-s/v2;return{d:`Một người gõ mạnh vào đường ray thẳng. Người thứ hai áp tai vào đường ray, cách chỗ gõ ${s} m, nghe thấy hai tiếng gõ: một tiếng truyền qua đường ray, một tiếng truyền qua không khí. Tốc độ truyền âm trong không khí là 340 m/s, trong đường ray là ${v2===5000?'5 000':v2===5100?'5 100':'4 900'} m/s.`,h:'khoảng thời gian giữa hai tiếng nghe được',a:t,tr:2,u:'s',w:[s/340,s/(v2-340),s/340+s/v2],s:`Δt = s/v₁ − s/v₂ = ${s}/340 − ${s}/${v2===5000?'5 000':v2===5100?'5 100':'4 900'} ≈ ${so(lam(t,2))} s.`}},'tln']
});
NX(9,{
  song:['TH',r=>{const [a,b]=r.pick([['Các phần tử của môi trường dao động theo phương thẳng đứng, sóng truyền theo phương nằm ngang','sóng ngang.'],['Các phần tử của môi trường dao động theo phương nằm ngang từ trái sang phải và ngược lại, sóng truyền từ trái sang phải','sóng dọc.'],['Các phần tử của môi trường dao động theo phương nằm ngang, sóng truyền theo phương thẳng đứng','sóng ngang.'],['Các phần tử của môi trường dao động theo phương thẳng đứng, sóng truyền thẳng đứng từ dưới lên','sóng dọc.']]);return{q:`${a}. Sóng này là`,a:b,w:[b==='sóng ngang.'?'sóng dọc.':'sóng ngang.','sóng điện từ.','sóng dừng.'],s:`Phương dao động ${b==='sóng ngang.'?'vuông góc':'trùng'} với phương truyền sóng nên đó là ${b}`}}],
  cao:['TH',r=>{const [f1,f2]=r.pick([[440,262],[512,256],[880,440],[660,330]]);return{q:`Hai âm có cùng biên độ, tần số lần lượt là ${f1} Hz và ${f2} Hz, cùng truyền trong không khí. Phát biểu nào sau đây đúng?`,a:`Âm ${f1} Hz nghe cao hơn và có bước sóng ngắn hơn.`,w:[`Âm ${f1} Hz nghe cao hơn và có bước sóng dài hơn.`,`Âm ${f1} Hz nghe trầm hơn và có bước sóng ngắn hơn.`,`Hai âm có độ cao như nhau vì có cùng biên độ.`],s:'Tần số lớn hơn thì âm cao hơn. Cùng tốc độ truyền nên λ = v/f nhỏ hơn.'}}]
});
DB(9,{
  d1:['TH',r=>{const f=r.pick([170,340,680,850]),v=340;return{d:`Một loa phát âm có tần số ${f} Hz truyền trong không khí với tốc độ 340 m/s.`,i:[
    ['Sóng âm do loa phát ra trong không khí là sóng dọc.','Sóng âm do loa phát ra trong không khí là sóng ngang.','Các phần tử không khí dao động dọc theo phương truyền âm.'],
    [`Bước sóng của âm là ${so(v/f)} m.`,`Bước sóng của âm là ${so(2*v/f)} m.`,`λ = v/f = 340/${f} = ${so(v/f)} m.`],
    [`Phần tử không khí ở trước loa dao động với tần số ${f} Hz.`,'Phần tử không khí ở trước loa chuyển động ra xa loa với tốc độ 340 m/s.','Các phần tử không khí dao động quanh vị trí cân bằng với tần số bằng tần số của nguồn; chỉ có dao động lan truyền đi.'],
    ['Khi vặn cho loa kêu to hơn mà giữ nguyên tần số thì biên độ dao động của màng loa tăng.','Khi vặn cho loa kêu to hơn mà giữ nguyên tần số thì bước sóng của âm tăng.','Độ to tăng ứng với biên độ tăng; f và v không đổi nên λ không đổi.']]}}],
  d2:['VD',r=>{const t=r.pick([.2,.4,.6,.8]),f=r.pick([25,30,50]);return{d:`Một tàu dùng máy phát siêu âm tần số ${f} kHz để đo độ sâu. Tín hiệu phát thẳng đứng xuống đáy biển và quay lại sau ${so(t)} s. Tốc độ truyền âm trong nước biển là 1 500 m/s.`,i:[
    ['Siêu âm truyền trong nước biển là sóng cơ.','Siêu âm truyền trong nước biển là sóng điện từ.','Siêu âm là sóng âm có tần số trên 20 kHz, là sóng cơ.'],
    [`Độ sâu của đáy biển tại đó là ${so(750*t)} m.`,`Độ sâu của đáy biển tại đó là ${so(1500*t)} m.`,`h = vt/2 = 1 500·${so(t)}/2 = ${so(750*t)} m.`],
    [`Bước sóng của siêu âm trong nước biển là ${so(1500/f/10)} cm.`,`Bước sóng của siêu âm trong nước biển là ${so(1500/f)} cm.`,`λ = v/f = 1 500/${f*1000/1000}·10³ m = ${so(1500/f/10)} cm.`.replace('·10³ m',' 000 m')],
    ['Tín hiệu phản xạ có cùng tần số với tín hiệu phát ra khi tàu đứng yên.','Tín hiệu phản xạ có tần số nhỏ hơn vì đã mất năng lượng khi tàu đứng yên.','Mất năng lượng làm biên độ giảm, tần số không đổi.']]}}]
});
TA(9,{
  t1:['TH',r=>{const n=r.int(4,7),L=r.pick([10,15,20,25]),f=r.pick([2,4,5]);return{d:`Một học sinh nén, dãn đều đặn đầu một lò xo dài với tần số ${f} Hz để tạo sóng trên lò xo. Khoảng cách từ tâm vùng nén thứ nhất đến tâm vùng nén thứ ${n} là ${(n-1)*L} cm.`,p:[
    ['Sóng trên lò xo là sóng ngang hay sóng dọc? Vì sao?',[['Các vòng lò xo dao động dọc theo trục của lò xo, trùng với phương truyền sóng',.25],['Vậy đó là sóng dọc',.25]]],
    ['Tính bước sóng và tốc độ truyền sóng trên lò xo.',[[`λ = ${(n-1)*L}/${n-1} = ${L} cm`,.25],[`v = λf = ${L}·${f} = ${L*f} cm/s`,.25]]]]}}],
  t2:['VD',r=>{const t1=r.pick([.6,.8,1,1.2]),f=r.pick([40,50,60]);return{d:`Một con tàu đứng yên phát siêu âm tần số ${f} kHz theo phương thẳng đứng xuống đáy biển và nhận được tín hiệu phản xạ sau ${so(t1)} s. Tốc độ truyền âm trong nước biển là 1 500 m/s.`,p:[
    ['Tính độ sâu của đáy biển.',[['Quãng đường siêu âm đi và về: 2h = vt',.25],[`h = 1 500·${so(t1)}/2 = ${so(750*t1)} m`,.25]]],
    [`Khi có một đàn cá bơi ngang phía dưới tàu, máy nhận được tín hiệu phản xạ sau ${so(t1/4)} s. Tính khoảng cách từ đàn cá đến đáy biển.`,[[`Độ sâu của đàn cá: h₁ = 1 500·${so(t1/4)}/2 = ${so(750*t1/4)} m`,.25],[`Khoảng cách đến đáy: ${so(750*t1)} − ${so(750*t1/4)} = ${so(750*t1*.75)} m`,.25]]]]}}]
});

/* ---------------- Bài 10. Thực hành: Đo tần số của sóng âm ---------------- */
LT(10,'tn','NB','thí nghiệm đo tần số của sóng âm bằng dao động kí',[
  ['Dao động kí cho biết đồ thị của tín hiệu điện theo thời gian.','Dao động kí cho biết trực tiếp tốc độ truyền âm trong không khí.','Màn hình dao động kí hiển thị tín hiệu theo thời gian, từ đó đọc được chu kì.'],
  ['Micrô có tác dụng biến dao động âm thành dao động điện cùng tần số.','Micrô có tác dụng biến dao động điện thành dao động âm.','Micrô đổi tín hiệu âm thành tín hiệu điện cùng tần số để đưa vào dao động kí.'],
  ['Tần số của sóng âm được tính từ chu kì đọc trên màn hình theo công thức f = 1/T.','Tần số của sóng âm được đọc trực tiếp từ độ cao của đường biểu diễn trên màn hình.','Độ cao của đường biểu diễn cho biết biên độ; chu kì đọc theo trục ngang.'],
  ['Cần đo chu kì nhiều lần rồi lấy giá trị trung bình để giảm sai số ngẫu nhiên.','Chỉ cần đo chu kì một lần vì dao động kí không có sai số.','Mọi phép đo đều có sai số; đo nhiều lần, lấy trung bình để giảm sai số ngẫu nhiên.'],
  ['Khi làm thí nghiệm cần giữ yên lặng để hạn chế tạp âm lọt vào micrô.','Khi làm thí nghiệm có thể nói chuyện vì micrô chỉ thu âm của âm thoa.','Tạp âm làm đường biểu diễn trên màn hình bị méo, khó đọc chu kì.'],
  ['Gõ âm thoa mạnh hơn thì đường biểu diễn trên màn hình cao hơn nhưng chu kì không đổi.','Gõ âm thoa mạnh hơn thì chu kì đọc trên màn hình tăng lên.','Gõ mạnh làm biên độ tăng; tần số của âm do cấu tạo của âm thoa quyết định.']]);
HD(10,{
  dc:['NB','Dụng cụ nào sau đây <b>không</b> cần dùng trong thí nghiệm đo tần số của âm do âm thoa phát ra?','Lực kế.',['Dao động kí điện tử.','Micrô.','Búa cao su.','Bộ khuếch đại tín hiệu.'],'Thí nghiệm dùng âm thoa, búa cao su, micrô, bộ khuếch đại tín hiệu và dao động kí; không cần lực kế.'],
  tt:['TH','Trình tự nào sau đây phù hợp khi đo tần số của âm do âm thoa phát ra?','Nối micrô với dao động kí, gõ âm thoa trước micrô, chỉnh cho đường biểu diễn ổn định, đọc chu kì, tính tần số.',['Gõ âm thoa trước micrô, đọc biên độ trên màn hình, tính tần số, nối micrô với dao động kí.','Nối micrô với dao động kí, đọc chu kì, gõ âm thoa trước micrô, tính tần số.','Chỉnh dao động kí, tính tần số, gõ âm thoa trước micrô, đọc chu kì.'],'Phải nối dụng cụ, tạo âm, có đường biểu diễn ổn định rồi mới đọc chu kì và tính f = 1/T.'],
  sso:['TH','Cách nào sau đây làm giảm sai số khi đọc chu kì trên màn hình dao động kí?','Đo khoảng thời gian của nhiều chu kì liên tiếp rồi chia cho số chu kì.',['Đo khoảng thời gian của nửa chu kì rồi nhân đôi.','Chỉnh cho đường biểu diễn thật thấp.','Gõ âm thoa thật nhẹ rồi đọc thật nhanh.','Đặt micrô ra thật xa âm thoa.'],'Đo nhiều chu kì liên tiếp thì sai số đọc được chia cho số chu kì nên sai số của T nhỏ hơn.']
});
BT(10,{
  f:['NB',r=>{const T=r.pick([1,1.25,2,2.5,4,5,8,10,20]);return{d:`Khi đo tần số của một sóng âm bằng dao động kí, một học sinh đọc được chu kì của tín hiệu là ${so(T)} ms.`,h:'tần số của sóng âm',a:1000/T,u:'Hz',w:[1/T,500/T,2000/T,100/T],s:`f = 1/T = 1/(${so(T)}·10⁻³) = ${so(1000/T)} Hz.`}}],
  o:['TH',r=>{const k=r.pick([2,2.5,4,5]),c=r.pick([.5,1,2,5]);return{d:`Màn hình dao động kí khi đo một sóng âm như hình dưới. Mỗi ô theo phương ngang ứng với ${so(c)} ms.${hinhDDK(k)}`,h:'chu kì của sóng âm',a:k*c,u:'ms',w:[k*c/2,2*k*c,k,c],s:`Một chu kì chiếm ${so(k)} ô nên T = ${so(k)}·${so(c)} = ${so(k*c)} ms.`}}],
  of:['VD',r=>{const k=r.pick([2,2.5,4,5]),c=r.pick([.5,1,2,.25]);return{d:`Màn hình dao động kí khi đo một sóng âm như hình dưới. Mỗi ô theo phương ngang ứng với ${so(c)} ms.${hinhDDK(k)}`,h:'tần số của sóng âm',a:1000/(k*c),u:'Hz',tr:0,w:[500/(k*c),2000/(k*c),1000/c],s:`Một chu kì chiếm ${so(k)} ô: T = ${so(k*c)} ms. f = 1/T = 1/(${so(k*c)}·10⁻³) = ${so(1000/(k*c))} Hz.`}}],
  tb:['TH',r=>{const f0=r.pick([254,438,510,320,384]),d=r.pick([1,2,3,4]),L=r.shuffle([f0-d,f0,f0+d]);return{d:`Ba lần đo tần số của một âm thoa cho kết quả ${L[0]} Hz, ${L[1]} Hz, ${L[2]} Hz.`,h:'giá trị trung bình của tần số',a:f0,u:'Hz',w:[f0-d,f0+d,3*f0],s:`f = (${L.join(' + ')})/3 = ${f0} Hz.`}}],
  ss:['VD',r=>{const f0=r.pick([256,440,512,320,384]),d=r.pick([3,6,9]),L=r.shuffle([f0-d,f0,f0+d]);return{d:`Ba lần đo tần số của một âm thoa cho kết quả ${L[0]} Hz, ${L[1]} Hz, ${L[2]} Hz.`,h:'sai số tuyệt đối trung bình của phép đo',a:2*d/3,u:'Hz',w:[d,2*d,d/3],s:`Giá trị trung bình ${f0} Hz. Các độ lệch: ${L.map(x=>Math.abs(x-f0)).join('; ')} Hz. Δf = (${L.map(x=>Math.abs(x-f0)).join(' + ')})/3 = ${so(2*d/3)} Hz.`}}],
  nT:['TH',r=>{const n=r.pick([4,5,8,10]),T=r.pick([2,2.5,4,5]);return{d:`Trên màn hình dao động kí, một học sinh đo được khoảng thời gian của ${n} chu kì liên tiếp là ${so(n*T)} ms.`,h:'tần số của sóng âm',a:1000/T,u:'Hz',w:[1000/(n*T),500/T,2000/T],s:`T = ${so(n*T)}/${n} = ${so(T)} ms; f = 1/T = ${so(1000/T)} Hz.`}}]
});
NX(10,{
  kq:['TH',r=>{const f=r.pick([256,440,512,320]),d=r.pick([1,2,3,4]);return{q:`Đo tần số của một âm thoa nhiều lần, một nhóm học sinh tính được giá trị trung bình ${f} Hz và sai số tuyệt đối ${d} Hz. Kết quả phép đo được viết là`,a:`${F_} = ${f} ± ${d} (Hz).`,w:[`${F_} = ${d} ± ${f} (Hz).`,`${F_} = ${f+d} (Hz).`,`${F_} = ${f} ± ${2*d} (Hz).`,`${F_} = ${f-d} (Hz).`],s:`Kết quả đo viết dạng f = f<sub>tb</sub> ± Δf = ${f} ± ${d} (Hz).`}}],
  sosanh:['VD',r=>{const [k1,k2]=r.pick([[2,4],[2.5,5],[4,2],[5,2.5]]);return{q:`Dùng cùng một dao động kí với cùng thang đo thời gian để quan sát hai âm. Tín hiệu của âm thứ nhất có một chu kì dài ${so(k1)} ô, của âm thứ hai có một chu kì dài ${so(k2)} ô. So với âm thứ hai, âm thứ nhất có tần số`,a:k1<k2?'gấp 2 lần nên nghe cao hơn.':'bằng một nửa nên nghe trầm hơn.',w:[k1<k2?'bằng một nửa nên nghe trầm hơn.':'gấp 2 lần nên nghe cao hơn.',k1<k2?'gấp 2 lần nên nghe trầm hơn.':'bằng một nửa nên nghe cao hơn.','như nhau nhưng nghe to hơn.'],s:`Chu kì ${k1<k2?'bằng một nửa':'gấp 2 lần'} nên tần số ${k1<k2?'gấp 2 lần, âm cao hơn':'bằng một nửa, âm trầm hơn'}.`}}]
});
DB(10,{
  d1:['TH',r=>{const k=r.pick([2,2.5,4,5]),c=r.pick([.5,1,2]),T=k*c;return{d:`Một học sinh đo tần số của âm do âm thoa phát ra. Màn hình dao động kí như hình dưới, mỗi ô theo phương ngang ứng với ${so(c)} ms.${hinhDDK(k)}`,i:[
    [`Chu kì của tín hiệu là ${so(T)} ms.`,`Chu kì của tín hiệu là ${so(T/2)} ms.`,`Một chu kì chiếm ${so(k)} ô nên T = ${so(k)}·${so(c)} = ${so(T)} ms.`],
    [`Tần số của âm là ${so(1000/T)} Hz.`,`Tần số của âm là ${so(500/T)} Hz.`,`f = 1/T = 1/(${so(T)}·10⁻³) = ${so(1000/T)} Hz.`],
    ['Nếu gõ âm thoa mạnh hơn thì số ô ngang của một chu kì không đổi.','Nếu gõ âm thoa mạnh hơn thì số ô ngang của một chu kì tăng lên.','Gõ mạnh hơn chỉ làm biên độ tăng, tần số của âm thoa không đổi.'],
    ['Micrô đã biến dao động âm thành dao động điện cùng tần số.','Micrô đã làm tăng tần số của âm trước khi đưa vào dao động kí.','Micrô chỉ chuyển tín hiệu âm thành tín hiệu điện, giữ nguyên tần số.']]}}],
  d2:['VD',r=>{const f=r.pick([250,400,500]),T0=1000/f,d=r.pick([.05,.1]),L=[T0-d,T0,T0+d].map(x=>lam(x,2));return{d:`Bảng dưới ghi kết quả ba lần đo chu kì của một sóng âm.${tableHTML(['Lần đo','1','2','3'],[[`${T_} (ms)`,...L.map(so)]])}`,i:[
    [`Giá trị trung bình của chu kì là ${so(T0)} ms.`,`Giá trị trung bình của chu kì là ${so(T0+d)} ms.`,`(${L.map(so).join(' + ')})/3 = ${so(T0)} ms.`],
    [`Tần số ứng với chu kì trung bình là ${f} Hz.`,`Tần số ứng với chu kì trung bình là ${so(2*f)} Hz.`,`f = 1/(${so(T0)}·10⁻³) = ${f} Hz.`],
    [`Sai số tuyệt đối của lần đo thứ hai so với giá trị trung bình bằng 0.`,`Sai số tuyệt đối của lần đo thứ hai so với giá trị trung bình là ${so(d)} ms.`,`Lần đo thứ hai cho đúng giá trị trung bình ${so(T0)} ms.`],
    ['Đo nhiều lần rồi lấy trung bình giúp giảm sai số ngẫu nhiên.','Đo nhiều lần rồi lấy trung bình giúp loại bỏ hoàn toàn mọi sai số.','Lấy trung bình chỉ giảm sai số ngẫu nhiên; sai số dụng cụ, sai số hệ thống vẫn còn.']]}}]
});
TA(10,{
  t1:['TH',r=>{const k=r.pick([2,2.5,4,5]),c=r.pick([.5,1,2]),T=k*c;return{d:`Màn hình dao động kí khi đo sóng âm do một âm thoa phát ra như hình dưới. Mỗi ô theo phương ngang ứng với ${so(c)} ms.${hinhDDK(k)}`,p:[
    ['Xác định chu kì và tần số của sóng âm.',[[`Một chu kì chiếm ${so(k)} ô: T = ${so(k)}·${so(c)} = ${so(T)} ms`,.25],[`f = 1/T = 1/(${so(T)}·10⁻³) = ${so(1000/T)} Hz`,.25]]],
    ['Nếu gõ âm thoa mạnh hơn thì đường biểu diễn trên màn hình thay đổi thế nào? Giải thích.',[['Gõ mạnh hơn thì biên độ dao động lớn hơn nên đường biểu diễn cao hơn',.25],['Tần số của âm thoa không đổi nên số ô ngang của một chu kì không đổi',.25]]]]}}],
  t2:['VD',r=>{const f=r.pick([200,250,400,500]),d=r.pick([3,6]),L=r.shuffle([f-d,f,f+d]);return{d:`Một nhóm học sinh đo tần số của một âm thoa ba lần, kết quả ghi trong bảng.${tableHTML(['Lần đo','1','2','3'],[[`${F_} (Hz)`,...L]])}`,p:[
    ['Tính giá trị trung bình của tần số và chu kì tương ứng.',[[`f = (${L.join(' + ')})/3 = ${f} Hz`,.25],[`T = 1/f = 1/${f} = ${so(1/f)} s`,.25]]],
    ['Tính sai số tuyệt đối trung bình và viết kết quả phép đo.',[[`Δf = (${L.map(x=>Math.abs(x-f)).join(' + ')})/3 = ${so(2*d/3)} Hz`,.25],[`f = ${f} ± ${so(2*d/3)} (Hz)`,.25]]]]}}]
});

/* ---------------- Bài 11. Sóng điện từ ---------------- */
LT(11,'lt','NB','sóng điện từ',[
  ['Sóng điện từ truyền được trong chân không.','Sóng điện từ chỉ truyền được trong môi trường vật chất.','Khác với sóng cơ, sóng điện từ truyền được cả trong chân không.'],
  ['Sóng điện từ là sóng ngang.','Sóng điện từ là sóng dọc.','Trong sóng điện từ, điện trường và từ trường biến thiên theo phương vuông góc với phương truyền sóng.'],
  ['Trong chân không, mọi sóng điện từ truyền với cùng tốc độ 3·10⁸ m/s.','Trong chân không, sóng điện từ có tần số càng lớn truyền càng nhanh.','Tốc độ trong chân không là c = 3·10⁸ m/s với mọi sóng điện từ.'],
  ['Ánh sáng nhìn thấy là sóng điện từ.','Ánh sáng nhìn thấy là sóng cơ.','Ánh sáng nhìn thấy là phần sóng điện từ có bước sóng khoảng 0,38 μm đến 0,76 μm.'],
  ['Tia hồng ngoại có bước sóng lớn hơn bước sóng của ánh sáng đỏ.','Tia hồng ngoại có bước sóng nhỏ hơn bước sóng của ánh sáng tím.','Tia hồng ngoại nằm ngoài vùng đỏ, có bước sóng lớn hơn ánh sáng nhìn thấy.'],
  ['Tia tử ngoại có bước sóng nhỏ hơn bước sóng của ánh sáng tím.','Tia tử ngoại có bước sóng lớn hơn bước sóng của ánh sáng đỏ.','Tia tử ngoại nằm ngoài vùng tím, có bước sóng nhỏ hơn ánh sáng nhìn thấy.'],
  ['Sóng điện từ mang năng lượng.','Sóng điện từ không mang năng lượng khi truyền trong chân không.','Năng lượng Mặt Trời đến Trái Đất nhờ sóng điện từ truyền qua chân không.']]);
LT(11,'ud','TH','ứng dụng của các loại sóng điện từ',[
  ['Tia X được dùng để chụp ảnh xương trong y tế.','Tia hồng ngoại được dùng để chụp ảnh xương trong y tế.','Tia X có khả năng đâm xuyên, bị xương cản lại nhiều hơn phần mềm.'],
  ['Bộ điều khiển từ xa của ti vi thường dùng tia hồng ngoại.','Bộ điều khiển từ xa của ti vi thường dùng tia X.','Điều khiển từ xa của ti vi, quạt, điều hoà thường phát tia hồng ngoại.'],
  ['Lò vi sóng dùng sóng vô tuyến có bước sóng cỡ xentimét để làm nóng thức ăn.','Lò vi sóng dùng tia tử ngoại để làm nóng thức ăn.','Vi ba (vi sóng) làm các phân tử nước trong thức ăn dao động mạnh, sinh nhiệt.'],
  ['Tia tử ngoại được dùng để khử trùng nước, dụng cụ y tế.','Sóng vô tuyến được dùng để khử trùng nước, dụng cụ y tế.','Tia tử ngoại có tác dụng diệt khuẩn.'],
  ['Sóng vô tuyến được dùng trong truyền thanh, truyền hình.','Tia gamma được dùng trong truyền thanh, truyền hình.','Sóng vô tuyến dùng để truyền thông tin qua anten phát và anten thu.'],
  ['Cần bôi kem chống nắng để giảm tác hại của tia tử ngoại trong ánh nắng.','Cần bôi kem chống nắng để giảm tác hại của sóng vô tuyến trong ánh nắng.','Tia tử ngoại có thể gây hại da, mắt khi tiếp xúc lâu.']]);
const THANG=['Tia gamma','Tia X','Tia tử ngoại','Ánh sáng nhìn thấy','Tia hồng ngoại','Sóng vô tuyến'];
NX(11,{
  sx:['TH',r=>{const ix=r.shuffle([0,1,2,3,4,5]).slice(0,3).sort((a,b)=>a-b),n=ix.map((k,j)=>j?THANG[k].charAt(0).toLowerCase()+THANG[k].slice(1):THANG[k]),N=ix.map(k=>THANG[k]),g=p=>p.map((k,j)=>j?N[k].charAt(0).toLowerCase()+N[k].slice(1):N[k]).join(', ')+'.';return{q:'Dãy nào sau đây sắp xếp các sóng điện từ theo thứ tự bước sóng <b>tăng dần</b>?',a:n.join(', ')+'.',w:r.shuffle([[2,1,0],[1,0,2],[0,2,1],[2,0,1]]).slice(0,3).map(g),s:'Theo chiều bước sóng tăng dần: tia gamma, tia X, tia tử ngoại, ánh sáng nhìn thấy, tia hồng ngoại, sóng vô tuyến.'}}],
  vung:['TH',r=>{const [l,k]=r.pick([['0,55 μm',3],['0,50 μm',3],['0,60 μm',3],['0,20 μm',2],['0,25 μm',2],['5 μm',4],['10 μm',4],['3 m',5],['30 m',5],['0,1 nm',1],['0,2 nm',1]]);return{q:`Một sóng điện từ có bước sóng ${l} trong chân không. Sóng này thuộc loại`,a:THANG[k].toLowerCase().replace('tia x','tia X')+'.',w:r.shuffle([1,2,3,4,5].filter(j=>j!==k)).slice(0,3).map(j=>THANG[j].toLowerCase().replace('tia x','tia X')+'.'),s:`Bước sóng ${l} nằm trong vùng ${THANG[k].toLowerCase().replace('tia x','tia X')} của thang sóng điện từ.`}}],
  ts:['VD',r=>{const [a,b]=r.pick([[2,3],[3,4],[1,2],[4,5]]);const nm=k=>THANG[k].toLowerCase().replace('tia x','tia X');return{q:`So với ${nm(b)}, ${nm(a)} có`,a:'tần số lớn hơn và bước sóng nhỏ hơn.',w:['tần số lớn hơn và bước sóng lớn hơn.','tần số nhỏ hơn và bước sóng lớn hơn.','tần số nhỏ hơn và bước sóng nhỏ hơn.'],s:`${THANG[a]} có bước sóng nhỏ hơn; f = c/λ nên tần số lớn hơn.`}}],
  f10:['TH',r=>{const [l,m,n]=r.pick([['0,60 μm',5,14],['0,50 μm',6,14],['0,40 μm',7.5,14],['0,75 μm',4,14],['3 cm',1,10],['1,5 cm',2,10],['0,30 μm',1,15],['0,15 μm',2,15]]);return{q:`Một sóng điện từ có bước sóng ${l} trong chân không. Lấy ${I('c')} = 3·10${sup(8)} m/s. Tần số của sóng là`,a:`${mu10(m,n)} Hz.`.replace(/^10/,'1·10'),w:[`${mu10(m,n-2)} Hz.`,`${mu10(m,n+2)} Hz.`,`${mu10(m===1?3:m===2?4.5:lam(9/m,2)===m?1.5:lam(m/2,2),n)} Hz.`].map(s=>s.replace(/^10/,'1·10')),s:`f = c/λ = ${mu10(m,n).replace(/^10/,'1·10')} Hz.`,k:()=>{const x=parseFloat(l.replace(',','.'))*(l.includes('μ')?1e-6:1e-2);return gan(3e8/x,m*10**n)}}}]
});
HD(11,{
  dn:['NB','Sóng điện từ là','điện từ trường biến thiên lan truyền trong không gian.',['dao động cơ lan truyền trong môi trường đàn hồi.','dòng các hạt mang điện chuyển động trong không gian.','sự lan truyền của các phần tử không khí.'],'Sóng điện từ là quá trình lan truyền điện từ trường biến thiên trong không gian.'],
  kn:['TH','Điểm giống nhau giữa sóng âm truyền trong không khí và sóng vô tuyến là','đều mang năng lượng.',['đều là sóng ngang.','đều truyền được trong chân không.','đều có tốc độ 3·10⁸ m/s trong không khí.','đều là sóng dọc.'],'Mọi sóng đều mang năng lượng. Sóng âm trong không khí là sóng dọc, không truyền được trong chân không; sóng vô tuyến là sóng ngang, truyền được trong chân không.']
});
BT(11,{
  lf:['TH',r=>{const F=r.pick([100,120,60,75,150,50,40,125,30]);return{d:`Một máy phát tạo ra sóng vô tuyến có tần số ${F} MHz. Lấy ${I('c')} = 3·10${sup(8)} m/s.`,h:'bước sóng của sóng này trong chân không',a:300/F,u:'m',w:[F/300,600/F,150/F,3000/F],s:`λ = c/f = 3·10⁸/(${F}·10⁶) = ${so(300/F)} m.`}}],
  fl:['TH',r=>{const L=r.pick([2,2.5,3,4,5,6,10,12,30,60]);return{d:`Một sóng vô tuyến có bước sóng ${so(L)} m trong chân không. Lấy ${I('c')} = 3·10${sup(8)} m/s.`,h:'tần số của sóng',a:300/L,u:'MHz',w:[L/3,600/L,150/L,30/L],s:`f = c/λ = 3·10⁸/${so(L)} = ${so(300/L)}·10⁶ Hz = ${so(300/L)} MHz.`}}],
  ra:['VD',r=>{const t=r.pick([.2,.4,.5,.6,.8,1,1.2]);return{d:`Một trạm ra đa phát sóng vô tuyến về phía máy bay và nhận được tín hiệu phản xạ sau ${so(t)} ms. Lấy tốc độ truyền sóng là 3·10${sup(8)} m/s.`,h:'khoảng cách từ trạm ra đa đến máy bay',a:150*t,u:'km',w:[300*t,75*t,150/t],s:`Sóng đi rồi về nên d = ct/2 = 3·10⁸·${so(t)}·10⁻³/2 = ${so(150*t)}·10³ m = ${so(150*t)} km.`}}],
  vt:['VD',r=>{const h=r.pick([36000,35700,30000,36300]),t=h*1000/3e8;return{d:`Một vệ tinh ở cách trạm phát trên mặt đất ${String(h).replace(/(\d+)(\d{3})/,'$1 $2')} km. Lấy tốc độ truyền sóng vô tuyến là 3·10${sup(8)} m/s.`,h:'thời gian ngắn nhất từ khi trạm phát tín hiệu lên vệ tinh đến khi nhận được tín hiệu vệ tinh phát lại',a:2*t,tr:2,u:'s',w:[t,4*t,t/2],s:`t = 2h/c = 2·${String(h).replace(/(\d+)(\d{3})/,'$1 $2')}·10³/(3·10⁸) ${gan(lam(2*t,2),2*t)?'=':'≈'} ${so(lam(2*t,2))} s.`}}]
});
DB(11,{
  d1:['TH',r=>{const F=r.pick([100,120,60,75,150]),L=300/F;return{d:`Một trạm phát sóng vô tuyến có tần số ${F} MHz đến các máy thu. Lấy ${I('c')} = 3·10${sup(8)} m/s.`,i:[
    ['Sóng do trạm phát ra là sóng điện từ.','Sóng do trạm phát ra là sóng âm.','Sóng vô tuyến là sóng điện từ; máy thu thanh mới biến tín hiệu thành âm.'],
    [`Bước sóng của sóng này trong chân không là ${so(L)} m.`,`Bước sóng của sóng này trong chân không là ${so(2*L)} m.`,`λ = c/f = 3·10⁸/(${F}·10⁶) = ${so(L)} m.`],
    ['Sóng này truyền được trong chân không.','Sóng này không truyền được trong chân không.','Mọi sóng điện từ đều truyền được trong chân không.'],
    ['Bước sóng của sóng này lớn hơn bước sóng của tia hồng ngoại.','Bước sóng của sóng này nhỏ hơn bước sóng của ánh sáng nhìn thấy.','Sóng vô tuyến có bước sóng lớn nhất trong thang sóng điện từ.']]}}],
  d2:['VD',r=>{const [n,l,m]=r.pick([['đỏ','0,75',4],['cam','0,60',5],['tím','0,40',7.5]]);return{d:`Một ánh sáng ${n} có bước sóng ${l} μm trong chân không. Lấy ${I('c')} = 3·10${sup(8)} m/s.`,i:[
    [`Tần số của ánh sáng này là ${mu10(m,14)} Hz.`,`Tần số của ánh sáng này là ${mu10(m,12)} Hz.`,`f = c/λ = 3·10⁸/(${l}·10⁻⁶) = ${mu10(m,14)} Hz.`],
    ['Tần số của ánh sáng này lớn hơn tần số của tia hồng ngoại.','Tần số của ánh sáng này lớn hơn tần số của tia tử ngoại.','Tần số tăng dần: hồng ngoại, ánh sáng nhìn thấy, tử ngoại.'],
    ['Trong chân không, ánh sáng này truyền với cùng tốc độ với tia X.','Trong chân không, ánh sáng này truyền chậm hơn tia X.','Mọi sóng điện từ truyền trong chân không với tốc độ c = 3·10⁸ m/s.'],
    ['Khi truyền từ chân không vào nước, tần số của ánh sáng này không đổi.','Khi truyền từ chân không vào nước, bước sóng của ánh sáng này không đổi.','Khi đổi môi trường, tần số không đổi; tốc độ giảm nên bước sóng giảm.']],k:()=>gan(3e8/(parseFloat(l.replace(',','.'))*1e-6),m*1e14)}}]
});
TA(11,{
  t1:['TH',r=>{const F=r.pick([100,120,60,75,150]),d=r.pick([30,45,60,90]);return{d:`Một trạm phát sóng vô tuyến có tần số ${F} MHz. Lấy tốc độ truyền sóng là 3·10${sup(8)} m/s.`,p:[
    ['Tính bước sóng của sóng do trạm phát ra.',[['λ = c/f',.25],[`λ = 3·10⁸/(${F}·10⁶) = ${so(300/F)} m`,.25]]],
    [`Tính thời gian để sóng truyền từ trạm đến máy thu cách trạm ${d} km.`,[['t = s/c',.25],[`t = ${d}·10³/(3·10⁸) = ${so(d/300)}·10⁻³ s = ${so(d/300)} ms`,.25]]]]}}],
  t2:['VD',r=>{const t1=r.pick([.4,.5,.6]),d=r.pick([.02,.04]),dt=r.pick([10,20]),v=150*d/dt*1000;return{d:`Một trạm ra đa phát xung sóng vô tuyến về phía một máy bay đang bay thẳng về phía trạm. Lần thứ nhất, tín hiệu phản xạ trở về sau ${so(t1)} ms; lần thứ hai, sau lần thứ nhất ${dt} s, tín hiệu trở về sau ${so(t1-d)} ms. Lấy ${I('c')} = 3·10${sup(8)} m/s.`,p:[
    ['Tính khoảng cách từ máy bay đến trạm ra đa ở hai lần đo.',[[`d₁ = ct₁/2 = 3·10⁸·${so(t1)}·10⁻³/2 = ${so(150*t1)} km`,.25],[`d₂ = ct₂/2 = 3·10⁸·${so(t1-d)}·10⁻³/2 = ${so(150*(t1-d))} km`,.25]]],
    ['Tính tốc độ trung bình của máy bay giữa hai lần đo.',[[`Quãng đường bay: ${so(150*t1)} − ${so(150*(t1-d))} = ${so(150*d)} km = ${so(150000*d)} m`,.25],[`v = ${so(150000*d)}/${dt} = ${so(v)} m/s`,.25]]]]}}]
});

/* ---------------- Bài 12. Giao thoa sóng ---------------- */
LT(12,'lt','NB','hiện tượng giao thoa sóng',[
  ['Hai nguồn kết hợp là hai nguồn dao động cùng phương, cùng tần số và có độ lệch pha không đổi theo thời gian.','Hai nguồn kết hợp là hai nguồn chỉ cần có cùng biên độ.','Điều kiện: cùng phương, cùng tần số, độ lệch pha không đổi theo thời gian.'],
  ['Hiện tượng giao thoa xảy ra khi hai sóng kết hợp gặp nhau.','Hiện tượng giao thoa xảy ra với hai sóng bất kì gặp nhau.','Chỉ hai sóng do hai nguồn kết hợp phát ra mới tạo được hình ảnh giao thoa ổn định.'],
  ['Tại điểm hai sóng tới cùng pha, chúng tăng cường nhau.','Tại điểm hai sóng tới cùng pha, chúng làm yếu nhau.','Hai sóng cùng pha gặp nhau cho biên độ cực đại.'],
  ['Tại điểm hai sóng tới ngược pha, chúng làm yếu nhau.','Tại điểm hai sóng tới ngược pha, chúng tăng cường nhau.','Hai sóng ngược pha gặp nhau cho biên độ cực tiểu.'],
  ['Trong giao thoa ánh sáng đơn sắc, vân sáng là nơi hai sóng ánh sáng gặp nhau tăng cường lẫn nhau.','Trong giao thoa ánh sáng đơn sắc, vân tối là nơi không có sóng ánh sáng truyền tới.','Vân tối là nơi hai sóng ánh sáng tới ngược pha, làm yếu nhau; vân sáng là nơi hai sóng cùng pha.'],
  ['Hiện tượng giao thoa là bằng chứng cho thấy ánh sáng có tính chất sóng.','Hiện tượng giao thoa là bằng chứng cho thấy ánh sáng truyền thẳng.','Giao thoa là hiện tượng đặc trưng của sóng.']]);
HD(12,{
  cd:['NB',`Trên mặt nước có hai nguồn kết hợp cùng pha, bước sóng ${LA}. Điểm M cách hai nguồn các khoảng ${d_}${sub(1)}, ${d_}${sub(2)} dao động với biên độ cực đại khi`,`${d_}${sub(2)} − ${d_}${sub(1)} = ${K_}${LA} (${K_} = 0, ±1, ±2,…).`,[`${d_}${sub(2)} − ${d_}${sub(1)} = (${K_} + ${fr('1','2')})${LA} (${K_} = 0, ±1, ±2,…).`,`${d_}${sub(2)} − ${d_}${sub(1)} = ${K_}${fr(LA,'2')} (${K_} = 0, ±1, ±2,…).`,`${d_}${sub(2)} + ${d_}${sub(1)} = ${K_}${LA} (${K_} = 0, ±1, ±2,…).`],'Biên độ cực đại khi hai sóng tới cùng pha: hiệu đường đi bằng số nguyên lần bước sóng.'],
  ctt:['NB',`Trên mặt nước có hai nguồn kết hợp cùng pha, bước sóng ${LA}. Điểm M cách hai nguồn các khoảng ${d_}${sub(1)}, ${d_}${sub(2)} dao động với biên độ cực tiểu khi`,`${d_}${sub(2)} − ${d_}${sub(1)} = (${K_} + ${fr('1','2')})${LA} (${K_} = 0, ±1, ±2,…).`,[`${d_}${sub(2)} − ${d_}${sub(1)} = ${K_}${LA} (${K_} = 0, ±1, ±2,…).`,`${d_}${sub(2)} − ${d_}${sub(1)} = ${K_}${fr(LA,'2')} (${K_} = 0, ±1, ±2,…).`,`${d_}${sub(2)} + ${d_}${sub(1)} = (${K_} + ${fr('1','2')})${LA} (${K_} = 0, ±1, ±2,…).`],'Biên độ cực tiểu khi hai sóng tới ngược pha: hiệu đường đi bằng số bán nguyên lần bước sóng.'],
  kv:['NB',`Trong thí nghiệm Young về giao thoa ánh sáng đơn sắc, khoảng cách giữa hai khe là ${a_}, khoảng cách từ hai khe đến màn là ${D_}, bước sóng ánh sáng là ${LA}. Khoảng vân ${i_} được tính bằng công thức`,`${i_} = ${fr(LA+D_,a_)}.`,[`${i_} = ${fr(LA+a_,D_)}.`,`${i_} = ${fr(a_+D_,LA)}.`,`${i_} = ${fr(D_,LA+a_)}.`,`${i_} = ${fr(LA,a_+D_)}.`],'Khoảng vân là khoảng cách giữa hai vân sáng (hoặc hai vân tối) liên tiếp: i = λD/a.'],
  tn:['TH','Hai loa giống nhau nối vào cùng một máy phát âm, đặt cách nhau vài mét. Một người đi song song với đường nối hai loa nghe thấy âm lúc to lúc nhỏ xen kẽ nhau. Đó là do','giao thoa của hai sóng âm.',['cộng hưởng âm.','sự phản xạ của sóng âm.','sóng dừng trong không khí.','dao động tắt dần của màng loa.'],'Hai loa là hai nguồn kết hợp; ở nơi hai sóng tới cùng pha âm to, nơi ngược pha âm nhỏ.']
});
NX(12,{
  M:['TH',r=>{const L=r.pick([2,3,4,5,6]),k=r.pick([0.5,1,1.5,2,2.5,3]),d1=r.int(8,15),d2=d1+k*L,D=k%1===0;const T1=n=>`cực đại vì ${d_}${sub(2)} − ${d_}${sub(1)} = ${so(n)}${LA}.`,T2=n=>`cực tiểu vì ${d_}${sub(2)} − ${d_}${sub(1)} = ${so(n)}${LA}.`;return{q:`Hai nguồn kết hợp cùng pha trên mặt nước tạo ra sóng có bước sóng ${L} cm. Điểm M cách hai nguồn lần lượt ${d_}${sub(1)} = ${d1} cm và ${d_}${sub(2)} = ${so(d2)} cm. Biên độ dao động tại M`,a:(D?T1:T2)(k),w:[(D?T2:T1)(k),T2(k+1).replace(so(k+1),so(D?k+.5:k+1)),T1(D?k+1:k+.5)],s:`d₂ − d₁ = ${so(k*L)} cm = ${so(k)}λ: ${D?'số nguyên lần bước sóng nên biên độ cực đại':'số bán nguyên lần bước sóng nên biên độ cực tiểu'}.`}}],
  doi:['VD',r=>{const n=r.pick([2,3,4]),[a,b]=r.pick([[`tăng khoảng cách từ hai khe đến màn lên ${n} lần, giữ nguyên các đại lượng khác`,1],[`tăng khoảng cách giữa hai khe lên ${n} lần, giữ nguyên các đại lượng khác`,0]]);return{q:`Trong thí nghiệm Young về giao thoa ánh sáng đơn sắc, nếu ${a} thì khoảng vân`,a:b?`tăng ${n} lần.`:`giảm ${n} lần.`,w:[b?`giảm ${n} lần.`:`tăng ${n} lần.`,'không đổi.',`tăng ${n*n} lần.`],s:`i = λD/a nên ${b?`D tăng ${n} lần thì i tăng ${n} lần`:`a tăng ${n} lần thì i giảm ${n} lần`}.`}}]
});
/* [a (mm), D (m), λ (μm), i (mm)] cho kết quả đẹp */
const YOUNG=[[1,2,.6,1.2],[1,2,.5,1],[2,2,.6,.6],[.5,1,.6,1.2],[1,1.5,.6,.9],[.5,1.5,.5,1.5],[1,2,.75,1.5],[1,1,.5,.5],[2,2,.5,.5],[.8,1.6,.6,1.2],[.6,1.2,.6,1.2],[1,2,.55,1.1],[1.5,3,.6,1.2],[.5,1,.7,1.4],[2,3,.6,.9],[.6,1.8,.5,1.5]];
const deY=(a,D,l)=>`Trong thí nghiệm Young về giao thoa ánh sáng đơn sắc, khoảng cách giữa hai khe là ${so(a)} mm, khoảng cách từ hai khe đến màn là ${so(D)} m${l?`, bước sóng ánh sáng là ${so(l)} μm`:''}.`;
BT(12,{
  i:['TH',r=>{const [a,D,l,i]=r.pick(YOUNG);return{d:deY(a,D,l),h:'khoảng vân trên màn',a:i,u:'mm',w:[i/2,2*i,l*a/D,a*D/l],s:`i = λD/a = ${so(l)}·10⁻⁶·${so(D)}/(${so(a)}·10⁻³) = ${so(i)}·10⁻³ m = ${so(i)} mm.`,k:()=>gan(l*D/a,i)}}],
  lam:['TH',r=>{const [a,D,l,i]=r.pick(YOUNG);return{d:`${deY(a,D)} Khoảng vân đo được trên màn là ${so(i)} mm.`,h:'bước sóng của ánh sáng',a:l,u:'μm',w:[l/2,l+.1,l-.1,2*l],s:`λ = ia/D = ${so(i)}·10⁻³·${so(a)}·10⁻³/${so(D)} = ${so(l)}·10⁻⁶ m = ${so(l)} μm.`}}],
  nv:['TH',r=>{const n=r.int(5,11),i=r.pick([.5,.6,.8,1,1.2,1.5]);return{d:`Trong thí nghiệm Young về giao thoa ánh sáng đơn sắc, khoảng cách giữa ${n} vân sáng liên tiếp trên màn là ${so((n-1)*i)} mm.`,h:'khoảng vân',a:i,u:'mm',w:[(n-1)*i/n,2*i,i/2,(n-1)*i/(n+1)],s:`${n} vân sáng liên tiếp cách nhau ${n-1} khoảng vân nên i = ${so((n-1)*i)}/${n-1} = ${so(i)} mm.`}}],
  vs:['VD',r=>{const [a,D,l,i]=r.pick(YOUNG),k=r.pick([2,3,4,5]);return{d:deY(a,D,l),h:`khoảng cách từ vân sáng trung tâm đến vân sáng bậc ${k}`,a:k*i,u:'mm',w:[(k-1)*i,(k+.5)*i,i,2*k*i],s:`i = λD/a = ${so(i)} mm; x = ki = ${k}·${so(i)} = ${so(k*i)} mm.`}}],
  vsm:['VD',r=>{const [a,D,l,i]=r.pick(YOUNG),k=r.pick([1,2,3]),m=k+r.pick([2,3,4]),c=r.pick([1,-1]);return{d:deY(a,D,l),h:`khoảng cách giữa vân sáng bậc ${k} và vân sáng bậc ${m} ở ${c>0?'cùng một phía':'hai phía'} so với vân sáng trung tâm`,a:(m-c*k)*i,u:'mm',w:[(m+c*k)*i,m*i,(m-c*k+1)*i],s:`i = λD/a = ${so(i)} mm; Δx = (${m} ${c>0?'−':'+'} ${k})i = ${m-c*k}·${so(i)} = ${so((m-c*k)*i)} mm.`}}],
  s12:['TH',r=>{const L=r.pick([1,1.2,1.5,2,2.4,3,4,5,6]);return{d:`Trong thí nghiệm giao thoa sóng nước với hai nguồn kết hợp cùng pha, trên đoạn thẳng nối hai nguồn, hai điểm dao động với biên độ cực đại liên tiếp cách nhau ${so(L/2)} cm.`,h:'bước sóng',a:L,u:'cm',w:[L/2,2*L,L/4],s:`Trên đoạn nối hai nguồn, hai cực đại liên tiếp cách nhau λ/2 = ${so(L/2)} cm nên λ = ${so(L)} cm.`}}],
  v:['VDC',r=>{const f=r.pick([10,15,20,25,40]),L=r.pick([1.5,2,3,4]),k=r.pick([2,3,4]),d1=r.int(10,20),d2=d1+k*L;return{d:`Trên mặt nước có hai nguồn kết hợp A, B dao động cùng pha với tần số ${f} Hz. Điểm M cách A và B lần lượt ${so(d2)} cm và ${d1} cm dao động với biên độ cực đại. Giữa M và đường trung trực của AB có ${k-1} dãy cực đại khác.`,h:'tốc độ truyền sóng trên mặt nước',a:L*f,u:'cm/s',w:[k*L*f/(k-1),k*L*f/(k+1),2*L*f],s:`Đường trung trực ứng với k = 0, giữa có ${k-1} dãy cực đại nên M thuộc cực đại bậc ${k}: d₁ − d₂ = ${so(k*L)} = ${k}λ, λ = ${so(L)} cm. v = λf = ${so(L*f)} cm/s.`}},'tln'],
  so:['VDC',r=>{const L=r.pick([2,3,4,1.5]),m=r.int(4,8),AB=m*L+r.pick([.4,.5,.8,1])*(L>1.6?1:.5);return{d:`Trên mặt nước có hai nguồn kết hợp A, B cách nhau ${so(AB)} cm, dao động cùng pha, tạo ra sóng có bước sóng ${so(L)} cm.`,h:'số điểm dao động với biên độ cực đại trên đoạn thẳng AB',nq:'Số điểm dao động với biên độ cực đại trên đoạn thẳng AB là',a:2*m+1,u:'',w:[2*m,2*m+2,2*m-1,2*m+3],s:`−AB &lt; kλ &lt; AB nên |k| &lt; ${so(AB)}/${so(L)} ≈ ${so(lam(AB/L,2))}: k = 0; ±1;…; ±${m}. Có 2·${m} + 1 = ${2*m+1} điểm.`,k:()=>Math.floor(AB/L)===m}},'tln'],
  svs:['VDC',r=>{const [a,D,l,i]=r.pick(YOUNG),m=r.int(4,8),W=lam(2*(m+r.pick([.2,.3,.4]))*i,2);return{d:`${deY(a,D,l)} Vùng giao thoa trên màn rộng ${so(W)} mm, vân sáng trung tâm ở chính giữa.`,h:'số vân sáng quan sát được trong vùng giao thoa',nq:'Số vân sáng quan sát được trong vùng giao thoa là',a:2*m+1,u:'',w:[2*m,2*m+2,m,2*m-1],s:`i = λD/a = ${so(i)} mm. Nửa vùng giao thoa chứa ${so(W/2)}/${so(i)} ≈ ${so(lam(W/2/i,1))} khoảng vân nên k = 0; ±1;…; ±${m}. Có ${2*m+1} vân sáng.`,k:()=>Math.floor(W/2/i+1e-9)===m}},'tln']
});
DB(12,{
  d1:['TH',r=>{const [a,D,l,i]=r.pick(YOUNG),k=r.pick([2,3,4]);return{d:deY(a,D,l),i:[
    [`Khoảng vân trên màn là ${so(i)} mm.`,`Khoảng vân trên màn là ${so(2*i)} mm.`,`i = λD/a = ${so(l)}·10⁻⁶·${so(D)}/(${so(a)}·10⁻³) m = ${so(i)} mm.`],
    ['Vân chính giữa trên màn là vân sáng.','Vân chính giữa trên màn là vân tối.','Tại vân chính giữa, hiệu đường đi bằng 0 nên hai sóng tới cùng pha.'],
    [`Vân sáng bậc ${k} cách vân sáng trung tâm ${so(k*i)} mm.`,`Vân sáng bậc ${k} cách vân sáng trung tâm ${so((k+.5)*i)} mm.`,`x = ki = ${k}·${so(i)} = ${so(k*i)} mm.`],
    ['Nếu dịch màn ra xa hai khe thì khoảng vân tăng.','Nếu dịch màn ra xa hai khe thì khoảng vân giảm.','i = λD/a, D tăng nên i tăng.']]}}],
  d2:['VD',r=>{const f=r.pick([10,20,25,50]),L=r.pick([2,3,4]),k=r.pick([2,3]),d1=r.int(8,14);return{d:`Trên mặt nước có hai nguồn kết hợp A, B dao động cùng pha với tần số ${f} Hz, tốc độ truyền sóng là ${L*f} cm/s.`,i:[
    [`Bước sóng là ${L} cm.`,`Bước sóng là ${2*L} cm.`,`λ = v/f = ${L*f}/${f} = ${L} cm.`],
    ['Các điểm trên đường trung trực của AB dao động với biên độ cực đại.','Các điểm trên đường trung trực của AB dao động với biên độ cực tiểu.','Trên đường trung trực d₁ = d₂ nên hiệu đường đi bằng 0: cực đại.'],
    [`Điểm M có MA = ${d1} cm, MB = ${d1+k*L} cm dao động với biên độ cực đại.`,`Điểm M có MA = ${d1} cm, MB = ${d1+k*L} cm dao động với biên độ cực tiểu.`,`MB − MA = ${k*L} cm = ${k}λ nên M là cực đại.`],
    [`Trên đoạn AB, hai điểm dao động với biên độ cực đại liên tiếp cách nhau ${so(L/2)} cm.`,`Trên đoạn AB, hai điểm dao động với biên độ cực đại liên tiếp cách nhau ${L} cm.`,`Khoảng cách đó bằng λ/2 = ${so(L/2)} cm.`]]}}]
});
TA(12,{
  t1:['TH',r=>{const [a,D,l,i]=r.pick(YOUNG),k=r.pick([3,4,5]);return{d:deY(a,D,l),p:[
    ['Tính khoảng vân.',[['i = λD/a',.25],[`i = ${so(l)}·10⁻⁶·${so(D)}/(${so(a)}·10⁻³) = ${so(i)}·10⁻³ m = ${so(i)} mm`,.25]]],
    [`Tính khoảng cách từ vân sáng trung tâm đến vân sáng bậc ${k} và khoảng cách giữa hai vân sáng bậc ${k} ở hai phía vân trung tâm.`,[[`x = ki = ${k}·${so(i)} = ${so(k*i)} mm`,.25],[`Δx = 2x = ${so(2*k*i)} mm`,.25]]]]}}],
  t2:['VD',r=>{const f=r.pick([10,15,20,25]),L=r.pick([2,3,4]),k=r.pick([1.5,2,2.5,3]),d1=r.int(9,16),n=r.pick([5,6,7]);return{d:`Trong thí nghiệm giao thoa sóng nước, hai nguồn kết hợp A, B dao động cùng pha với tần số ${f} Hz. Trên đoạn AB, khoảng cách giữa ${n} điểm dao động với biên độ cực đại liên tiếp là ${so((n-1)*L/2)} cm.`,p:[
    ['Tính bước sóng và tốc độ truyền sóng trên mặt nước.',[[`Hai cực đại liên tiếp cách nhau λ/2: λ/2 = ${so((n-1)*L/2)}/${n-1} = ${so(L/2)} cm, λ = ${L} cm`,.25],[`v = λf = ${L}·${f} = ${L*f} cm/s`,.25]]],
    [`Điểm M trên mặt nước có MA = ${d1} cm, MB = ${so(d1+k*L)} cm dao động với biên độ cực đại hay cực tiểu? Vì sao?`,[[`MB − MA = ${so(k*L)} cm = ${so(k)}λ`,.25],[k%1?'Hiệu đường đi bằng số bán nguyên lần bước sóng nên M dao động với biên độ cực tiểu':'Hiệu đường đi bằng số nguyên lần bước sóng nên M dao động với biên độ cực đại',.25]]]]}}],
  t3:['VDC',r=>{const f=r.pick([10,20,25]),L=r.pick([2,3,4]),m=r.int(4,7),AB=m*L+(L>2?1.2:.4)*r.pick([1,.5]);return{d:`Trên mặt nước có hai nguồn A, B cách nhau ${so(AB)} cm, dao động cùng pha với tần số ${f} Hz. Tốc độ truyền sóng trên mặt nước là ${L*f} cm/s.`,p:[
    ['Tính số điểm dao động với biên độ cực đại trên đoạn AB.',[[`λ = v/f = ${L} cm; điều kiện: −AB &lt; kλ &lt; AB, tức |k| &lt; ${so(lam(AB/L,2))}`,.25],[`k = 0; ±1;…; ±${m}: có ${2*m+1} điểm cực đại`,.25]]],
    ['Tính số điểm dao động với biên độ cực tiểu trên đoạn AB.',[['Điều kiện: −AB &lt; (k + 0,5)λ &lt; AB',.25],(()=>{let c=0;for(let k=-50;k<50;k++)if(Math.abs((k+.5)*L)<AB)c++;return[`Số giá trị nguyên của k thoả mãn là ${c}: có ${c} điểm cực tiểu`,.25]})()]]],k:()=>Math.floor(AB/L)===m&&AB/L!==m}}]
});

/* ---------------- Bài 13. Sóng dừng ---------------- */
LT(13,'lt','NB','sóng dừng',[
  ['Sóng dừng là sóng có các nút và các bụng cố định trong không gian.','Sóng dừng là sóng có các nút và các bụng di chuyển theo phương truyền sóng.','Sóng tới và sóng phản xạ giao thoa tạo ra nút, bụng ở những vị trí cố định.'],
  ['Khoảng cách giữa hai nút sóng liên tiếp bằng nửa bước sóng.','Khoảng cách giữa hai nút sóng liên tiếp bằng một bước sóng.','Hai nút (hoặc hai bụng) liên tiếp cách nhau λ/2.'],
  ['Khoảng cách từ một nút đến bụng gần nó nhất bằng một phần tư bước sóng.','Khoảng cách từ một nút đến bụng gần nó nhất bằng nửa bước sóng.','Nút và bụng liên tiếp cách nhau λ/4.'],
  ['Khi phản xạ ở đầu cố định, sóng phản xạ ngược pha với sóng tới tại điểm phản xạ.','Khi phản xạ ở đầu cố định, sóng phản xạ cùng pha với sóng tới tại điểm phản xạ.','Ở đầu cố định, sóng tới và sóng phản xạ ngược pha nên triệt tiêu nhau: đó là nút.'],
  ['Khi phản xạ ở đầu tự do, sóng phản xạ cùng pha với sóng tới tại điểm phản xạ.','Khi phản xạ ở đầu tự do, sóng phản xạ ngược pha với sóng tới tại điểm phản xạ.','Ở đầu tự do, hai sóng cùng pha nên tăng cường nhau: đó là bụng.'],
  ['Các phần tử tại nút sóng luôn đứng yên.','Các phần tử tại nút sóng dao động với biên độ cực đại.','Tại nút, hai sóng ngược pha triệt tiêu nhau; tại bụng, biên độ cực đại.'],
  ['Sóng dừng là kết quả giao thoa của sóng tới và sóng phản xạ.','Sóng dừng là kết quả của sự tắt dần của sóng tới.','Sóng tới và sóng phản xạ là hai sóng kết hợp, giao thoa với nhau tạo ra sóng dừng.']]);
HD(13,{
  h2:['NB',`Điều kiện để có sóng dừng trên sợi dây chiều dài ${I('L')} có hai đầu cố định là (${I('n')} = 1, 2, 3,…)`,`${I('L')} = ${I('n')}${fr(LA,'2')}.`,[`${I('L')} = ${I('n')}${LA}.`,`${I('L')} = ${I('n')}${fr(LA,'4')}.`,`${I('L')} = (2${I('n')} + 1)${fr(LA,'4')}.`],'Hai đầu là hai nút nên chiều dài dây bằng số nguyên lần nửa bước sóng.'],
  h1:['NB',`Điều kiện để có sóng dừng trên sợi dây chiều dài ${I('L')} có một đầu cố định, một đầu tự do là (${I('n')} = 0, 1, 2,…)`,`${I('L')} = (2${I('n')} + 1)${fr(LA,'4')}.`,[`${I('L')} = ${I('n')}${fr(LA,'2')}.`,`${I('L')} = ${I('n')}${LA}.`,`${I('L')} = (2${I('n')} + 1)${fr(LA,'2')}.`],'Đầu cố định là nút, đầu tự do là bụng nên chiều dài dây bằng số lẻ lần λ/4.'],
  dan:['TH','Khi gảy dây đàn ghita, trên dây có sóng dừng. Hai đầu dây luôn là','hai nút sóng.',['hai bụng sóng.','một nút và một bụng.','hai điểm dao động với biên độ lớn nhất.'],'Dây đàn có hai đầu cố định nên hai đầu là hai nút.']
});
NX(13,{
  dem:['TH',r=>{const n=r.int(2,6);return{q:`Trên sợi dây hai đầu cố định có sóng dừng như hình dưới.${hinhSD(n)}Số nút và số bụng sóng trên dây (kể cả hai đầu dây) lần lượt là`,a:`${n+1} và ${n}.`,w:[`${n} và ${n+1}.`,`${n} và ${n}.`,`${n+1} và ${n+1}.`,`${n+2} và ${n+1}.`],s:`Trên dây có ${n} bó sóng, mỗi bó có một bụng nên có ${n} bụng và ${n+1} nút.`}}],
  sl:['VD',r=>{const L=r.pick([60,90,120,150,180]),n=r.pick([2,3,4,5,6]);return{q:`Trên sợi dây dài ${L} cm, hai đầu cố định có sóng dừng như hình dưới.${hinhSD(n)}Khoảng cách từ một nút đến bụng gần nó nhất là`,a:`${so(L/n/2)} cm.`,w:[`${so(L/n)} cm.`,`${so(2*L/n)} cm.`,`${so(L/n/4)} cm.`],s:`λ/2 = ${L}/${n} = ${so(L/n)} cm nên khoảng cách nút – bụng gần nhất là λ/4 = ${so(L/n/2)} cm.`}}]
});
BT(13,{
  lam:['TH',r=>{const n=r.int(2,6),h=r.pick([10,15,20,25,30]);return{d:`Trên sợi dây dài ${n*h} cm, hai đầu cố định có sóng dừng với ${n} bụng sóng.`,h:'bước sóng trên dây',a:2*h,u:'cm',w:[h,4*h,n*h*2/(n+1),n*h/2],s:`L = nλ/2 với n = ${n}: λ = 2L/n = 2·${n*h}/${n} = ${2*h} cm.`}}],
  v:['VD',r=>{const n=r.int(2,6),h=r.pick([10,15,20,25,30]),f=r.pick([20,40,50,60,100]);return{d:`Sợi dây dài ${so(n*h/100)} m, hai đầu cố định, dao động với tần số ${f} Hz thì trên dây có sóng dừng với ${n} bụng sóng.`,h:'tốc độ truyền sóng trên dây',a:2*h*f/100,u:'m/s',w:[h*f/100,4*h*f/100,2*n*h*f/(n+1)/100],s:`λ = 2L/n = ${so(2*h/100)} m; v = λf = ${so(2*h/100)}·${f} = ${so(2*h*f/100)} m/s.`}}],
  bung:['VD',r=>{const n=r.int(2,7),l2=r.pick([.2,.25,.3,.4]),L=lam(n*l2,2),f=r.pick([20,25,40,50,100]),v=2*l2*f;return{d:`Sợi dây dài ${so(L)} m, hai đầu cố định, dao động với tần số ${f} Hz, tốc độ truyền sóng trên dây là ${so(v)} m/s.`,h:'số bụng sóng trên dây',nq:'Số bụng sóng trên dây là',a:n,u:'',w:[n+1,n-1,2*n,n+2],s:`λ = v/f = ${so(v)}/${f} = ${so(v/f)} m; L = nλ/2 nên n = 2·${so(L)}/${so(v/f)} = ${n}.`,k:()=>gan(2*L/(v/f),n)}}],
  hinh:['TH',r=>{const n=r.int(2,6),h=r.pick([10,15,20,25,30]);return{d:`Trên sợi dây dài ${n*h} cm, hai đầu cố định có sóng dừng như hình dưới.${hinhSD(n)}`,h:'bước sóng trên dây',a:2*h,u:'cm',w:[h,4*h,n*h],s:`Trên dây có ${n} bó sóng nên ${n*h} = ${n}λ/2, λ = ${2*h} cm.`}}],
  td:['VD',r=>{const n=r.int(1,4),q=r.pick([5,10,15,20]);return{d:`Một sợi dây dài ${(2*n+1)*q} cm có một đầu cố định, một đầu tự do. Trên dây có sóng dừng với ${n+1} nút sóng (kể cả đầu cố định).`,h:'bước sóng trên dây',a:4*q,u:'cm',w:[2*q,2*(2*n+1)*q/(n+1),8*q],s:`${n+1} nút ứng với n = ${n}: L = (2·${n} + 1)λ/4 = ${2*n+1}λ/4 nên λ = 4·${(2*n+1)*q}/${2*n+1} = ${4*q} cm.`}}],
  nn:['NB',r=>{const L=r.pick([20,24,30,40,50,60,80]);return{d:`Trên một sợi dây đang có sóng dừng với bước sóng ${L} cm.`,h:'khoảng cách giữa hai nút sóng liên tiếp',a:L/2,u:'cm',w:[L,L/4,2*L],s:`Hai nút liên tiếp cách nhau λ/2 = ${L}/2 = ${so(L/2)} cm.`}}],
  fmin:['VDC',r=>{const f1=r.pick([10,15,20,25,30]),k=r.int(2,5);return{d:`Trên sợi dây hai đầu cố định, khi tần số là ${k*f1} Hz thì có sóng dừng. Tăng dần tần số, đến ${(k+1)*f1} Hz thì trên dây lại có sóng dừng; giữa hai giá trị này không có tần số nào khác tạo được sóng dừng. Tốc độ truyền sóng không đổi.`,h:'tần số nhỏ nhất tạo được sóng dừng trên dây',a:f1,u:'Hz',w:[f1/2,2*f1,k*f1/2],s:`f = nv/(2L) nên hai tần số liên tiếp hơn kém nhau v/(2L) = f<sub>min</sub> = ${(k+1)*f1} − ${k*f1} = ${f1} Hz.`}}]
});
DB(13,{
  d1:['TH',r=>{const n=r.int(3,6),h=r.pick([10,15,20,25]),f=r.pick([20,40,50,100]);return{d:`Sợi dây dài ${n*h} cm, hai đầu cố định, dao động với tần số ${f} Hz. Trên dây có sóng dừng như hình dưới.${hinhSD(n)}`,i:[
    [`Trên dây có ${n} bụng sóng.`,`Trên dây có ${n+1} bụng sóng.`,`Trên hình có ${n} bó sóng, mỗi bó có một bụng.`],
    [`Bước sóng trên dây là ${2*h} cm.`,`Bước sóng trên dây là ${h} cm.`,`L = ${n}λ/2 nên λ = 2·${n*h}/${n} = ${2*h} cm.`],
    [`Tốc độ truyền sóng trên dây là ${so(2*h*f/100)} m/s.`,`Tốc độ truyền sóng trên dây là ${so(h*f/100)} m/s.`,`v = λf = ${so(2*h/100)}·${f} = ${so(2*h*f/100)} m/s.`],
    [`Khoảng cách giữa hai bụng sóng liên tiếp là ${h} cm.`,`Khoảng cách giữa hai bụng sóng liên tiếp là ${2*h} cm.`,`Hai bụng liên tiếp cách nhau λ/2 = ${h} cm.`]]}}],
  d2:['VD',r=>{const L=r.pick([60,80,100,120]),n=r.pick([2,3,4]),v=r.pick([12,24,30,36,48])*(L===80||L===100?5/3*.6:1);const f1=v*100/(2*L);return{d:`Sợi dây dài ${L} cm căng ngang, hai đầu cố định, tốc độ truyền sóng trên dây là ${so(v)} m/s.`,i:[
    ['Khi có sóng dừng, hai đầu dây là hai nút sóng.','Khi có sóng dừng, hai đầu dây là hai bụng sóng.','Hai đầu cố định nên luôn là nút.'],
    [`Tần số nhỏ nhất để có sóng dừng trên dây là ${so(f1)} Hz.`,`Tần số nhỏ nhất để có sóng dừng trên dây là ${so(2*f1)} Hz.`,`f<sub>min</sub> = v/(2L) = ${so(v)}/(2·${so(L/100)}) = ${so(f1)} Hz.`],
    [`Khi tần số là ${so(n*f1)} Hz thì trên dây có ${n} bụng sóng.`,`Khi tần số là ${so(n*f1)} Hz thì trên dây có ${n+1} bụng sóng.`,`n = f/f<sub>min</sub> = ${n} nên có ${n} bụng.`],
    [`Khi tần số là ${so((n+.5)*f1)} Hz thì trên dây không có sóng dừng.`,`Khi tần số là ${so((n+.5)*f1)} Hz thì trên dây có sóng dừng.`,`${so((n+.5)*f1)} Hz không phải là số nguyên lần f<sub>min</sub> = ${so(f1)} Hz.`]]}}]
});
TA(13,{
  t1:['TH',r=>{const n=r.int(3,6),h=r.pick([10,15,20,25,30]),f=r.pick([20,40,50,100]);return{d:`Sợi dây dài ${so(n*h/100)} m có hai đầu cố định, dao động với tần số ${f} Hz. Trên dây có sóng dừng với ${n+1} nút sóng (kể cả hai đầu dây).`,p:[
    ['Tính bước sóng trên dây.',[[`${n+1} nút ứng với ${n} bó sóng: L = ${n}λ/2`,.25],[`λ = 2·${so(n*h/100)}/${n} = ${so(2*h/100)} m`,.25]]],
    ['Tính tốc độ truyền sóng trên dây và khoảng cách từ một nút đến bụng gần nhất.',[[`v = λf = ${so(2*h/100)}·${f} = ${so(2*h*f/100)} m/s`,.25],[`Khoảng cách nút – bụng gần nhất: λ/4 = ${so(h/2)} cm`,.25]]]]}}],
  t2:['VD',r=>{const L=r.pick([60,75,90,120]),n=r.pick([2,3]),f1=r.pick([10,20,25]),v=2*L*f1/100,m=n+r.pick([1,2]);return{d:`Sợi dây dài ${L} cm có hai đầu cố định. Khi dây dao động với tần số ${n*f1} Hz thì trên dây có sóng dừng với ${n} bụng sóng. Tốc độ truyền sóng trên dây không đổi.`,p:[
    ['Tính tốc độ truyền sóng trên dây.',[[`λ = 2L/n = 2·${L}/${n} = ${so(2*L/n)} cm`,.25],[`v = λf = ${so(2*L/n/100)}·${n*f1} = ${so(v)} m/s`,.25]]],
    [`Để trên dây có ${m} bụng sóng thì tần số phải bằng bao nhiêu?`,[[`L = nλ/2 = nv/(2f) nên f = nv/(2L), f tỉ lệ với số bụng`,.25],[`f = ${m}·${so(v)}/(2·${so(L/100)}) = ${m*f1} Hz`,.25]]]]}}]
});

/* ---------------- Bài 14. Bài tập về sóng ---------------- */
BT(14,{
  lp:['VD',r=>{const f=r.pick([10,20,25,40,50]),[L,d,g]=r.pick([[8,2,90],[12,3,90],[12,4,120],[12,2,60],[16,4,90],[16,2,45],[20,5,90],[8,3,135],[24,4,60],[24,8,120],[24,3,45],[24,2,30]]);return{d:`Một sóng cơ có tần số ${f} Hz truyền trên mặt nước với tốc độ ${so(L*f/100)} m/s.`,h:`độ lệch pha giữa hai điểm trên cùng một phương truyền sóng cách nhau ${d} cm`,a:g,u:'°',w:[g/2,2*g,180],s:`λ = v/f = ${L} cm; Δφ = 360°·d/λ = 360°·${d}/${L} = ${g}°.`,k:()=>gan(360*d/L,g)}}],
  gan2:['VD',r=>{const f=r.pick([10,20,25,50]),L=r.pick([4,6,8,10,12,16]),c=r.pick([['cùng pha',1],['ngược pha',.5],['vuông pha',.25]]);return{d:`Một sóng cơ có tần số ${f} Hz truyền trên sợi dây dài với tốc độ ${so(L*f/100)} m/s.`,h:`khoảng cách giữa hai điểm gần nhau nhất trên dây dao động ${c[0]}`,a:L*c[1],u:'cm',w:[L,L/2,L/4,2*L].filter(x=>x!==L*c[1]),s:`λ = v/f = ${L} cm. Hai điểm gần nhau nhất dao động ${c[0]} cách nhau ${c[1]===1?'λ':c[1]===.5?'λ/2':'λ/4'} = ${so(L*c[1])} cm.`}}],
  uM:['VDC',r=>{const A=r.pick([4,6,8,10]),T=r.pick([.4,.5,1,2]),[p,q,h]=r.pick([[1,4,0],[1,2,-1],[1,3,-.5],[1,6,.5],[2,3,-.5]]);return{d:`Một nguồn O dao động theo phương trình ${u_} = ${A}cos ${kpi(2/T)}${t_} (cm), ${t_} tính bằng s. Sóng truyền trên dây với bước sóng 60 cm, biên độ không đổi. Điểm M trên dây cách O ${so(60*p/q)} cm.`,h:`li độ của M tại thời điểm ${t_} = ${so(5*T)} s`,a:A*h,u:'cm',am:true,w:[A,-A,A/2,-A/2,0].filter(x=>x!==A*h),s:`u<sub>M</sub> = ${A}cos(2πt/T − 2πd/λ). Tại t = 5T: u<sub>M</sub> = ${A}cos(−${kpi(2*p/q)}) = ${so(A*h)} cm.`,k:()=>gan(A*cosPi(2*p/q)+100,A*h+100)}},'tln'],
  yk:['VD',r=>{const [a,D,l,i]=r.pick(YOUNG),k=r.pick([3,4,5,6]);return{d:`${deY(a,D)} Khoảng cách từ vân sáng trung tâm đến vân sáng bậc ${k} là ${so(k*i)} mm.`,h:'bước sóng của ánh sáng',a:l,u:'μm',w:[l/2,l+.1,l-.1,l+.05],s:`i = ${so(k*i)}/${k} = ${so(i)} mm; λ = ia/D = ${so(i)}·10⁻³·${so(a)}·10⁻³/${so(D)} m = ${so(l)} μm.`}}],
  dich:['VDC',r=>{const [a,D,l,i]=r.pick(YOUNG.filter(y=>y[1]>=1.5)),e=r.pick([.5,.25,1]),i2=l*(D+e)/a;return{d:`${deY(a,D)} Khoảng vân đo được là ${so(i)} mm. Dịch màn ra xa hai khe thêm ${so(e*100)} cm.`,h:'khoảng vân khi đó',a:i2,tr:2,u:'mm',w:[l*(D-e)/a,2*i,i*1.5],s:`i tỉ lệ với D: i' = i·(D + ${so(e)})/D = ${so(i)}·${so(D+e)}/${so(D)} ${gan(lam(i2,2),i2)?'=':'≈'} ${so(lam(i2,2))} mm.`}}],
  day:['VD',r=>{const n=r.int(3,6),[v,f]=r.pick([[20,40],[20,50],[24,40],[24,60],[24,100],[30,50],[30,60],[30,100],[40,50],[40,100]]),L=n*v/(2*f)*100,X=lam(L,1);return{d:`Sợi dây hai đầu cố định dao động với tần số ${f} Hz, tốc độ truyền sóng trên dây là ${v} m/s. Trên dây có sóng dừng với ${n} bụng sóng.`,h:'chiều dài sợi dây',a:L,...(gan(X,L)?{}:{tr:1}),u:'cm',w:[2*L,L*(n+1)/n,L/2],s:`λ = v/f = ${v}/${f} ${gan(lam(v/f,3),v/f)?'=':'≈'} ${so(lam(v/f,3))} m; L = nλ/2 = ${n}·${v}/(2·${f}) ${gan(X,L)?'=':'≈'} ${so(X/100)} m = ${so(X)} cm.`}}],
  nn:['VDC',r=>{const n=r.int(3,7),T=r.pick([.02,.04,.05,.1]),b=r.pick([10,15,20,25,30]),L=n*b,v=2*b/T/100;return{d:`Sợi dây dài ${L} cm, hai đầu cố định có sóng dừng với ${n} bụng sóng. Khoảng thời gian giữa hai lần liên tiếp sợi dây duỗi thẳng là ${so(T/2)} s.`,h:'tốc độ truyền sóng trên dây',a:v,tr:2,u:'m/s',w:[v/2,2*v,4*v],s:`Hai lần liên tiếp dây duỗi thẳng cách nhau T/2 nên T = ${so(T)} s. λ = 2L/n = ${so(lam(2*L/n,2))} cm; v = λ/T ${gan(lam(v,2),v)?'=':'≈'} ${so(lam(v,2))} m/s.`}},'tln']
});
NX(14,{
  tdmt:['TH',r=>{const [a,b]=r.pick([['không khí','nước'],['không khí','thép']]);return{q:`Khi sóng âm truyền từ ${a} vào ${b} thì`,a:'tần số không đổi, bước sóng tăng.',w:['tần số không đổi, bước sóng giảm.','tần số tăng, bước sóng không đổi.','tần số và bước sóng đều không đổi.','tần số giảm, bước sóng tăng.'],s:`Tần số do nguồn quyết định nên không đổi; âm truyền trong ${b} nhanh hơn trong ${a} nên λ = v/f tăng.`}}],
  lk:['VD',r=>{const L=r.pick([20,40,60,80]),A=r.pick([2,3,4,5]),f=r.pick([5,10,20]);return{q:`Hình dưới là hình dạng của một sợi dây tại một thời điểm khi có sóng truyền qua với tần số ${f} Hz.${dtSong(A,L,1.5,1)}Tốc độ truyền sóng trên dây là`,a:`${so(L*f/100)} m/s.`,w:[`${so(L*f/200)} m/s.`,`${so(L*f/50)} m/s.`,`${so(L*f/400)} m/s.`],s:`Từ đồ thị λ = ${L} cm; v = λf = ${so(L/100)}·${f} = ${so(L*f/100)} m/s.`}}],
  vms:['VD',r=>{const A=r.pick([2,4,5]),L=r.pick([20,40,50]);const k=r.pick([10,20]);return{q:`Một sóng ngang có biên độ ${A} cm, tần số ${k/2} Hz, bước sóng ${L} cm truyền trên một sợi dây. Tốc độ dao động cực đại của một phần tử dây là`,a:`${kpi(A*k)} cm/s.`,w:[`${so(L*k/2)} cm/s.`,`${kpi(A*k/2)} cm/s.`,`${kpi(L*k)} cm/s.`],s:`Tốc độ dao động cực đại v<sub>max</sub> = ωA = 2πfA = ${kpi(A*k)} cm/s, khác với tốc độ truyền sóng λf = ${so(L*k/2)} cm/s.`}}]
});
DB(14,{
  d1:['VD',r=>{const A=r.pick([2,3,4,5]),L=r.pick([20,40,60,80]),f=r.pick([5,10,20,25]);return{d:`Hình dưới là hình dạng của một sợi dây dài tại một thời điểm khi có sóng ngang tần số ${f} Hz truyền từ trái sang phải.${dtSong(A,L,1.5,1)}`,i:[
    [`Bước sóng là ${L} cm.`,`Bước sóng là ${L/2} cm.`,`Đồ thị lặp lại sau mỗi khoảng ${L} cm.`],
    [`Tốc độ truyền sóng là ${so(L*f/100)} m/s.`,`Tốc độ truyền sóng là ${so(L*f/200)} m/s.`,`v = λf = ${so(L/100)}·${f} = ${so(L*f/100)} m/s.`],
    [`Phần tử tại ${X_} = ${so(L/4)} cm đang có li độ ${A} cm.`,`Phần tử tại ${X_} = ${so(L/4)} cm đang qua vị trí cân bằng.`,`Tại x = ${so(L/4)} cm là đỉnh sóng, u = ${A} cm.`],
    [`Phần tử tại ${X_} = 0 và phần tử tại ${X_} = ${so(L/2)} cm dao động ngược pha.`,`Phần tử tại ${X_} = 0 và phần tử tại ${X_} = ${so(L/2)} cm dao động cùng pha.`,'Hai điểm cách nhau λ/2 nên dao động ngược pha.']]}}],
  d2:['VD',r=>{const [a,D,l,i]=r.pick(YOUNG),k=r.pick([3,4,5]);return{d:`${deY(a,D)} Trên màn, khoảng cách giữa ${2*k+1} vân sáng liên tiếp là ${so(2*k*i)} mm.`,i:[
    [`Khoảng vân là ${so(i)} mm.`,`Khoảng vân là ${so(i/2)} mm.`,`${2*k+1} vân sáng liên tiếp cách nhau ${2*k} khoảng vân: i = ${so(2*k*i)}/${2*k} = ${so(i)} mm.`],
    [`Bước sóng ánh sáng là ${so(l)} μm.`,`Bước sóng ánh sáng là ${so(l/2)} μm.`,`λ = ia/D = ${so(i)}·${so(a)}/${so(D)}·10⁻⁶ m = ${so(l)} μm.`],
    [`Điểm M cách vân sáng trung tâm ${so(2.5*i)} mm là vị trí vân tối.`,`Điểm M cách vân sáng trung tâm ${so(2.5*i)} mm là vị trí vân sáng.`,`x = 2,5i, là số bán nguyên lần khoảng vân nên M là vân tối.`],
    ['Nếu thay bằng ánh sáng có bước sóng lớn hơn thì khoảng vân tăng.','Nếu thay bằng ánh sáng có bước sóng lớn hơn thì khoảng vân giảm.','i = λD/a nên λ tăng thì i tăng.']]}}]
});
TA(14,{
  t1:['VD',r=>{const A=r.pick([2,3,4,5]),f=r.pick([5,10,20]),L=r.pick([20,30,40,50]),x=L*r.pick([.25,.5,.75]);return{d:`Một nguồn O dao động theo phương trình ${u_} = ${A}cos ${kpi(2*f)}${t_} (cm), ${t_} tính bằng s. Sóng truyền trên một sợi dây dài với tốc độ ${so(L*f/100)} m/s, biên độ không đổi.`,p:[
    ['Tính tần số và bước sóng.',[[`f = ω/(2π) = ${kpi(2*f)}/(2π) = ${f} Hz`,.25],[`λ = v/f = ${so(L*f/100)}/${f} = ${so(L/100)} m = ${L} cm`,.25]]],
    [`Viết phương trình dao động của điểm M trên dây cách O ${so(x)} cm.`,[[`M trễ pha so với O: Δφ = 2πd/λ = ${kpi(2*x/L)}`,.25],[`u<sub>M</sub> = ${A}cos(${kpi(2*f)}t − ${kpi(2*x/L)}) (cm)`,.25]]]]}}],
  t2:['VDC',r=>{const [a,D,l,i]=r.pick(YOUNG),m=r.int(4,7),W=lam(2*(m+r.pick([.2,.3,.4]))*i,2);return{d:`${deY(a,D)} Khoảng cách giữa 6 vân sáng liên tiếp trên màn là ${so(5*i)} mm.`,p:[
    ['Tính khoảng vân và bước sóng của ánh sáng.',[[`i = ${so(5*i)}/5 = ${so(i)} mm`,.25],[`λ = ia/D = ${so(i)}·10⁻³·${so(a)}·10⁻³/${so(D)} = ${so(l)}·10⁻⁶ m = ${so(l)} μm`,.25]]],
    [`Vùng giao thoa rộng ${so(W)} mm, vân sáng trung tâm ở chính giữa. Tính số vân sáng trong vùng này.`,[[`|x| = |k|·${so(i)} ≤ ${so(W)}/2 nên |k| ≤ ${so(lam(W/2/i,1))}`,.25],[`k = 0; ±1;…; ±${m}: có ${2*m+1} vân sáng`,.25]]]],k:()=>Math.floor(W/2/i+1e-9)===m}}],
  t3:['VDC',r=>{const f1=r.pick([10,20,25]),k=r.int(2,4),L=r.pick([60,75,80,90,100,120]);return{d:`Một sợi dây dài ${L} cm có hai đầu cố định. Khi tăng dần tần số, hai giá trị tần số liên tiếp tạo ra sóng dừng trên dây là ${k*f1} Hz và ${(k+1)*f1} Hz. Tốc độ truyền sóng trên dây không đổi.`,p:[
    ['Tính tốc độ truyền sóng trên dây.',[[`f = nv/(2L) nên hai tần số liên tiếp hơn kém nhau v/(2L) = ${f1} Hz`,.25],[`v = 2L·${f1} = 2·${so(L/100)}·${f1} = ${so(2*L*f1/100)} m/s`,.25]]],
    [`Khi tần số là ${k*f1} Hz thì trên dây có bao nhiêu bụng sóng và bước sóng bằng bao nhiêu?`,[[`n = ${k*f1}/${f1} = ${k}: trên dây có ${k} bụng sóng`,.25],[`λ = 2L/n = 2·${L}/${k} ${gan(lam(2*L/k,1),2*L/k)?'=':'≈'} ${so(lam(2*L/k,1))} cm`,.25]]]]}}]
});

/* ---------------- Bài 15. Thực hành: Đo tốc độ truyền âm ---------------- */
LT(15,'tn','NB','thí nghiệm đo tốc độ truyền âm trong không khí bằng ống cộng hưởng',[
  ['Tốc độ truyền âm được tính theo công thức v = λf.','Tốc độ truyền âm được tính theo công thức v = f/λ.','Biết tần số của nguồn và đo được bước sóng thì tính v = λf.'],
  ['Khi cột không khí có cộng hưởng, âm nghe được to nhất.','Khi cột không khí có cộng hưởng, âm nghe được nhỏ nhất.','Khi có sóng dừng trong cột không khí, miệng ống gần đúng là bụng sóng nên âm nghe to nhất.'],
  ['Hai vị trí liên tiếp của pít-tông cho âm to nhất cách nhau nửa bước sóng.','Hai vị trí liên tiếp của pít-tông cho âm to nhất cách nhau một bước sóng.','Mặt pít-tông là nút sóng; hai nút liên tiếp cách nhau λ/2.'],
  ['Trong thí nghiệm, tần số của âm được đọc từ máy phát tần số.','Trong thí nghiệm, tần số của âm được đo bằng thước mét.','Loa nối với máy phát tần số nên tần số âm chính là tần số đã đặt trên máy.'],
  ['Cần đo nhiều lần rồi lấy giá trị trung bình để giảm sai số ngẫu nhiên.','Chỉ cần đo một lần vì tốc độ truyền âm là hằng số.','Việc xác định vị trí nghe âm to nhất có sai số nên phải đo nhiều lần.'],
  ['Trong lúc đo cần giữ yên lặng để xác định đúng vị trí âm nghe to nhất.','Trong lúc đo tiếng ồn xung quanh không ảnh hưởng đến kết quả.','Vị trí cộng hưởng được xác định bằng tai nên tiếng ồn làm tăng sai số.']]);
HD(15,{
  ct:['NB',`Trong thí nghiệm với ống cộng hưởng, hai vị trí liên tiếp của pít-tông cho âm nghe to nhất ứng với chiều dài cột không khí ${L_}${sub(1)} và ${L_}${sub(2)} (${L_}${sub(2)} > ${L_}${sub(1)}), tần số âm là ${F_}. Tốc độ truyền âm là`,`${V_} = 2(${L_}${sub(2)} − ${L_}${sub(1)})${F_}.`,[`${V_} = (${L_}${sub(2)} − ${L_}${sub(1)})${F_}.`,`${V_} = 4(${L_}${sub(2)} − ${L_}${sub(1)})${F_}.`,`${V_} = 2(${L_}${sub(2)} + ${L_}${sub(1)})${F_}.`,`${V_} = ${fr(`2(${L_}${sub(2)} − ${L_}${sub(1)})`,F_)}.`],'l₂ − l₁ = λ/2 nên λ = 2(l₂ − l₁) và v = λf.'],
  dc:['NB','Dụng cụ nào sau đây <b>không</b> cần dùng khi đo tốc độ truyền âm bằng ống cộng hưởng?','Nhiệt lượng kế.',['Loa điện động.','Máy phát tần số.','Ống trụ có pít-tông.','Thước đo chiều dài.'],'Thí nghiệm dùng loa nối với máy phát tần số, ống trụ có pít-tông và thước đo; không cần nhiệt lượng kế.'],
  gt:['TH','Trong thí nghiệm với ống cộng hưởng, khi dịch pít-tông ra xa miệng ống, âm nghe được lúc to lúc nhỏ. Âm to nhất khi','trong cột không khí có sóng dừng với bụng sóng ở gần miệng ống.',['trong cột không khí có sóng dừng với nút sóng ở miệng ống.','tần số của loa thay đổi theo vị trí pít-tông.','âm không bị phản xạ ở mặt pít-tông.'],'Sóng tới từ loa và sóng phản xạ ở pít-tông giao thoa; khi có sóng dừng với bụng ở miệng ống thì âm to nhất.'],
  sai:['TH','Để giảm sai số của phép đo tốc độ truyền âm bằng ống cộng hưởng, cách làm nào sau đây <b>không</b> phù hợp?','Dịch pít-tông thật nhanh để đo được nhiều vị trí.',['Dịch pít-tông chậm quanh vị trí âm to nhất.','Đo mỗi vị trí cộng hưởng nhiều lần rồi lấy trung bình.','Làm thí nghiệm ở nơi yên tĩnh.','Đo khoảng cách giữa hai vị trí cộng hưởng liên tiếp thay vì chỉ đo một vị trí.'],'Dịch nhanh thì khó xác định đúng vị trí âm to nhất nên sai số lớn hơn.']
});
/* [f (Hz), λ/2 (cm)] cho v trong khoảng 335 – 350 m/s */
const ONG=[[500,34],[500,34.5],[680,25],[850,20],[425,40],[800,21.5],[1000,17],[1000,17.2],[600,28.5],[700,24.5],[750,23],[400,43],[550,31]];
const fH=f=>f===1000?'1 000':f;
BT(15,{
  v:['TH',r=>{const [f,d]=r.pick(ONG),l1=d/2-r.pick([.5,.8,1]),V=2*d*f/100,a=lam(l1,1);return{d:`Trong thí nghiệm đo tốc độ truyền âm bằng ống cộng hưởng với tần số ${fH(f)} Hz, hai vị trí liên tiếp nghe âm to nhất ứng với chiều dài cột không khí ${so(a)} cm và ${so(lam(a+d,1))} cm.`,h:'tốc độ truyền âm trong không khí',a:V,u:'m/s',w:[V/2,2*V,V-10,V+12],s:`λ/2 = ${so(lam(a+d,1))} − ${so(a)} = ${so(d)} cm nên λ = ${so(2*d)} cm; v = λf = ${so(2*d/100)}·${fH(f)} = ${so(V)} m/s.`,k:()=>V>=335&&V<=350}}],
  lam:['NB',r=>{const [f,d]=r.pick(ONG);return{d:`Trong thí nghiệm đo tốc độ truyền âm bằng ống cộng hưởng, hai vị trí liên tiếp của pít-tông cho âm nghe to nhất cách nhau ${so(d)} cm.`,h:'bước sóng của âm',a:2*d,u:'cm',w:[d,4*d,d/2],s:`Hai vị trí liên tiếp cách nhau λ/2 nên λ = 2·${so(d)} = ${so(2*d)} cm.`}}],
  tb:['TH',r=>{const v0=r.pick([340,342,344,338,346]),d=r.pick([1,2,3,4]),L=r.shuffle([v0-d,v0,v0+d]);return{d:`Ba lần đo tốc độ truyền âm trong không khí cho kết quả ${L[0]} m/s, ${L[1]} m/s, ${L[2]} m/s.`,h:'giá trị trung bình của tốc độ truyền âm',a:v0,u:'m/s',w:[v0-d,v0+d,v0+2*d+3].concat(v0/2),s:`v = (${L.join(' + ')})/3 = ${v0} m/s.`}},'tln'],
  ss:['VD',r=>{const v0=r.pick([340,342,344,338,346]),d=r.pick([3,6,9]),L=r.shuffle([v0-d,v0,v0+d]);return{d:`Ba lần đo tốc độ truyền âm trong không khí cho kết quả ${L[0]} m/s, ${L[1]} m/s, ${L[2]} m/s.`,h:'sai số tuyệt đối trung bình của phép đo',a:2*d/3,u:'m/s',w:[d,2*d,d/3],s:`Giá trị trung bình ${v0} m/s. Δv = (${L.map(x=>Math.abs(x-v0)).join(' + ')})/3 = ${so(2*d/3)} m/s.`}}],
  l3:['VDC',r=>{const [f,d]=r.pick(ONG.filter(o=>o[1]<=25)),l1=lam(d/2-.5,1);return{d:`Trong thí nghiệm với ống cộng hưởng, vị trí thứ nhất và thứ hai của pít-tông cho âm nghe to nhất ứng với chiều dài cột không khí ${so(l1)} cm và ${so(l1+d)} cm.`,h:'chiều dài cột không khí ứng với vị trí thứ ba cho âm nghe to nhất',a:l1+2*d,u:'cm',w:[l1+3*d,3*l1,2*l1+d,l1+1.5*d],s:`Hai vị trí liên tiếp cách nhau λ/2 = ${so(d)} cm nên l₃ = l₂ + λ/2 = ${so(l1+d)} + ${so(d)} = ${so(l1+2*d)} cm.`}}],
  fnho:['VD',r=>{const [f,d]=r.pick(ONG.filter(o=>o[1]<=25)),n=r.pick([3,4]),V=2*d*f/100;return{d:`Trong thí nghiệm với ống cộng hưởng ở tần số ${fH(f)} Hz, khoảng cách từ vị trí thứ nhất đến vị trí thứ ${n} của pít-tông cho âm nghe to nhất là ${so((n-1)*d)} cm.`,h:'tốc độ truyền âm trong không khí',a:V,u:'m/s',w:[V/2,V*(n-1)/n,V*2],s:`Khoảng cách đó bằng ${n-1}·λ/2 nên λ = 2·${so((n-1)*d)}/${n-1} = ${so(2*d)} cm; v = λf = ${so(V)} m/s.`}}]
});
DB(15,{
  d1:['TH',r=>{const [f,d]=r.pick(ONG),V=2*d*f/100;return{d:`Một nhóm học sinh đo tốc độ truyền âm bằng ống cộng hưởng với tần số ${fH(f)} Hz. Hai vị trí liên tiếp của pít-tông cho âm nghe to nhất cách nhau ${so(d)} cm.`,i:[
    [`Bước sóng của âm trong ống là ${so(2*d)} cm.`,`Bước sóng của âm trong ống là ${so(d)} cm.`,`λ = 2·${so(d)} = ${so(2*d)} cm.`],
    [`Tốc độ truyền âm đo được là ${so(V)} m/s.`,`Tốc độ truyền âm đo được là ${so(V/2)} m/s.`,`v = λf = ${so(2*d/100)}·${fH(f)} = ${so(V)} m/s.`],
    ['Tại mặt pít-tông có nút sóng.','Tại mặt pít-tông có bụng sóng.','Mặt pít-tông là vật cản cố định nên tại đó là nút dao động của các phần tử không khí.'],
    ['Nếu tăng tần số của âm thì khoảng cách giữa hai vị trí liên tiếp nghe âm to nhất giảm.','Nếu tăng tần số của âm thì khoảng cách giữa hai vị trí liên tiếp nghe âm to nhất tăng.','v không đổi nên f tăng thì λ giảm, khoảng cách λ/2 giảm.']]}}],
  d2:['VD',r=>{const f=r.pick([500,680,850]),d0=f===500?34:f===680?25:20,e=r.pick([.3,.6]),L=r.shuffle([d0-e,d0,d0+e]);return{d:`Đo tốc độ truyền âm bằng ống cộng hưởng ở tần số ${f} Hz. Khoảng cách ${d_} giữa hai vị trí liên tiếp nghe âm to nhất trong ba lần đo được ghi trong bảng.${tableHTML(['Lần đo','1','2','3'],[[`${d_} (cm)`,...L.map(so)]])}`,i:[
    [`Giá trị trung bình của ${d_} là ${so(d0)} cm.`,`Giá trị trung bình của ${d_} là ${so(d0+e)} cm.`,`(${L.map(so).join(' + ')})/3 = ${so(d0)} cm.`],
    [`Bước sóng trung bình là ${so(2*d0)} cm.`,`Bước sóng trung bình là ${so(4*d0)} cm.`,`λ = 2d = ${so(2*d0)} cm.`],
    [`Tốc độ truyền âm trung bình là ${so(2*d0*f/100)} m/s.`,`Tốc độ truyền âm trung bình là ${so(d0*f/100)} m/s.`,`v = λf = ${so(2*d0/100)}·${f} = ${so(2*d0*f/100)} m/s.`],
    [`Sai số tuyệt đối trung bình của ${d_} là ${so(2*e/3)} cm.`,`Sai số tuyệt đối trung bình của ${d_} là ${so(2*e)} cm.`,`Δd = (${so(e)} + 0 + ${so(e)})/3 = ${so(2*e/3)} cm.`]]}}]
});
TA(15,{
  t1:['TH',r=>{const [f,d]=r.pick(ONG),l1=lam(d/2-.5,2),V=2*d*f/100;return{d:`Trong thí nghiệm đo tốc độ truyền âm, loa phát âm có tần số ${fH(f)} Hz đặt ở miệng ống trụ có pít-tông. Khi dịch pít-tông, hai vị trí liên tiếp nghe âm to nhất ứng với chiều dài cột không khí ${so(l1)} cm và ${so(l1+d)} cm.`,p:[
    ['Vì sao có những vị trí của pít-tông làm âm nghe to nhất?',[['Sóng âm từ loa và sóng phản xạ ở pít-tông giao thoa với nhau',.25],['Khi trong cột không khí có sóng dừng với bụng sóng ở gần miệng ống thì âm nghe to nhất',.25]]],
    ['Tính bước sóng và tốc độ truyền âm.',[[`λ = 2(l₂ − l₁) = 2·(${so(l1+d)} − ${so(l1)}) = ${so(2*d)} cm`,.25],[`v = λf = ${so(2*d/100)}·${fH(f)} = ${so(V)} m/s`,.25]]]]}}],
  t2:['VD',r=>{const f=r.pick([500,680,850]),d0=f===500?34:f===680?25:20,e=r.pick([.3,.6]),L=r.shuffle([d0-e,d0,d0+e]);return{d:`Đo tốc độ truyền âm bằng ống cộng hưởng ở tần số ${f} Hz, khoảng cách ${d_} giữa hai vị trí liên tiếp nghe âm to nhất trong ba lần đo được ghi trong bảng.${tableHTML(['Lần đo','1','2','3'],[[`${d_} (cm)`,...L.map(so)]])}`,p:[
    [`Tính giá trị trung bình và sai số tuyệt đối trung bình của ${d_}.`,[[`d = (${L.map(so).join(' + ')})/3 = ${so(d0)} cm`,.25],[`Δd = (${L.map(x=>so(Math.abs(lam(x-d0,1)))).join(' + ')})/3 = ${so(2*e/3)} cm`,.25]]],
    ['Tính tốc độ truyền âm trung bình trong không khí.',[[`λ = 2d = ${so(2*d0)} cm`,.25],[`v = λf = ${so(2*d0/100)}·${f} = ${so(2*d0*f/100)} m/s`,.25]]]]}}]
});
