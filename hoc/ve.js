const BE=(()=>{const H_=(()=>{/* Hình tĩnh cho trang bài học lớp 1 – 5, dùng màu của trang nên hợp cả nền sáng lẫn tối. Hình phẳng có cạnh, đường cao: dùng thêm hinh.js. */
const F=v=>+v.toFixed(1),bao=(w,h,ten,s,rong=w)=>`<div class="cong" style="max-width:${rong}px"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${ten}">${s}</svg></div>`;
const T=(x,y,s,o='',c=14)=>`<text x="${F(x)}" y="${F(y)}" text-anchor="middle" fill="currentColor" font-size="${c}" ${o}>${s}</text>`;
/* chữ có phân số a/b thì viết tử trên, mẫu dưới; neo 'start' | 'middle' */
const PS=(x,y,s,o='',c=14,neo='middle')=>{
  s=String(s);if(!/\d\/\d/.test(s))return`<text x="${F(x)}" y="${F(y)}" text-anchor="${neo}" fill="currentColor" font-size="${c}" ${o}>${s}</text>`;
  const L=s.split(/\s+/).map(t=>{const m=t.match(/^(\(?)(\d+)\/(\d+)([);,:]?)$/);return m?{m,w:Math.max(m[2].length,m[3].length)*c*.56+3,p:m[1].length*c*.36,q:m[4].length*c*.36}:{t,w:t.replace(/&[a-z]+;/g,'x').length*c*.56}}),kc=c*.34,W=L.reduce((a,v)=>a+v.w+(v.p||0)+(v.q||0)+kc,-kc);let X=neo==='middle'?x-W/2:x,r='';
  const v1=(a,b,t,k=c)=>`<text x="${F(a)}" y="${F(b)}" text-anchor="middle" fill="currentColor" font-size="${F(k)}" ${o}>${t}</text>`;
  for(const v of L){if(v.m){if(v.p)r+=v1(X+v.p/2,y,'(');X+=v.p;r+=v1(X+v.w/2,y-c*.52,v.m[2],c*.92)+v1(X+v.w/2,y+c*.66,v.m[3],c*.92)+`<rect x="${F(X)}" y="${F(y-c*.38)}" width="${F(v.w)}" height="1.4" fill="currentColor" ${o}/>`;X+=v.w;if(v.q)r+=v1(X+v.q/2,y,v.m[4]);X+=v.q+kc}else{r+=v1(X+v.w/2,y,v.t);X+=v.w+kc}}
  return r;
};
const N=n=>{const [a,b]=String(n).replace('.',',').split(',');return a.length>3?a.replace(/\B(?=(\d{3})+$)/g,'\u00a0')+(b?','+b:''):String(n).replace('.',',')};
/* tia số từ a đến b, mỗi vạch cách nhau k; dam {giá trị: 'chữ ở trên'}; nhay [[từ, đến, 'chữ']] cung nhảy; chu: giá trị nào ghi số (mặc định mọi vạch) */
function tia(a,b,k,o={}){
  const W=380,n=Math.round((b-a)/k),X=v=>24+(v-a)*(W-56)/(b-a),y=o.nhay?66:40;let s=`<path d="M10 ${y}H${W-10}" stroke="currentColor" stroke-width="1.6"/><path d="M${W-4} ${y}l-9 -4v8z" fill="currentColor"/>`;
  for(let i=0;i<=n;i++){const v=+(a+i*k).toFixed(4),g=!o.chu||o.chu.includes(v);s+=`<path d="M${F(X(v))} ${y-(g?6:4)}v${g?12:8}" stroke="currentColor"/>`+(g?T(X(v),y+23,N(v),'',n>10?12:14):'')}
  for(const v in o.dam||{})s+=`<circle cx="${F(X(+v))}" cy="${y}" r="5" fill="var(--accent)"/>`+(o.dam[v]?PS(X(+v),/\d\/\d/.test(o.dam[v])?y-21:y-12,o.dam[v],'font-weight="700" style="fill:var(--accent)"'):'');
  for(const [p,q,t] of o.nhay||[]){const x=X(p),z=X(q),h=Math.min(34,Math.abs(z-x)*.5+8),d=Math.sign(z-x);s+=`<path d="M${F(x)} ${y-3}Q${F((x+z)/2)} ${F(y-3-h*1.6)} ${F(z)} ${y-5}" fill="none" stroke="var(--pen)" stroke-width="2"/><path d="M${F(z)} ${y-3}l${-9*d} -5l${4*d} -4z" fill="var(--pen)"/><text x="${F((x+z)/2)}" y="${F(y-6-h)}" text-anchor="middle" fill="var(--pen)" font-size="13" font-weight="700">${t||''}</text>`}
  return bao(W,y+32,'Tia số',s);
}
/* sơ đồ đoạn thẳng: H [[tên, số phần, 'chữ trên đoạn', phần nối thêm 'chữ' (đoạn hơn, vẽ đỏ)?]], o.tong chữ ngoặc bên phải, o.hieu [hàng ngắn, chữ] */
function sd(H,o={}){
  const M=Math.max(...H.map(h=>h[1]+(h[3]?1:0))),L=78,u=(o.tong?200:250)/M,X=k=>L+k*u;let s='';
  H.forEach(([t,k,c,d],i)=>{const y=34+i*50;s+=T(L-8,y+5,t,'style="text-anchor:end"')+`<path d="M${L} ${y}H${F(X(k))}" stroke="var(--accent)" stroke-width="2.4"/>`;
    for(let j=0;j<=k;j++)s+=`<path d="M${F(X(j))} ${y-6}v12" stroke="var(--accent)" stroke-width="2"/>`;
    if(c)s+=T(X(k/2),y-12,c,'font-weight="700"');
    if(d)s+=`<path d="M${F(X(k))} ${y}H${F(X(k+1))}M${F(X(k+1))} ${y-6}v12" stroke="var(--pen)" stroke-width="2.4"/>`+T(X(k+.5),y-12,d,'font-weight="700" style="fill:var(--pen)"')});
  if(o.hieu){const [i,c]=o.hieu,y=34+i*50,m=H[i][1];s+=`<path d="M${F(X(m)+3)} ${y}H${F(X(M)-3)}" stroke="var(--pen)" stroke-width="1.6" stroke-dasharray="5 4"/>`+T(X((m+M)/2),y+18,c,'font-weight="700" style="fill:var(--pen)"')}
  const h=34+(H.length-1)*50;if(o.tong)s+=`<path d="M${F(X(M)+10)} 26q9 0 9 9V${h/2+12}q0 6 8 6q-8 0 -8 6V${h-1}q0 9 -9 9" fill="none" stroke="var(--pen)" stroke-width="1.8"/><text x="${F(X(M)+32)}" y="${h/2+23}" fill="var(--pen)" font-size="14" font-weight="700">${o.tong}</text>`;
  return bao(400,h+28,'Sơ đồ đoạn thẳng',s);
}
/* băng giấy phân số: P [[số phần tô, số phần chia, 'chữ']] */
const bg=(P,ten='Băng giấy biểu diễn phân số')=>bao(340,P.length*46+6,ten,P.map(([a,b,c],i)=>{const y=4+i*46,w=250/b;let s='';for(let j=0;j<b;j++)s+=`<rect x="${F(4+j*w)}" y="${y}" width="${F(w)}" height="34" fill="${j<a?'var(--accent)':'var(--surface)'}" fill-opacity="${j<a?.5:1}" stroke="currentColor" stroke-width="1.2"/>`;return s+PS(268,y+23,c||a+'/'+b,'font-weight="700"',15,'start')}).join(''));
/* lưới m hàng × n cột tô k ô đầu theo cột (mặc định 10 × 10 = 100 ô) */
const luoi=(k,m=10,n=10,o={})=>{const z=o.z||(n>12?14:20);let s='';for(let i=0;i<m*n;i++){const c=o.hang?i%n:Math.floor(i/m),r=o.hang?Math.floor(i/n):i%m;s+=`<rect x="${2+c*z}" y="${2+r*z}" width="${z}" height="${z}" fill="${i<k?'var(--accent)':'var(--surface)'}" fill-opacity="${i<k?.5:1}" stroke="currentColor" stroke-width=".9"/>`}return bao(n*z+4,m*z+4,`Lưới ${m*n} ô, tô ${k} ô`,s)};
/* bảng nhỏ: hàng đầu là tiêu đề */
const bang=R=>`<div class="cuon"><table class="gt">${R.map((r,i)=>`<tr>${r.map((c,j)=>i&&j?`<td>${c}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</table></div>`;
/* đặt tính: cộng, trừ, nhân. dt('845','×','78','65910',[tích riêng…]) – số viết liền, thẳng cột bên phải; có dấu phẩy thì tự thẳng dấu phẩy (cộng, trừ) */
function dt(a,op,b,kq,rieng=[]){
  const L=[a,b,...(kq?[kq]:[])].map(String);let D=L;
  if(op!=='×'&&L.some(x=>x.includes(','))){const m=Math.max(...L.map(x=>(x.split(',')[1]||'').length));D=L.map(x=>{const t=(x.split(',')[1]||'');return x+(x.includes(',')?'':' ')+' '.repeat(m-t.length)})}
  const w=Math.max(...D.map(x=>x.length),...rieng.map(x=>x.length)),p=x=>x.padStart(w);
  return`<pre class="tinhdoc" role="img" aria-label="Đặt tính ${a} ${op} ${b}${kq?' = '+kq:''}">  ${p(D[0])}\n${op.replace('-','−')} <u>${p(D[1])}</u>\n${rieng.map((x,i)=>'  '+(i===rieng.length-1?`<u>${p(x)}</u>`:p(x))+'\n').join('')}${kq?'  '+p(D[2]):''}</pre>`;
}
/* chia đặt tính: hàng bên trái là các số dư (đã chèn sẵn dấu cách đúng cột) */
const chia=(a,b,q,du)=>`<div class="chiadoc" role="img" aria-label="Đặt tính ${a} : ${b} = ${q}"><pre>${[a,...du].join('\n')}</pre><pre><u>${String(b).padEnd(Math.max(String(b).length,String(q).length)+1)}</u>\n${q}</pre></div>`;
/* đồng hồ */
function dh(h,m,ten){
  const c=70,g=(d,r)=>[c+r*Math.sin(d*Math.PI/180),c-r*Math.cos(d*Math.PI/180)].map(F);let s=`<circle cx="70" cy="70" r="64" fill="var(--surface)" stroke="currentColor" stroke-width="2.5"/>`;
  for(let i=0;i<60;i++){const [x,y]=g(i*6,64),[z,t]=g(i*6,i%5?60:57);s+=`<path d="M${x} ${y}L${z} ${t}" stroke="currentColor" stroke-width="${i%5?.8:2}"/>`}
  for(let i=1;i<=12;i++){const [x,y]=g(i*30,46);s+=T(x,y+5,i)}
  const [x,y]=g(h*30+m/2,28),[z,t]=g(m*6,43);return bao(140,140,ten||`Đồng hồ chỉ ${h} giờ ${m||''}`,s+`<path d="M70 70L${x} ${y}" stroke="var(--pen)" stroke-width="5" stroke-linecap="round"/><path d="M70 70L${z} ${t}" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/><circle cx="70" cy="70" r="4" fill="currentColor"/>`,170);
}
/* xếp nhiều hình cạnh nhau */
const canh=(...h)=>`<div class="canhnhau">${h.join('')}</div>`;
/* đồ vật: vat([['●',5],…]) hàng chấm tròn màu; mỗi hàng [số, màu 1|2, số bị gạch] */
const vat=(H,per=10)=>{const z=30,M=Math.min(per,Math.max(...H.map(h=>h[0]))),C=['var(--accent)','var(--pen)','var(--ok)'];let s='',y=0;for(const [n,c=0,g=0,t] of H){const r=Math.ceil(n/per)||1;for(let i=0;i<n;i++){const X=4+(i%per)*z+13,Y=y+15+Math.floor(i/per)*z;s+=`<circle cx="${X}" cy="${Y}" r="11" fill="${C[c]}" fill-opacity=".75"/>`+(i>=n-g?`<path d="M${X-12} ${Y+12}L${X+12} ${Y-12}" stroke="currentColor" stroke-width="2.4"/>`:'')}if(t)s+=`<text x="${10+M*z}" y="${y+20}" fill="currentColor" font-size="15">${t}</text>`;y+=r*z+4}
  const w=M*z+10+(H.some(h=>h[3])?100:0);return bao(w,y,'Hình chấm tròn',s,Math.min(440,w*1.15))};
/* que tính: ch bó chục, dv que lẻ */
const que=(ch,dv)=>{let s='',x=6;for(let i=0;i<ch;i++){for(let j=0;j<10;j++)s+=`<path d="M${x+j*2.6} 6V74" stroke="var(--accent)" stroke-width="1.9"/>`;s+=`<rect x="${x-2}" y="34" width="28" height="9" rx="3" fill="var(--pen)"/>`;x+=36}x+=6;for(let i=0;i<dv;i++){s+=`<path d="M${x} 6V74" stroke="var(--accent)" stroke-width="3"/>`;x+=9}return bao(x+4,80,`${ch} bó chục và ${dv} que tính rời`,s,Math.min(440,x*1.2))};
/* bảng 10 ô: a chấm xanh, b chấm đỏ */
const o10=(a,b=0)=>{const k=a+b>10?2:1;let s='';for(let t=0;t<k;t++)for(let i=0;i<10;i++){const n=t*10+i,x=4+t*182+(i%5)*34,y=4+Math.floor(i/5)*34;s+=`<rect x="${x}" y="${y}" width="34" height="34" fill="var(--surface)" stroke="currentColor" stroke-width="1.2"/>`+(n<a+b?`<circle cx="${x+17}" cy="${y+17}" r="12" fill="var(--${n<a?'accent':'pen'})" fill-opacity=".8"/>`:'')}return bao(k*182-4,76,`Bảng 10 ô có ${a} chấm xanh${b?`, ${b} chấm đỏ`:''}`,s,k*200)};
/* mảng m hàng, n cột (phép nhân) */
const mang=(m,n)=>bao(n*26+6,m*26+6,`${m} hàng, mỗi hàng ${n} chấm`,Array.from({length:m*n},(_,i)=>`<circle cx="${16+(i%n)*26}" cy="${16+Math.floor(i/n)*26}" r="9.5" fill="var(--accent)" fill-opacity=".75"/>`).join(''),Math.min(440,n*30));
/* nhóm chia đều: k nhóm, mỗi nhóm n chấm, dư d */
const nhom=(k,n,d=0)=>{const c=n>6?4:n>4?3:Math.min(n,2)||1,w=c*20+14,h=Math.ceil(n/c)*20+12;let s='';for(let i=0;i<k;i++){const x=4+i*(w+8);s+=`<rect x="${x}" y="4" width="${w}" height="${h}" rx="12" fill="var(--surface)" stroke="currentColor" stroke-width="1.4"/>`;for(let j=0;j<n;j++)s+=`<circle cx="${x+17+(j%c)*20}" cy="${20+Math.floor(j/c)*20}" r="7.5" fill="var(--accent)" fill-opacity=".75"/>`}
  const x=4+k*(w+8);for(let j=0;j<d;j++)s+=`<circle cx="${x+12+j*20}" cy="${h/2+4}" r="7.5" fill="var(--pen)"/>`;const W=x+d*20+4;return bao(W,h+8,`${k} nhóm, mỗi nhóm ${n}${d?`, dư ${d}`:''}`,s,Math.min(440,W*1.2))};
/* tách – gộp: số tổng ở trên, hai số ở dưới */
const tach=(t,a,b)=>bao(170,112,`${t} gồm ${a} và ${b}`,`<path d="M85 28L40 84M85 28L130 84" stroke="currentColor" stroke-width="1.8"/>`+[[85,26,t,'accent'],[40,86,a,'pen'],[130,86,b,'pen']].map(([x,y,s,c])=>`<circle cx="${x}" cy="${y}" r="21" fill="var(--bg)" stroke="var(--${c})" stroke-width="2.2"/>`+T(x,y+6,s,'font-weight="700"',17)).join(''));
/* khối lập phương nhỏ xếp thành hình hộp: a dọc theo chiều dài, b chiều rộng, c lớp */
const khoiLP=(a,b,c,ten)=>{const z=26,d=12,W=a*z+b*d+8,H=c*z+b*d+8,X=(i,k)=>4+i*z+k*d,Y=(j,k)=>H-4-j*z-k*d;let s='';const o=(P,f)=>{s+=`<path d="M${P.map(q=>q.join(' ')).join('L')}Z" fill="var(--accent)" fill-opacity="${f}" stroke="currentColor" stroke-width="1.1"/>`};
  for(let j=0;j<c;j++)for(let i=0;i<a;i++)o([[X(i,0),Y(j,0)],[X(i+1,0),Y(j,0)],[X(i+1,0),Y(j+1,0)],[X(i,0),Y(j+1,0)]],.4);
  for(let k=0;k<b;k++)for(let i=0;i<a;i++)o([[X(i,k),Y(c,k)],[X(i+1,k),Y(c,k)],[X(i+1,k+1),Y(c,k+1)],[X(i,k+1),Y(c,k+1)]],.15);
  for(let k=0;k<b;k++)for(let j=0;j<c;j++)o([[X(a,k),Y(j,k)],[X(a,k+1),Y(j,k+1)],[X(a,k+1),Y(j+1,k+1)],[X(a,k),Y(j+1,k)]],.6);
  return bao(W,H,ten||`Khối hộp ${a} × ${b} × ${c} khối lập phương nhỏ`,s,Math.min(300,W*1.3))};
/* hình hộp chữ nhật có ghi ba kích thước */
const hopKT=(a,b,c)=>bao(304,176,`Hình hộp chữ nhật ${a}, ${b}, ${c}`,'<path d="M20 60H200V150H20ZM20 60L70 20H250L200 60ZM200 60L250 20V110L200 150Z" fill="var(--accent)" fill-opacity=".12" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M20 150L70 110H250M70 110V20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 4"/>'+T(110,170,a,'font-weight="700"')+T(244,146,b,'font-weight="700"')+T(Math.max(272,256+String(c).length*4.6),70,c,'font-weight="700"'),320);
return{PS,khoiLP,hopKT,tia,sd,bg,luoi,bang,dt,chia,dh,canh,vat,que,o10,mang,nhom,tach,N,bao,T};
})(),V=(()=>{/* Hàm vẽ thêm cho trang học Toán lớp 3 – 5 (lý thuyết, ví dụ mẫu); hình cơ bản lấy của hinh-th.js. Hình không cần tệp nào khác: chỉ dùng biến màu của trang. */
const H=H_,{bao,T,bang}=H;
const F=v=>+(+v).toFixed(1),B7='font-weight="700"',mau=c=>`style="fill:var(--${c})"`,DO=B7+' '+mau('pen'),NAU=B7+' '+mau('accent'),TRAI='text-anchor:start';
const NB='\u00a0',dai=s=>String(s).replace(/<[^>]+>/g,'').length,ch=(x,y,s,c='',k=14)=>H.PS(x,y,s,B7+(c?' '+mau(c):''),k),trai=(x,y,s,c='',k=14)=>H.PS(x,y,s,B7+(c?' '+mau(c):''),k,'start');
const ps=t=>t.replace(/(?<![\d,/])(\d+)\/(\d+)(?![\d/])/g,'<span class="fr"><span>$1</span><span>$2</span></span>');
const o=(x,y,w,h,net='line',nen='surface',mo=1)=>`<rect x="${F(x)}" y="${F(y)}" width="${F(w)}" height="${F(h)}" rx="8" fill="var(--${nen})" fill-opacity="${mo}" stroke="var(--${net})" stroke-width="1.7"/>`;
const d=(p,m='currentColor',r=1.8,x='')=>`<path d="${p}" fill="none" stroke="${m==='currentColor'?m:`var(--${m})`}" stroke-width="${r}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const mui=(x,y,g,m)=>`<path d="M0 0L-9 -4.5V4.5Z" transform="translate(${F(x)} ${F(y)}) rotate(${F(g)})" fill="var(--${m})"/>`;
const chu=(h,t)=>`<div class="cochu">${h}<p class="chuh">${ps(t)}</p></div>`;                      /* dòng chữ dưới hình */
/* bảng hàng: cot tên cột (tự xuống dòng), mỗi dòng là một số hay mảng chữ số ('' để trống) */
function hang(cot,...R){
  const w=cot.length>4?64:72,n=cot.length;let s=`<rect x="2" y="2" width="${n*w}" height="${42+R.length*34}" rx="8" fill="var(--surface)" stroke="var(--line)" stroke-width="1.6"/><path d="M2 10a8 8 0 0 1 8 -8H${n*w-6}a8 8 0 0 1 8 8V44H2Z" fill="var(--accent)" fill-opacity=".14"/>`;
  cot.forEach((t,j)=>{const v=t.split(' '),X=2+j*w+w/2;if(v.length>1)s+=ch(X,19,v[0],'',13)+ch(X,35,v.slice(1).join(' '),'',13);else s+=ch(X,28,t,'',13);if(j)s+=`<path d="M${2+j*w} 2V${44+R.length*34}" stroke="var(--line)" stroke-width="1.4"/>`});
  for(const v of cot.to||[])if(v>=0)s+=`<rect x="${2+v*w}" y="2" width="${w}" height="${42+R.length*34}" rx="8" fill="var(--pen)" fill-opacity=".14" stroke="var(--pen)" stroke-width="2"/>`;
  R.forEach((r,i)=>{(Array.isArray(r)?r:[...String(r)]).forEach((c,j)=>s+=ch(2+j*w+w/2,67+i*34,c,i&&i===R.length-1?'accent':'',18));s+=`<path d="M2 ${44+i*34}H${2+n*w}" stroke="var(--line)" stroke-width="1.4"/>`});
  return bao(n*w+4,48+R.length*34,'Bảng hàng: '+R.map(r=>(Array.isArray(r)?r:[...String(r)]).map((c,j)=>c===''?'':c+' '+cot[j].toLowerCase()).filter(Boolean).join(', ')).join('; '),s,Math.min(440,n*w*1.08));
}
/* các ô nối nhau bằng mũi tên: L nhãn, tren chữ trên mũi tên, duoi chữ của mũi tên ngược (nếu có) */
function xich(L,tren=[],duoi){
  const w=L.map(s=>Math.max(38,dai(String(s).replace(/(\d+)\/(\d+)/g,'$1'))*8.6+16)),dau=t=>/^[=≈<>]$/.test(t||''),coT=tren.some(t=>t&&!dau(t)),G=L.map((_,i)=>dau(tren[i])?26:Math.max(tren[i]?44:30,dai(tren[i]||'')*7.6+16,duoi?dai(duoi[i]||'')*7.6+16:0)),y=coT?30:4;let x=3,s='';
  /* dây dài quá thì xếp dọc, không để chữ co nhỏ trên điện thoại */
  if(!duoi&&w.reduce((t,v,i)=>t+v+(i<L.length-1?G[i]:0),0)>400){const W=Math.max(...w)+90,c=W/2;
    L.forEach((t,i)=>{const Y=4+i*64;s+=o(c-w[i]/2,Y,w[i],34,'accent')+ch(c,Y+(/\d\/\d/.test(t)?19:22),t);if(i<L.length-1)s+=dau(tren[i])?ch(c,Y+55,tren[i],'pen',19):d(`M${F(c)} ${Y+38}V${Y+55}`,'pen')+mui(c,Y+61,90,'pen')+trai(c+10,Y+53,tren[i]||'','pen',13)});
    return bao(F(W),L.length*64-22,'Sơ đồ: '+L.map(s=>String(s).replace(/<[^>]+>/g,'')).join(', '),s,W*1.12)}
  L.forEach((t,i)=>{s+=o(x,y,w[i],34,'accent')+ch(x+w[i]/2,y+(/\d\/\d/.test(t)?19:22),t);x+=w[i];const g=G[i];if(i<L.length-1&&dau(tren[i])){s+=ch(x+g/2,y+23,tren[i],'pen',19);x+=g}else if(i<L.length-1){s+=d(`M${F(x+4)} ${y+(duoi?9:17)}H${F(x+g-8)}`,'pen')+mui(x+g-3,y+(duoi?9:17),0,'pen')+ch(x+g/2,y+(duoi?1:9),tren[i]||'','pen',13);if(duoi)s+=d(`M${F(x+g-4)} ${y+25}H${F(x+8)}`,'ok')+mui(x+3,y+25,180,'ok')+ch(x+g/2,y+43,duoi[i]||'','ok',13);x+=g}});
  return bao(F(x+3),y+(duoi?50:38),'Sơ đồ: '+L.map(s=>String(s).replace(/<[^>]+>/g,'')).join(', '),s,Math.min(440,x*1.12));
}
/* tìm số chưa biết: vào –phép→ ra, mũi tên ngược là phép ngược lại */
const may=(vao,phep,ra,nguoc)=>xich([vao,ra],[phep],[nguoc]);
/* ô từng chữ số; i là vị trí hàng làm tròn (tính từ trái, không kể dấu phẩy) */
function lamTron(so,i,kq){
  const C=[...String(so)],coP=C.includes(',');let x=3,s='',k=-1;const X=[],n=C.filter(c=>c!==',').length,ng=coP?C.indexOf(','):n;
  C.forEach((c,j)=>{if(c===','){s+=ch(x+4,36,',','',22);x+=9;return}k++;if(!coP&&k&&(n-k)%3===0||coP&&k<ng&&k&&(ng-k)%3===0)x+=8;X[k]=x;s+=o(x,8,30,36,k===i?'accent':k===i+1?'pen':'line',k===i?'accent':'surface',k===i?.22:1)+ch(x+15,33,c,k===i+1?'pen':'',19);x+=33});
  const e=+C.filter(c=>c!==',')[i+1];s+=d(`M${F(X[i+1]+15)} 48V58`,'pen')+T(Math.max(75,X[i+1]+15),74,`${e} ${e<5?'< 5: làm tròn xuống':e>5?'> 5: làm tròn lên':''}`.replace(/^5 $/,'chữ số 5: làm tròn lên'),DO,13.5);
  s+=trai(x+8,33,'≈ '+kq,'accent',18);const W=Math.max(x+22+dai(kq)*11,X[i+1]+100);return bao(F(W),84,`Làm tròn ${so} được ${kq}`,s,Math.min(440,W*1.15));
}
/* so sánh hai số: xếp thẳng hàng, khoanh cột khác nhau đầu tiên; dau là < hay > */
function soSo(a,b,dau){
  const P=[a,b].map(String),n=P.map(s=>(s.split(',')[0]).length),t=P.map(s=>(s.split(',')[1]||'').length),m=Math.max(...n),L=P.map((s,i)=>[...(' '.repeat(m-n[i])+s.split(',')[0])].concat(Math.max(...t)?[t[i]?',':' ']:[],[...(s.split(',')[1]||'').padEnd(Math.max(...t))])),K=L[0].findIndex((c,j)=>c!==L[1][j]);let s='';
  const X=[];let x=8;for(let j=0;j<L[0].length;j++){if(j&&j<m&&(m-j)%3===0)x+=7;X[j]=x;x+=L[0][j]===','||L[1][j]===','?10:24}
  L.forEach((r,i)=>r.forEach((c,j)=>{if(c!==' ')s+=ch(X[j]+(c===','?4:11),30+i*32,c,j===K?'pen':'',20)}));s+=`<rect x="${X[K]-2}" y="8" width="26" height="62" rx="8" fill="none" stroke="var(--pen)" stroke-width="2"/>`;
  const g=v=>H.N(v),u=`${g(P[0])} ${dau} ${g(P[1])}`;s+=trai(x+14,45,u,'accent',17);const W=x+24+dai(u)*9.4;return bao(F(W),78,`So sánh ${a} và ${b}`,s,Math.min(440,W*1.1));
}
/* tách số thành từng lớp ba chữ số */
const lop3=(so,ten=['lớp triệu','lớp nghìn','lớp đơn vị'])=>{const L=String(so).split(' '),t=ten.slice(-L.length);return bao(L.length*104+2,72,`${so}: `+L.map((v,i)=>v+' '+t[i]).join(', '),L.map((v,i)=>o(3+i*104,3,96,38,'accent',i%2?'accent':'surface',i%2?.12:1)+ch(51+i*104,30,v,'',21)+ch(51+i*104,62,t[i],i%2?'accent':'pen',14)).join(''),L.length*112)};
/* hình vẽ tự do: I các mục ['p',[[x,y]…],nền?,net?] đa giác, ['l',x1,y1,x2,y2,màu,đứt?], ['t',x,y,chữ,màu], ['v',x,y,gx,gy] góc vuông, ['c',x,y,r,nền?], ['.',x,y,màu] */
const ve=(w,h,ten,I,r)=>bao(w,h,ten,I.map(q=>{const [k,...a]=q;
  if(k==='p')return`<path d="M${a[0].map(p=>p.map(F).join(' ')).join('L')}Z" fill="${a[1]?`var(--${a[1]})`:'none'}" fill-opacity=".2" stroke="var(--${a[2]||'accent'})" stroke-width="2.4" stroke-linejoin="round"/>`;
  if(k==='l')return d(`M${F(a[0])} ${F(a[1])}L${F(a[2])} ${F(a[3])}`,a[4]||'currentColor',2.2,a[5]?'stroke-dasharray="6 5"':'');
  if(k==='t')return ch(a[0],a[1],a[2],a[3],a[4]||15);
  if(k==='v'){const [x,y,p,q]=a;return d(`M${F(x+12*Math.cos(p*Math.PI/180))} ${F(y-12*Math.sin(p*Math.PI/180))}l${F(12*Math.cos(q*Math.PI/180))} ${F(-12*Math.sin(q*Math.PI/180))}L${F(x+12*Math.cos(q*Math.PI/180))} ${F(y-12*Math.sin(q*Math.PI/180))}`,'pen',1.8)}
  if(k==='c')return`<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="${a[3]?`var(--${a[3]})`:'none'}" fill-opacity=".2" stroke="var(--accent)" stroke-width="2.4"/>`;
  if(k==='.')return`<circle cx="${a[0]}" cy="${a[1]}" r="4.5" fill="var(--${a[2]||'pen'})"/>`;
  return q}).join(''),r);
/* thước đo góc đặt lên góc có số đo g */
function thuocGoc(g,o1={}){
  const cx=170,cy=158,R=126,P=(a,r)=>[F(cx+r*Math.cos(a*Math.PI/180)),F(cy-r*Math.sin(a*Math.PI/180))];let s=`<path d="M${cx-R-8} ${cy+12}V${cy}A${R+8} ${R+8} 0 0 1 ${cx+R+8} ${cy}V${cy+12}Z" fill="var(--ok)" fill-opacity=".12" stroke="var(--ok)" stroke-width="1.8"/>`;
  for(let a=0;a<=180;a+=5){const [x,y]=P(a,R+8),[z,t]=P(a,R+(a%10?2:-2));s+=`<path d="M${x} ${y}L${z} ${t}" stroke="currentColor" stroke-width="${a%10?.8:1.3}"/>`;if(a%30===0){const [u,v]=P(a,R-15);s+=T(u,v+5,a,'',12.5)}}
  const [x,y]=P(g,R+30),[u,v]=P(g,38),[n,m]=P(g/2,58);s+=d(`M${cx+R+30} ${cy}H${cx}L${x} ${y}`,'accent',3)+d(`M${cx+38} ${cy}A38 38 0 0 0 ${u} ${v}`,'pen',2.2)+ch(n,m+5,g+'°','pen',16)+`<circle cx="${cx}" cy="${cy}" r="4.5" fill="var(--pen)"/>`+ch(cx-12,cy+27,'O')+ch(cx+R+24,cy+20,'A')+(g>150?ch(x+6,y-10,'B'):ch(x+(g>90?-12:14),y+(g>60?2:16),'B'));
  return bao(340,190,`Thước đo góc đặt lên góc ${g} độ`,s,400);
}
/* ê ke: đỉnh góc vuông ở (x,y), cạnh dài a sang phải, cạnh b lên trên */
const eke=(x,y,a=90,b=64)=>`<path d="M${x} ${y}h${a}L${x} ${y-b}ZM${x+16} ${y-12}h${F(a*.34)}L${x+16} ${F(y-12-b*.34)}Z" fill="var(--ok)" fill-opacity=".22" fill-rule="evenodd" stroke="var(--ok)" stroke-width="1.8" stroke-linejoin="round"/>`;
/* các điểm trên một đoạn thẳng: P [[chữ, vị trí 0…1]], D [[từ, đến, 'chữ', màu]] */
const doan=(P,D=[],ten='Đoạn thẳng')=>{const X=v=>26+v*290;return bao(342,D.length?74:50,ten,d(`M${X(0)} 34H${X(1)}`,'accent',3)+D.map(([a,b,t,c='pen'])=>d(`M${X(a)+3} 46v6H${X(b)-3}v-6`,c,1.6)+ch((X(a)+X(b))/2,69,t,c)).join('')+P.map(([t,v])=>`<circle cx="${X(v)}" cy="34" r="5" fill="var(--pen)"/>`+ch(X(v),20,t,'',16)).join(''),420)};
/* nhiệt kế: L [[độ, chữ]] thang 0 – 50 hoặc 0 – 100 */
const nhietKe=(L,M=50)=>bao(L.length*92,226,L.map(v=>`${v[1]}: ${v[0]} độ C`).join(', '),L.map(([t,c],i)=>{const x=40+i*92,Y=v=>162-v*132/M;let s=`<path d="M${x-9} 166V22a9 9 0 0 1 18 0V166a15 15 0 1 1 -18 0Z" fill="var(--surface)" stroke="currentColor" stroke-width="1.6"/><path d="M${x} ${F(Y(t))}V176" stroke="var(--pen)" stroke-width="7"/><circle cx="${x}" cy="177" r="10" fill="var(--pen)"/>`;for(let v=0;v<=M;v+=M/10)s+=`<path d="M${x+9} ${F(Y(v))}h${v%(M/5)?5:9}" stroke="currentColor"/>`+(v%(M/5)?'':T(x+31,Y(v)+4,v,'',11.5));return s+ch(x+8,206,c,'',13)+ch(x+8,222,t+' °C','pen',13)}).join(''),L.length*100);
/* cân hai đĩa: chữ trên từng vật của mỗi đĩa; k > 0 là đĩa phải nặng hơn */
const can=(A,C,k=0,ten=k?'Cân nghiêng':'Cân thăng bằng')=>{const w=t=>Math.max(38,dai(t)*8+10),ben=(L,cx,u)=>{let x=cx-L.reduce((s,t)=>s+w(t)+4,-4)/2;return L.map(t=>{const r=o(x,34+u,w(t),30,'accent','accent',.18)+ch(x+w(t)/2,54+u,t,'',13.5);x+=w(t)+4;return r}).join('')+d(`M${cx-66} ${66+u}H${cx+66}M${cx} ${66+u}V${88+u}`,'currentColor',3)};return bao(340,124,ten,ben(A,84,-k)+ben(C,256,k)+d(`M84 ${88-k}L256 ${88+k}M170 88V114M136 116H204`,'currentColor',3.4)+'<path d="M170 72l-6 14h12z" fill="var(--pen)"/>',400)};
/* bình chia vạch 1 l: L [[ml, chữ]] */
const binh=(L,M=1000,dv='ml')=>bao(L.length*108,160,L.map(v=>`${v[1]||''} ${v[0]} ${dv}`).join(', '),L.map(([v,t],i)=>{const x=10+i*108,Y=k=>126-k*108/M;let s=`<rect x="${x}" y="${F(Y(v))}" width="56" height="${F(v*108/M+4)}" fill="#3f9bd8" fill-opacity=".45"/>`+d(`M${x} 12V130H${x+56}V12`,'currentColor',2);for(let k=M/10;k<=M;k+=M/10)s+=`<path d="M${x+56} ${F(Y(k))}h${k%(M/5)?-7:-13}" stroke="currentColor" stroke-width="1.1"/>`+(k%(M/5)?'':T(x+74,Y(k)+4,k,'',11));return s+ch(x+30,150,t||`${v} ${dv}`,'',14)}).join(''),L.length*116);
/* tờ tiền */
const xep=(...h)=>h.join('');
const TIEN={1000:'#b08a8a',2000:'#8a8fae',5000:'#5b86b8',10000:'#b9a04a',20000:'#4a8fc4',50000:'#b56a94',100000:'#5a9a6a'};
const tien=(L,o1={})=>{const c=Math.min(3,L.length);return bao(c*114,Math.ceil(L.length/c)*56+(o1.chu?24:0),'Các tờ '+L.map(H.N).join(', ')+' đồng',L.map((v,i)=>{const x=3+(i%c)*114,y=3+Math.floor(i/c)*56;return`<rect x="${x}" y="${y}" width="106" height="48" rx="5" fill="${TIEN[v]}" fill-opacity=".32" stroke="${TIEN[v]}" stroke-width="2"/><circle cx="${x+22}" cy="${y+24}" r="12" fill="${TIEN[v]}" fill-opacity=".5"/>`+ch(x+68,y+29,H.N(v),'',14)}).join('')+(o1.chu?ch(c*57,Math.ceil(L.length/c)*56+18,o1.chu,'accent'):''),c*122)};
/* tờ lịch tháng: thu ngày 1 rơi vào thứ mấy (0 = thứ Hai), n số ngày, D ngày khoanh đỏ */
const lich=(ten,thu,n,D=[])=>{const z=40;let s=o(2,2,7*z+4,(Math.ceil((thu+n)/7)+1)*28+36,'line')+ch(3.5*z+4,23,ten,'pen',15);['Hai','Ba','Tư','Năm','Sáu','Bảy','CN'].forEach((t,i)=>s+=ch(24+i*z,50,t,i>5?'pen':'accent',12.5));for(let k=1;k<=n;k++){const i=thu+k-1,x=24+(i%7)*z,y=76+Math.floor(i/7)*28;if(D.includes(k))s+=`<circle cx="${x}" cy="${y-5}" r="12.5" fill="var(--pen)" fill-opacity=".16" stroke="var(--pen)" stroke-width="1.8"/>`;s+=T(x,y,k,D.includes(k)?B7:'',14)}return bao(7*z+8,(Math.ceil((thu+n)/7)+1)*28+40,ten,s,340)};
/* thước chia mi-li-mét, đoạn thẳng dài mm */
const thuocMm=(mm,n=5)=>{const z=60,X=v=>14+v*z/10;let s=`<rect x="4" y="34" width="${n*z+20}" height="42" rx="5" fill="#f4d98b" stroke="#8a6412"/>`;for(let i=0;i<=n*10;i++)s+=`<path d="M${F(X(i))} 34v${i%10?i%5?7:11:15}" stroke="#4a3608" stroke-width="${i%10?.9:1.4}"/>`+(i%10?'':`<text x="${F(X(i))}" y="66" text-anchor="middle" font-size="14" font-weight="700" fill="#4a3608">${i/10}</text>`);return bao(n*z+28,82,`Thước chia mi-li-mét, đoạn thẳng dài ${mm} mm`,s+`<path d="M${X(0)} 28H${F(X(mm))}" stroke="var(--pen)" stroke-width="4" stroke-linecap="round"/>`+ch(X(mm)/2+7,18,`${mm} mm`,'pen'),400)};
/* quãng đường A – B với chữ vận tốc, thời gian, quãng đường */
const duong=(v,t,s,A='A',C='B',bo)=>bao(340,92,`Quãng đường từ ${A} đến ${C}`,d('M26 52H314','currentColor',7,'stroke-opacity=".22"')+(bo?`<g fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="62" cy="15" r="5" fill="var(--accent)" fill-opacity=".5"/><path d="M61 21L58 34L66 41L64 50M58 34L52 42L45 48M60 24L51 30M60 24L70 30"/></g>`:`<path d="M44 46h34l-6 -12h-20z" fill="var(--accent)" fill-opacity=".6" stroke="var(--accent)" stroke-width="1.6"/><path d="M36 46h52v-2q0 -8 -10 -9h-32q-10 1 -10 9z" fill="var(--accent)" fill-opacity=".45"/><circle cx="50" cy="47" r="5.5" fill="currentColor"/><circle cx="76" cy="47" r="5.5" fill="currentColor"/>`)+d('M98 40H142','pen',2.2)+mui(150,40,0,'pen')+ch(126,29,v,'pen')+ch(248,38,t,'ok')+ch(20,84,A)+ch(320,84,C)+d('M30 64v6H310v-6','accent',1.6)+ch(170,88,s,'accent'),410);
/* xúc xắc, đồng xu, hộp bi */
const xucXac=(L=[1,2,3,4,5,6])=>{const G={1:[[1,1]],2:[[0,0],[2,2]],3:[[0,0],[1,1],[2,2]],4:[[0,0],[2,0],[0,2],[2,2]],5:[[0,0],[2,0],[1,1],[0,2],[2,2]],6:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]};return bao(L.length*50,46,'Mặt xúc xắc: '+L.join(', ')+' chấm',L.map((n,k)=>`<rect x="${4+k*50}" y="3" width="40" height="40" rx="8" fill="#fffdf8" stroke="#6b5a3e" stroke-width="1.8"/>`+G[n].map(([x,y])=>`<circle cx="${14+k*50+x*10}" cy="${13+y*10}" r="4" fill="#c2382b"/>`).join('')).join(''),L.length*56)};
const xu=s=>{const L=[...s],c=Math.min(10,L.length);return bao(c*34+2,Math.ceil(L.length/c)*34+2,'Kết quả tung đồng xu: '+L.join(', '),L.map((v,i)=>`<circle cx="${18+(i%c)*34}" cy="${18+Math.floor(i/c)*34}" r="14" fill="var(--${v==='S'?'accent':'ok'})" fill-opacity=".22" stroke="var(--${v==='S'?'accent':'ok'})" stroke-width="1.8"/>`+ch(18+(i%c)*34,23+Math.floor(i/c)*34,v)).join(''),Math.min(400,c*38))};
const MB={x:'#2f86d6',d:'#d8453a',v:'#e0a92a'},hopBi=(s,t)=>{const L=[...s],c=Math.ceil(L.length/2);return bao(118,t?98:76,'Hộp bi: '+L.length+' viên',`<path d="M6 14V66q0 6 6 6H106q6 0 6 -6V14" fill="var(--surface)" stroke="currentColor" stroke-width="2.2"/>`+L.map((m,i)=>`<circle cx="${F(59+(i%c-(c-1)/2)*24)}" cy="${58-Math.floor(i/c)*24}" r="10.5" fill="${MB[m]}" stroke="#00000055"/>`).join('')+(t?ch(59,92,t,'',13.5):''),150)};
/* nhân phân số: chia hình chữ nhật b cột, d hàng, phần lấy a cột c hàng */
const nhanPS=(a,b,c,e)=>{const w=240/b,h=Math.min(34,120/e);let s='';for(let i=0;i<e;i++)for(let j=0;j<b;j++){const k=j<a&&i<c;s+=`<rect x="${F(4+j*w)}" y="${F(4+i*h)}" width="${F(w)}" height="${F(h)}" fill="var(--${k?'pen':j<a?'accent':'surface'})" fill-opacity="${k?.5:j<a?.22:1}" stroke="currentColor" stroke-width="1.1"/>`}return bao(248,F(e*h+8),`Hình chữ nhật chia ${b*e} ô bằng nhau, lấy ${a*c} ô`,s,300)};
/* hình khai triển */
const khaiTrien=(a,b,c,t={})=>{const k=Math.min(26,190/(2*b+2*c+.01),300/(2*a+2*b+.01)*1.0),x=6,y=6,m=(X,Y,w,h,f)=>`<rect x="${F(x+X*k)}" y="${F(y+Y*k)}" width="${F(w*k)}" height="${F(h*k)}" fill="var(--${f})" fill-opacity=".22" stroke="currentColor" stroke-width="1.7"/>`;const W=2*(a+b)*k+12,HH=(2*b+c)*k+12;return bao(F(W),F(HH),t.ten||'Hình khai triển của hình hộp',m(0,b,a,c,'accent')+m(a,b,b,c,'ok')+m(a+b,b,a,c,'accent')+m(2*a+b,b,b,c,'ok')+m(0,0,a,b,'pen')+m(0,b+c,a,b,'pen')+(t.chu||[]).map(([X,Y,s])=>ch(x+X*k,y+Y*k+5,s,'',13.5)).join(''),Math.min(400,W*1.15))};
/* các bước có số thứ tự, xếp dọc */
const buoc=(...L)=>bao(330,L.length*42+2,'Các bước: '+L.join('; '),L.map((t,i)=>o(30,4+i*42,296,32,'line')+`<circle cx="18" cy="${20+i*42}" r="13" fill="var(--accent)"/><text x="18" y="${25+i*42}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--surface)">${i+1}</text>`+trai(42,25+i*42,t,'',14)+(i?d(`M18 ${-8+i*42}V${5+i*42}`,'accent'):'')).join(''),390);
/* thẻ chữ xếp hàng: L [[chữ to, chữ nhỏ]] */
const the=(L,c)=>{const w=Math.max(66,...L.map(([a,b])=>Math.max(dai(a)*11,dai(b||'')*7.4)+16)),n=c||Math.min(L.length,Math.floor(400/(w+6))),h=L.some(v=>v[1])?54:38;return bao(F(n*(w+6)),Math.ceil(L.length/n)*(h+6),L.map(v=>v.filter(Boolean).join(': ')).join('; '),L.map(([a,b],i)=>{const x=3+(i%n)*(w+6),y=3+Math.floor(i/n)*(h+6);return o(x,y,w,h,'accent')+ch(x+w/2,y+25,a,'',18)+(b?ch(x+w/2,y+45,b,'pen',12.5):'')}).join(''),Math.min(440,n*(w+6)*1.1))};
/* đồng hồ hai kim kèm góc tô */
/* gạch đếm: mỗi nhóm 5 vạch, vạch thứ năm gạch chéo */
const vach=n=>{let p='';for(let i=0;i<n;i++){const x=4+Math.floor(i/5)*34+(i%5)*6;p+=i%5===4?`M${x-26} 20L${x-2} 4`:`M${x} 3V21`}const w=Math.ceil(n/5)*34;return`<svg viewBox="0 0 ${w} 24" width="${w}" height="24" role="img" aria-label="${n} vạch" style="display:inline-block;vertical-align:middle"><path d="${p}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`};
return{...H,vach,bang:R=>`<div class="giua">${bang(R)}</div>`,xep,chu,hang,xich,may,lamTron,soSo,lop3,ve,thuocGoc,eke,doan,nhietKe,can,binh,tien,lich,thuocMm,duong,xucXac,xu,hopBi,nhanPS,khaiTrien,buoc,the,ch,trai,d,mui,o};
})();
/* Hình cho lời giải câu tự luyện và ví dụ mẫu lớp 3 – 5. V: ve-35.js. Chạy lúc dựng trang và trên máy học sinh (hoc/ve.js).
   hinh({de,giai}) đọc đề và lời giải, trả {so: sơ đồ, hình của bài toán, tinh: đặt tính theo cột, truoc: '', sau: cả hai}. Không chắc thì để trống, không đoán. */
const taoV35=V=>{
const {dt,chia,sd,bg,may,xich,lamTron,hang,lop3,ve,hopKT,duong,canh,N,chu}=V;
/* chữ trơn, số liền không cách, phân số a/b */
const tron=s=>String(s).replace(/<svg[\s\S]*?<\/svg>|<table[\s\S]*?<\/table>/g,' ').replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>|\[([^|\]]+)\|([^\]]+)\]/g,(_,a,b,c,d)=>` ${a||c}/${b||d}`).replace(/<\/(p|li|div)>/g,' ').replace(/<sup>2<\/sup>/g,'²').replace(/<sup>3<\/sup>/g,'³').replace(/<[^>]+>/g,'').replace(/&nbsp;|\u00a0/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/(\d) (?=\d{3}(?!\d))/g,'$1').replace(/\s+/g,' ').trim();
const so=s=>+String(s).replace(',','.'),bon=s=>s.replace(/[,.]/g,'').replace(/^0+|0+$/g,'').length||1,tp=s=>(String(s).split(',')[1]||'').length;
const gan=(a,b)=>Math.abs(a-b)<1e-7*Math.max(1,Math.abs(a));
const nguyen=(s,k)=>BigInt(s.replace(',','')+'0'.repeat(k-tp(s)));
/* ---- đặt tính ---- */
function nhanCot(a,b,c){
  if(bon(b)>bon(a)||bon(a)===bon(b)&&a.length<b.length)[a,b]=[b,a];const A=a.replace(',','').replace(/^0+(?=\d)/,''),B=b.replace(',','').replace(/^0+(?=\d)/,''),k=tp(a)+tp(b),r=[];
  [...B].reverse().forEach((d,i)=>{if(d!=='0')r.push(String(+d*+A)+' '.repeat(i))});
  let t=String(BigInt(A)*BigInt(B));if(k){t=t.padStart(k+1,'0');t=t.slice(0,-k)+','+t.slice(-k)}if(!gan(so(t),so(c)))return'';
  return dt(a,'×',b,t,r.length>1?r:[]);
}
function chiaCot(a,b,c,du){
  let A=a,B=b;const k=tp(b);if(k){const t=tp(a);A=String(nguyen(a,Math.max(t,k)));if(t>k)A=A.padStart(t-k+1,'0'),A=A.slice(0,-(t-k))+','+A.slice(-(t-k));B=b.replace(',','').replace(/^0+/,'')}
  const D=+B;if(!D||D>999)return'';
  const C=[...A],p=C.indexOf(',');let r=0,q='',L=[],bd=0,cham=0;
  for(let j=0;j<C.length;j++){if(C[j]===','){if(!q)q='0';q+=',';cham=1;continue}
    r=r*10+ +C[j];const ng=!cham&&(p<0?C.length:p),cuoi=j===C.length-1;if(!q&&r<D&&!cham&&j<ng-1)continue;
    if(bd){/* hạ chữ số j xuống cạnh số dư */L.push([bd.du,j])}q+=Math.floor(r/D);bd={du:r%D};r%=D;if(cuoi)bd.j=j}
  let j=C.length-1;const hang0=[];if(r&&c.includes(',')||r&&cham){if(!cham){q+=',';}let n=0;while(r&&n<4&&q.split(',')[1].length<tp(c)){j++;hang0.push(1);L.push([r,j,'0']);r*=10;q+=Math.floor(r/D);r%=D;n++}bd={du:r,j}}
  const rows=L.map(([d,i,z])=>{const s=String(d)+(z||C[i]),e=i+1;return p>=0&&C[i-1]===','?String(d).padStart(i-1)+' '+(z||C[i]):s.padStart(e)});
  const qc=q[q.length-1];if(qc!=='0'||!L.length)rows.push(String(r).padStart(j+1));
  if(!gan(so(q),so(c))||(r||0)!==(du||0))return'';
  if(rows.length>7)return'';const h=chia(A,B,q,rows);return k?`<div class="cochu">${h}<p class="chuh">${N(a)} : ${N(b)} = ${N(A)} : ${N(B)}</p></div>`:h;
}
/* phép tính nhẩm được thì không cần đặt tính */
function kho(a,p,b,c){
  const x=so(a),y=so(b),z=Math.max(tp(a),tp(b)),u=z?a.replace(',',''):a,v=z?b.replace(',',''):b;
  if(p==='×')return bon(a)+bon(b)>2&&x>0&&y>0&&![a,b].some(t=>/^(0,0*)?10*$/.test(t));
  if(p===':'&&bon(a)===1&&bon(b)===1)return false;
  if(p===':')return!/^(0,0*)?10*$/.test(b)&&!/^(0,0*)?10*$/.test(a)&&(z>0?bon(c)>1||bon(a)>1:bon(c)>1||y>10);
  const i=nguyen(a,z),j=nguyen(b,z);let m=0;for(let t=i<j?i:j;t&&t%10n===0n;t/=10n)m++;const e=10n**BigInt(m),lon=(i>j?i:j)/e;return lon>=100n&&j/e>=10n&&i/e>=10n;
}
function cot(a,p,b,c,du){try{return p==='×'?nhanCot(a,b,c):p===':'?chiaCot(a,b,c,du):gan(p==='+'?so(a)+so(b):so(a)-so(b),so(c))?dt(a,p==='+'?'+':'-',b,c):''}catch(e){return''}}
const SO='\\d+(?:,\\d+)?',PT=new RegExp(`(?<![\\d/,(]|[+−×] | : )(${SO}) ([+−×:]) (${SO}) = (${SO})(?![\\d/]| [+−×:])(?: \\(dư (\\d+)\\))?`,'g');
function tinh(g,de){
  if(/nhẩm/.test(de))return'';const r=[],co=new Set();for(const m of g.matchAll(PT)){const [,a,p,b,c,du]=m,k=a+p+b;if(co.has(k)||!kho(a,p,b,c))continue;co.add(k);const h=cot(a,p,b,c,+du||0);if(h)r.push(h);if(r.length>2)break}
  return r.length>2?'':r.length>1?canh(...r):r[0]||'';
}
/* ---- sơ đồ, hình của bài toán ---- */
const DV='(?: ?([\\p{L}°%][\\p{L}/²³-]*))?',lay=(s,r)=>{const m=s.match(new RegExp(r,'iu'));return m&&m.slice(1)};
/* tên hai hàng của sơ đồ: [ít, nhiều] */
const goi=de=>/chiều rộng|rộng/.test(de)&&/chiều dài|dài/.test(de)?['Rộng','Dài']:/tuổi/.test(de)&&/con/i.test(de)&&/mẹ/i.test(de)?['Con','Mẹ']:/tuổi/.test(de)&&/con/i.test(de)&&/bố/i.test(de)?['Con','Bố']:0;
const goi2=de=>goi(de)||(/thứ nhất|lớp một|tổ một|tháng một|thùng một/i.test(de)&&/thứ hai|tổ hai|tháng hai|thùng hai/i.test(de)?['Thứ nhất','Thứ hai']:/sáng/i.test(de)&&/chiều/i.test(de)?['Sáng','Chiều']:/kho A|xã A/i.test(de)?['A','B']:/xanh/.test(de)&&/đỏ/.test(de)?0:0);
const HANG={'đơn vị':0,'chục':1,'trăm':2,'nghìn':3,'chục nghìn':4,'trăm nghìn':5,'triệu':6,'chục triệu':7,'trăm triệu':8,'phần mười':-1,'phần trăm':-2,'phần nghìn':-3};
const TEN=['Đơn vị','Chục','Trăm','Nghìn','Chục nghìn','Trăm nghìn','Triệu'],TENP=['Phần mười','Phần trăm','Phần nghìn'];
function hinhToan(de,g,coHinh){
  let m;const L=goi(de)||['Số bé','Số lớn'],cs=[...de.matchAll(/chữ số (\d)(?!\d)/g)].map(v=>v[1]),hg=lay(de,'chữ số (?:ở )?hàng ((?:chục |trăm )?nghìn|chục|trăm|đơn vị|phần mười|phần trăm|phần nghìn)');
  /* làm tròn */
  if(m=lay(de,`làm tròn (?:số |số đo )?(${SO})(?: đồng)? đến hàng ([\\p{L} ]+?)(?: thì| được|,|\\.|\\?|$)`)){const h=HANG[m[1].toLowerCase().trim()],n=m[0].split(',')[0].length;if(h!=null&&!/rồi|tổng|hiệu/.test(de)){const i=h>=0?n-1-h:n-1-h,L=m[0].replace(',','').length;if(i>=0&&i+1<L){const e=10**h,x=so(m[0]),v=Math.floor(x/e+.5+1e-9)*e,t=h<0?v.toFixed(-h).replace('.',','):String(Math.round(v));if(g.replace(/ /g,'').includes(String(+v.toFixed(3)).replace('.',',')))return lamTron(m[0],i,N(t))}}}
  /* giá trị chữ số theo hàng */
  if((m=lay(de,`(?:trong|của) số (${SO}),? .*chữ số`)||lay(de,`chữ số .*(?:trong|của) số (${SO})`))&&/hàng|lớp|giá trị/.test(de+g)){const [a,b='']=m[0].split(',');if(a.length>6&&!b)return a.length<10&&/lớp|hàng|giá trị/.test(de)?lop3(a.replace(/\B(?=(\d{3})+$)/g,' ')):'';if(a.length+b.length<=6&&b.length<4){const cot=[...TEN.slice(0,a.length).reverse(),...TENP.slice(0,b.length)],k=a+b;cot.to=hg?[cot.findIndex(t=>t.toLowerCase()===hg[0].toLowerCase())]:cs.filter(v=>k.split(v).length===2).map(v=>k.indexOf(v));return hang(cot,k)}}
  /* tìm số chưa biết */
  if((m=lay(de,`(?:^|: ?|thích hợp:? |trống:? )□ ([+−×:]) (${SO}) = (${SO})(?! [+−×:]|\\d|/| \\()`)))return may('□',`${m[0]} ${N(m[1])}`,N(m[2]),`${{'+':'−','−':'+','×':':',':':'×'}[m[0]]} ${N(m[1])}`);
  if(coHinh)return'';
  /* tổng – hiệu */
  if((m=lay(g,`\\((${SO}) ([+−]) (${SO})\\) : 2 = ${SO}`))&&/hiệu|hơn|kém/.test(de)&&/tổng|tất cả|cả hai|nửa chu vi|chu vi|cả |hai/i.test(de)&&!/trung bình|hình thang/.test(de)&&so(m[0])>so(m[2]))return sd([[L[1],5],[L[0],4]],{tong:N(m[0]),hieu:[1,N(m[2])]});
  /* tổng – tỉ, hiệu – tỉ */
  if(m=lay(g,'(tổng|hiệu) số phần(?: bằng nhau)?(?: là)?:? (\\d+) ([+−]) (\\d+) = (\\d+)')){const [k,x,,y,t]=m,a=Math.max(+x,+y),b=Math.min(+x,+y);let T=lay(g,`(${SO}) : ${t}(?!\\d)`);if(a<=12&&T){T=N(T[0]);return/tổng/i.test(k)?sd([[L[0],b,'?'],[L[1],a,'?']],{tong:T}):sd([[L[1],a,'?'],[L[0],b,'?']],{hieu:[1,T]})}}
  if(/nào (?:có|đi|chạy|lớn|nhanh|dài|bé|rộng|nặng)|hơn kém nhau/.test(de))return'';
  /* chuyển động */
  if(/vận tốc|km\/h|m\/s/.test(de+g)&&!/đổi|đuổi|ngược|gặp|xuôi|lần lượt|giờ đầu|thứ nhất/i.test(de)&&(de.match(/km\/h|m\/s/g)||[]).length<2){
    const v=lay(de,`(${SO}) (km/h|m/s|m/phút)`),s=lay(de,`(?:dài|đi được|chạy được|quãng đường|đi|bay được|bơi được|chạy|được)(?: hết| là| dài)*(?: quãng đường| đoạn đường)?(?: dài)? (${SO}) (km|m)(?![/\\p{L}²])`),t=lay(de,`(?:trong|hết|sau|mất|đi) (?:thời gian )?((?:${SO} giờ(?: ${SO} phút)?|${SO} phút(?: ${SO} giây)?|${SO} giây))(?! \\d| sáng| chiều)`);
    if((!!v)+(!!s)+(!!t)===2&&!/ rồi | nghỉ|tiếp|còn lại|khởi hành|lúc /.test(de)){const dv=v?v[1]:(lay(de+' '+g,'(km/h|m/s|m/phút)')||[''])[0];return duong(v?`${N(v[0])} ${v[1]}`:`? ${dv}`.trim(),t?t[0]:'? '+(/km/.test(dv)?'giờ':/phút/.test(dv)?'phút':'giây'),s?`${N(s[0])} ${s[1]}`:'? '+(/km/.test(dv)?'km':'m'),'A','B',/đi bộ|người|[Cc]hạy|vận động viên/.test(de)&&!/ô tô|xe|tàu/.test(de))}}
  /* hộp chữ nhật, hình phẳng */
  if(/hình hộp chữ nhật|dạng hình hộp|bể|thùng|hộp/.test(de)&&(m=lay(de,`(?:chiều )?dài (?:là )?(${SO}) (mm|cm|dm|m)(?![\\p{L}²³]).{0,14}?rộng (?:là )?(${SO}) (mm|cm|dm|m)(?![\\p{L}²³]).{0,20}?cao (?:là )?(${SO}) (mm|cm|dm|m)(?![\\p{L}²³])`)))return hopKT(`${N(m[0])} ${m[1]}`,`${N(m[2])} ${m[3]}`,`${N(m[4])} ${m[5]}`);
  if(/hình lập phương/.test(de)&&(m=lay(de,`cạnh (?:dài |là )?(${SO}) (mm|cm|dm|m)(?![\\p{L}²³])`))&&!/gấp|nhỏ/.test(de))return lapPhuong(`${N(m[0])} ${m[1]}`);
  if(/hình thang/.test(de)&&(m=lay(de,`(?:đáy là|đáy|đáy dài) (${SO}) (?:(cm|dm|m|mm) )?và (${SO}) (cm|dm|m|mm),? .{0,16}cao (?:là )?(${SO}) (cm|dm|m|mm)`))){const [a,,b,u,h,w]=m,M=Math.max(so(a),so(b)),n=Math.min(so(a),so(b));return hinhThang(`${N(n)} ${u}`,`${N(M)} ${u}`,`${N(h)} ${w}`)}
  if(/tam giác/.test(de)&&(m=lay(de,`đáy (?:là |dài )?(${SO}) (cm|dm|m|mm)(?![\\p{L}²]),? .{0,14}cao (?:tương ứng )?(?:là )?(${SO}) (cm|dm|m|mm)(?![\\p{L}²])`)))return tamGiac(`${N(m[0])} ${m[1]}`,`${N(m[2])} ${m[3]}`);
  if(/hình tròn|đường tròn/.test(de)&&(m=lay(de,`(bán kính|đường kính)(?: là| dài)? (${SO}) (cm|dm|m|mm)(?![\\p{L}²])`))&&!/hình vuông|chữ nhật|xếp/.test(de))return hinhTron(`${N(m[1])} ${m[2]}`,/bán/i.test(m[0]));
  if(/hình chữ nhật/.test(de)&&!/hộp|bình hành|hình vuông|tròn/.test(de)&&(m=lay(de,`(?:chiều )?dài (?:là )?(${SO}) (mm|cm|dm|m|km)(?![\\p{L}²³]),? .{0,14}?rộng (?:là )?(${SO}) (mm|cm|dm|m|km)(?![\\p{L}²³])`)))return chuNhat(`${N(m[0])} ${m[1]}`,`${N(m[2])} ${m[3]}`,so(m[2])/so(m[0]));
  if(/hình vuông/.test(de)&&!/chữ nhật|tròn|tam giác|ghép|viên/.test(de)&&(m=lay(de,`cạnh (?:dài |là )?(${SO}) (mm|cm|dm|m|km)(?![\\p{L}²³])`)))return vuong(`${N(m[0])} ${m[1]}`);
  /* phân số: quy đồng rồi cộng, trừ, so sánh */
  if((m=lay(g,'(?:^|[=: ])(\\d+)/(\\d+) ([+−]) (\\d+)/\\2 = (\\d+)/\\2(?!\\d)'))&&+m[1]<=16&&+m[1]>1&&+m[0]<=+m[1]&&+m[4]<=+m[1])return bang2(+m[0],+m[3],+m[1],m[2]==='−');
  /* phân số của một số */
  if((m=lay(g,`(?<![\\d,/]|[\\d×:] )(${SO}) × (\\d+)/(\\d+) = (${SO})`)||lay(g,`(?<![\\d,/]|[\\d×:] )(${SO}) : (\\d+) × (\\d+) = (${SO})`)))
    {const n=/\//.test(g.match(/× \d+\/\d+/)||'')?[m[0],m[2],m[1]]:[m[0],m[1],m[2]];if(+n[1]<=10&&+n[2]<+n[1]&&/\d\/\d/.test(de))return sd([['Tất cả',+n[1],N(n[0])],['Cần tìm',+n[2],'?']])}
  if((m=lay(de,`1/(\\d+) (?:của|số) .*?(${SO})`))&&+m[0]<=10&&g.includes(`${m[1]} : ${m[0]} =`))return sd([['Tất cả',+m[0],N(m[1])],['Cần tìm',1,'?']]);
  /* phần trăm của một số */
  if((m=lay(g,`(${SO}) × (${SO}) : 100 = (${SO})`))&&so(m[1])<100&&/%/.test(de))return phanTram(so(m[1]),`${m[1]}%`,N(m[0]));
  /* gấp, giảm, nhiều hơn, ít hơn */
  const T=goi2(de)||['Số bé','Số lớn'],ba=/thứ ba|cuối cùng/.test(de),hoiCa=/tất cả|cả hai|cả ngày|hai ngày|hai thùng/.test(de.split(/Hỏi/).pop());
  if((m=lay(de,`(${SO})${DV}.*?gấp (?:lên )?(\\d+) lần`))&&+m[2]<=9&&/thứ hai|bao to|còn lại|chiều|kho B|mẹ|bố|xe sau|đỏ|chị|anh/i.test(de)&&g.includes(`${m[0]} × ${m[2]}`)&&!ba&&!/tỉ số|rồi/.test(de))return sd([[T[0],1,`${N(m[0])}${m[1]?' '+m[1]:''}`],[T[1],+m[2],'?']],hoiCa?{tong:'?'}:{});
  if((m=lay(de,`(${SO})${DV}.*?giảm (?:đi )?(\\d+) lần`))&&+m[2]<=9&&g.includes(`${m[0]} : ${m[2]}`)&&!/rồi/.test(de))return sd([[goi2(de)?T[0]:'Ban đầu',+m[2],`${N(m[0])}${m[1]?' '+m[1]:''}`],[goi2(de)?T[1]:'Giảm còn',1,'?']]);
  /* rút về đơn vị */
  if((m=lay(g,`(${SO}) : (${SO}) = (${SO})[^\\d]{1,20}?.*?\\3 × (${SO}) = (${SO})`))&&/như thế|như vậy|như nhau/.test(de)&&so(m[1])<100&&so(m[3])<1000)return xich([N(m[0]),N(m[2]),N(m[4])],[`: ${N(m[1])}`,`× ${N(m[3])}`]);
  if((m=lay(g,`(${SO}) : (${SO}) = (${SO})[^\\d]{1,20}?.*?(${SO}) : \\3 = (${SO})`))&&/như thế|như vậy|như nhau/.test(de))return xich([N(m[0]),`1 phần: ${N(m[2])}`],[`: ${N(m[1])}`]);
  /* nhiều hơn, ít hơn */
  if((m=lay(g,`(?<![\\d,/]|[\\d×:+−(] )(${SO}) ([+−]) (${SO}) = `))&&!ba){const q=lay(de,`(${SO})${DV}[^.?]*?(?:nhiều|dài|nặng|cao|đắt|ít|ngắn|nhẹ|thấp|rẻ|rộng|xa)? ?(?:hơn|kém) [^.?\\d]{0,40}(${SO})`);if(q&&q[0]===m[0]&&q[2]===m[2]&&so(m[2])<so(m[0])){const t=`${N(m[0])}${q[1]?' '+q[1]:''}`,U=goi2(de)||['Đã biết','Cần tìm'],y=hoiCa?{tong:'?'}:{};return m[1]==='+'?sd([[U[0],4,t],[U[1],4,'',N(m[2])]],y):sd([[U[0],5,t],[U[1],4,'?']],{...y,hieu:[1,N(m[2])]})}}
  return'';
}
const chuNhat=(a,b,t)=>{const h=Math.max(40,Math.min(110,172*t));return ve(270,h+44,`Hình chữ nhật ${a}, ${b}`,[['p',[[12,10],[184,10],[184,10+h],[12,10+h]],'accent'],['t',98,h+32,a],['t',196+b.length*4,15+h/2,b]],290)};
const vuong=a=>ve(170,140,`Hình vuông cạnh ${a}`,[['p',[[38,10],[132,10],[132,104],[38,104]],'accent'],['t',85,126,a]],180);
const tamGiac=(a,h)=>ve(250,150,`Hình tam giác đáy ${a}, chiều cao ${h}`,[['p',[[96,14],[22,112],[228,112]],'accent'],['l',96,14,96,112,'pen'],['v',96,112,0,90],['t',125,136,a],['t',102+h.length*4.4,78,h,'pen',13]],280);
const hinhThang=(a,b,h)=>ve(260,160,`Hình thang hai đáy ${a}, ${b}, chiều cao ${h}`,[['p',[[74,26],[166,26],[236,122],[24,122]],'accent'],['l',90,26,90,122,'pen'],['v',90,122,0,90],['t',120,18,a],['t',130,146,b],['t',97+h.length*4.4,80,h,'pen',13]],290);
const hinhTron=(t,r)=>ve(190,160,`Hình tròn ${r?'bán kính':'đường kính'} ${t}`,[['c',95,80,68,'accent'],['.',95,80],['l',r?95:27,80,163,80,'pen'],['t',r?129:95,70,t,'pen',13.5]],210);
const lapPhuong=a=>ve(190,170,`Hình lập phương cạnh ${a}`,[['p',[[20,50],[120,50],[120,150],[20,150]],'accent','accent'],['p',[[20,50],[58,16],[158,16],[120,50]],'accent','accent'],['p',[[120,50],[158,16],[158,116],[120,150]],'accent','accent'],['l',20,150,58,116,'currentColor',1],['l',58,116,158,116,'currentColor',1],['l',58,116,58,16,'currentColor',1],['t',70,166,a]],200);
const bang2=(a,b,n,tru)=>{const w=290/n;let s='';for(let i=0;i<n;i++){const k=tru?(i<a-b?'accent':i<a?'pen':'surface'):i<a?'accent':i<a+b?'pen':'surface',x=4+i*w;s+=`<rect x="${x.toFixed(1)}" y="4" width="${w.toFixed(1)}" height="34" fill="var(--${k})" fill-opacity="${k==='surface'?1:.42}" stroke="currentColor" stroke-width="1.1"/>`+(tru&&k==='pen'?`<path d="M${(x+3).toFixed(1)} 35L${(x+w-3).toFixed(1)} 7" stroke="var(--pen)" stroke-width="2.2"/>`:'')}return chu(V.bao(298,42,`Băng giấy chia ${n} phần bằng nhau`,s,330),`${a}/${n} ${tru?'−':'+'} ${b}/${n} = ${tru?a-b:a+b}/${n}`)};
const phanTram=(p,x,t)=>{const m=3*p;return V.bao(308,82,`${x} của ${t}`,V.ch(154,16,`100%: ${t}`)+`<rect x="4" y="24" width="${m}" height="32" fill="var(--pen)" fill-opacity=".35" stroke="currentColor" stroke-width="1.2"/><rect x="${4+m}" y="24" width="${300-m}" height="32" fill="var(--surface)" stroke="currentColor" stroke-width="1.2"/>`+V.ch(Math.max(4+m/2,34),76,`${x}: ?`,'pen'),340)};
/* hình có ghi số chưa có trong đề (nửa chu vi, thể tích vừa tính…) thì để ở lời giải */
const soLa=(h,de)=>{const lien=t=>t.replace(/(\d)[ \u00a0\u202f](?=\d{3}(?!\d))/g,'$1'),co=new Set(lien(de).match(/\d+(?:,\d+)?/g)||[]);return[...h.matchAll(/>([^<>]+)</g)].some(m=>(lien(m[1]).replace('100%','').match(/\d+(?:,\d+)?/g)||[]).some(n=>!co.has(n)))};
function hinh({de,giai}){
  const d=tron(de),g=tron((giai||[]).join(' / ')),so_=hinhToan(d,g,/<svg/.test(de)),t=tinh(g,d);
  return{so:so_,tinh:t,lo:/^<div[^>]*><svg[^>]*aria-label="(Làm tròn|Bảng hàng|Sơ đồ: )|Băng giấy/.test(so_)||soLa(so_,d),truoc:'',sau:so_+t};
}
return{hinh,tron,cot,chiaCot,nhanCot};
};

return taoV35(V)})();
