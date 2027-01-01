/* Hình tĩnh cho trang bài học lớp 1 – 5, dùng màu của trang nên hợp cả nền sáng lẫn tối. Hình phẳng có cạnh, đường cao: dùng thêm hinh.js. */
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
module.exports={PS,khoiLP,hopKT,tia,sd,bg,luoi,bang,dt,chia,dh,canh,vat,que,o10,mang,nhom,tach,N,bao,T};
