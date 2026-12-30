/* Hình tĩnh cho trang bài học, dùng màu của trang nên hợp cả nền sáng lẫn tối. Mỗi hàm trả về HTML, bài gọi thẳng ở mục hinh hoặc h. */
const F=v=>+v.toFixed(1),dg=(g,r=1,c=[0,0])=>[c[0]+r*Math.cos(g*Math.PI/180),c[1]+r*Math.sin(g*Math.PI/180)];
const bao=(w,h,ten,s,rong=w)=>`<div class="cong" style="max-width:${rong}px"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${ten}">${s}</svg></div>`;
const chu=(x,y,s,o='')=>`<text x="${F(x)}" y="${F(y)}" text-anchor="middle" fill="currentColor" font-size="15" paint-order="stroke" stroke="var(--bg)" stroke-width="${/^[A-ZΩa-z]′?$/.test(s)?4:0}"${/^[A-ZΩa-z]′?$/.test(s)?' font-style="italic" font-family="Times New Roman,serif" font-weight="700"':''} ${o}>${s}</text>`;
/* hình phẳng. P: tên điểm → toạ độ (đơn vị tuỳ ý, trục y hướng lên). o: tron [[tâm, bán kính, lớp?]], noi/mo/dam ['AB'] (nét thường, nét đứt, nét đậm màu), mui ['AB'] hoặc [['AB','ok']] mũi tên vectơ,
   vuong ['BAC'] góc vuông tại chữ giữa, goc [['BAC','70°']], cung [[tâm,r,từ,đến]] tô đỏ, chu [[x,y,'chữ']], lech {A:[dx,dy]}, an ['X'] điểm không ghi tên, tia ['x'] ghi tên mà không chấm điểm (đầu tia, đầu đường thẳng) */
const muiTen=(p,q,l='accent')=>{const d=[q[0]-p[0],q[1]-p[1]],n=Math.hypot(...d),u=[d[0]/n,d[1]/n],g=[q[0]-u[0]*11,q[1]-u[1]*11];return`<path d="M${p.map(F)}L${g.map(F)}" stroke="var(--${l})" stroke-width="2.6"/><path d="M${q.map(F)}L${F(g[0]-u[1]*4.6)} ${F(g[1]+u[0]*4.6)}L${F(g[0]+u[1]*4.6)} ${F(g[1]-u[0]*4.6)}Z" fill="var(--${l})"/>`};
function phang(ten,P,o={}){
  const xs=[],ys=[];for(const k in P){xs.push(P[k][0]);ys.push(P[k][1])}for(const [t,r] of o.tron||[]){const c=P[t]||t;xs.push(c[0]-r,c[0]+r);ys.push(c[1]-r,c[1]+r)}
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),W=o.w||240,le=26,k=(W-2*le)/(x1-x0),H=(y1-y0)*k+2*le,S=p=>[le+(p[0]-x0)*k,le+(y1-p[1])*k],Q={};for(const n in P)Q[n]=S(P[n]);
  const tam=S(o.tam||[(x0+x1)/2,(y0+y1)/2]),L=(t,st)=>`<path d="M${Q[t[0]].map(F)}L${Q[t[1]].map(F)}" ${st}/>`;let s='';
  for(const [t,r,l] of o.tron||[]){const c=S(P[t]||t);s+=`<circle cx="${F(c[0])}" cy="${F(c[1])}" r="${F(r*k)}" fill="none" stroke="var(--${l||'muted'})" stroke-width="1.8"/>`}
  for(const [t,r,a,b] of o.cung||[]){const p=S(dg(a,r,P[t])),q=S(dg(b,r,P[t]));s+=`<path d="M${p.map(F)}A${F(r*k)} ${F(r*k)} 0 ${b-a>180?1:0} 0 ${q.map(F)}" fill="none" stroke="var(--pen)" stroke-width="4.5"/>`}
  if(o.to)s+=`<path d="M${o.to.map(n=>Q[n].map(F)).join('L')}Z" fill="var(--accent-soft)"/>`;
  for(const t of o.noi||[])s+=L(t,'stroke="currentColor" stroke-width="1.8"');for(const t of o.dam||[])s+=L(t,'stroke="var(--accent)" stroke-width="2.6"');for(const t of o.mo||[])s+=L(t,'stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="5 4"');for(const t of o.dut||[])s+=L(t,'stroke="var(--accent)" stroke-width="2.6" stroke-dasharray="6 5"');
  for(const m of o.mui||[]){const [t,l]=Array.isArray(m)?m:[m,'accent'];s+=muiTen(Q[t[0]],Q[t[1]],l)}
  const hg=(v,p)=>{const d=[Q[p][0]-Q[v][0],Q[p][1]-Q[v][1]],l=Math.hypot(...d);return[d[0]/l,d[1]/l]};
  for(const [a,v,b] of o.vuong||[]){const u=hg(v,a),w=hg(v,b),V=Q[v],m=11;s+=`<path d="M${F(V[0]+u[0]*m)} ${F(V[1]+u[1]*m)}l${F(w[0]*m)} ${F(w[1]*m)}l${F(-u[0]*m)} ${F(-u[1]*m)}" fill="none" stroke="var(--pen)" stroke-width="1.6"/>`}
  for(const [t,g,R=20] of o.goc||[]){const V=Q[t[1]],u=hg(t[1],t[0]),w=hg(t[1],t[2]),sw=u[0]*w[1]-u[1]*w[0]>0?1:0,m=[u[0]+w[0],u[1]+w[1]],l=Math.hypot(...m)||1;s+=`<path d="M${F(V[0]+u[0]*R)} ${F(V[1]+u[1]*R)}A${R} ${R} 0 0 ${sw} ${F(V[0]+w[0]*R)} ${F(V[1]+w[1]*R)}" fill="none" stroke="var(--pen)" stroke-width="1.8"/>`+(g?chu(V[0]+m[0]/l*(R+15),V[1]+m[1]/l*(R+15)+5,g,'style="font-size:13px"'):'')}
  for(const n in P){const p=Q[n],d=[p[0]-tam[0],p[1]-tam[1]],l=Math.hypot(...d);if(!(o.an||[]).includes(n)){const e=(o.lech||{})[n]||(l<6?[-11,-7]:[d[0]/l*15,d[1]/l*15]);s+=((o.tia||[]).includes(n)?'':`<circle cx="${F(p[0])}" cy="${F(p[1])}" r="3" fill="currentColor"/>`)+chu(p[0]+e[0],p[1]+e[1]+5,n)}}
  for(const [x,y,t] of o.chu||[]){const p=S([x,y]);s+=chu(p[0],p[1],t)}
  return bao(W,F(H),ten,s);
}
/* điểm trên đường tròn tâm O bán kính 1 theo góc: vong({A:210,B:330}) */
const vong=g=>Object.fromEntries([['O',[0,0]],...Object.entries(g).map(([k,v])=>[k,dg(v)])]);
/* bảng */
const bang=(dau,hang)=>`<div class="cuon"><table class="gt"><tr>${dau.map((h,i)=>i?`<td>${h}</td>`:`<th scope="row">${h}</th>`).join('')}</tr>${hang.map(r=>`<tr>${r.map((h,i)=>i?`<td>${h}</td>`:`<th scope="row">${h}</th>`).join('')}</tr>`).join('')}</table></div>`;
/* biểu đồ cột (lien: cột liền nhau, nhãn nằm ở mép cột), kiểu đoạn thẳng khi duong = true; min: gốc trục đứng khác 0 */
function cot(ten,nhan,v,o={}){
  const W=380,H=230,l=42,d=o.truc?44:30,t=22,pw=W-l-10,ph=H-t-d,max=o.max||Math.ceil(Math.max(...v)*1.12),b=o.buoc||Math.max(1,Math.round(max/5)),mn=o.min||0,Y=u=>t+ph-ph*(u-mn)/(max-mn),bw=pw/(v.length+(o.lien?1:0)),X=i=>l+bw*(i+.5+(o.lien?.5:0));let s='';
  for(let u=mn;u<=max;u+=b)s+=`<path d="M${l} ${F(Y(u))}H${W-10}" stroke="var(--line)"/><text x="${l-7}" y="${F(Y(u)+4)}" text-anchor="end" fill="var(--muted)" font-size="12">${u}</text>`;
  if(o.duong)s+=`<path d="M${v.map((u,i)=>F(X(i))+' '+F(Y(u))).join('L')}" fill="none" stroke="var(--accent)" stroke-width="2.6"/>`+v.map((u,i)=>`<circle cx="${F(X(i))}" cy="${F(Y(u))}" r="4.5" fill="var(--accent)"/>`).join('');
  else s+=v.map((u,i)=>{const w=o.lien?bw:bw*.55;return`<rect x="${F(X(i)-w/2)}" y="${F(Y(u))}" width="${F(w)}" height="${F(Y(mn)-Y(u))}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>`}).join('');
  s+=v.map((u,i)=>chu(X(i)+(o.duong&&i&&i===v.length-1&&u<v[i-1]?16:o.duong&&!i?-6:0),Y(u)-(o.duong?11:7),String(u).replace('.',',')+(o.pt?'%':''),'style="font-size:13px;font-weight:700"')).join('')+`<path d="M${l} ${t-8}V${F(Y(mn))}H${W-10}" stroke="currentColor" stroke-width="1.5" fill="none"/>`;
  s+=nhan.map((n,i)=>chu(o.lien?l+bw*(i+.5):X(i),Y(mn)+17,String(n),'style="font-size:13px"')).join('')+(o.truc?chu(W/2+14,H-6,o.truc,'style="font-size:13px"'):'')+(o.dung?`<text x="4" y="11" fill="var(--muted)" font-size="12">${o.dung}</text>`:'');
  return bao(W,H,ten,s);
}
/* biểu đồ cột kép: v [[số liệu 1], [số liệu 2]], ten2 [tên 1, tên 2], o như cot */
function cotKep(ten,nhan,v,ten2,o={}){
  const W=380,H=252,l=42,t=22,ph=H-t-52,pw=W-l-10,max=o.max,Y=u=>t+ph-ph*u/max,bw=pw/nhan.length,w=bw*.32,M=[['var(--accent-soft)','var(--accent)'],['var(--ok)','var(--ok)']];let s='';
  for(let u=0;u<=max;u+=o.buoc)s+=`<path d="M${l} ${F(Y(u))}H${W-10}" stroke="var(--line)"/><text x="${l-7}" y="${F(Y(u)+4)}" text-anchor="end" fill="var(--muted)" font-size="12">${u}</text>`;
  nhan.forEach((n,i)=>{const x=l+bw*(i+.5);v.forEach((d,j)=>{s+=`<rect x="${F(x+(j-1)*w)}" y="${F(Y(d[i]))}" width="${F(w)}" height="${F(Y(0)-Y(d[i]))}" fill="${M[j][0]}" stroke="${M[j][1]}" stroke-width="1.6"/>`+chu(x+(j-.5)*w,Y(d[i])-6,String(d[i]),'style="font-size:13px;font-weight:700"')});s+=chu(x,Y(0)+17,String(n),'style="font-size:13px"')});
  s+=`<path d="M${l} ${t-8}V${F(Y(0))}H${W-10}" stroke="currentColor" stroke-width="1.5" fill="none"/>`+(o.dung?`<text x="4" y="11" fill="var(--muted)" font-size="12">${o.dung}</text>`:'')+ten2.map((n,j)=>`<rect x="${90+j*120}" y="${H-20}" width="14" height="14" rx="2" fill="${M[j][0]}" stroke="${M[j][1]}" stroke-width="1.6"/><text x="${110+j*120}" y="${H-8}" fill="currentColor" font-size="14">${n}</text>`).join('');
  return bao(W,H,ten,s);
}
/* biểu đồ hình quạt: muc [[tên, %]] */
function quat(ten,muc){
  const M=['var(--accent)','var(--ok)','var(--pen)','var(--muted)'];let a=90,s='';
  muc.forEach(([n,p],i)=>{const b=a-3.6*p,u=dg(a,80),w=dg(b,80),m=dg((a+b)/2,52);s+=`<path d="M95 95L${F(95+u[0])} ${F(95-u[1])}A80 80 0 ${p>50?1:0} 1 ${F(95+w[0])} ${F(95-w[1])}Z" fill="${M[i]}" stroke="var(--bg)" stroke-width="2"/><text x="${F(95+m[0])}" y="${F(100-m[1])}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--bg)">${p}%</text><rect x="205" y="${42+i*30}" width="16" height="16" rx="3" fill="${M[i]}"/><text x="230" y="${55+i*30}" fill="currentColor" font-size="14">${n}</text>`;a=b});
  return bao(330,190,ten,s);
}
/* hình khối: tru, non, cau (chữ ghi bán kính, chiều cao, đường sinh) */
const khoi=(s,ten)=>bao(220,210,ten,`<g fill="none" stroke="currentColor" stroke-width="1.8">${s[0]}</g>${s[1]}`,220),dut='stroke="var(--muted)" stroke-dasharray="5 4"';
const day=(y,rx,duoi)=>duoi?`<path d="M${110-rx} ${y}A${rx} 18 0 0 0 ${110+rx} ${y}"/><path d="M${110-rx} ${y}A${rx} 18 0 0 1 ${110+rx} ${y}" ${dut}/>`:`<ellipse cx="110" cy="${y}" rx="${rx}" ry="18"/>`;
const tru=(r='r',h='h')=>khoi([`${day(35,65)}${day(170,65,1)}<path d="M45 35V170M175 35V170"/><path d="M110 35V170H175" ${dut}/>`,chu(143,164,r)+chu(98,108,h)],'Hình trụ có bán kính đáy và chiều cao');
const non=(r='r',h='h',l='l')=>khoi([`${day(170,70,1)}<path d="M40 170L110 22L180 170"/><path d="M110 22V170H180" ${dut}/>`,chu(146,164,r)+chu(98,112,h)+chu(158,94,l)],'Hình nón có bán kính đáy, chiều cao và đường sinh');
const cau=(r='R')=>khoi([`<circle cx="110" cy="105" r="80"/><path d="M30 105A80 24 0 0 0 190 105"/><path d="M30 105A80 24 0 0 1 190 105" ${dut}/><path d="M110 105L170 52" ${dut}/>`,`<circle cx="110" cy="105" r="3" fill="currentColor"/>`+chu(134,72,r)+chu(98,110,'O')],'Hình cầu tâm O');
const hai=(p,q)=>`<div class="haip">${p}${q}</div>`;
/* mặt phẳng toạ độ. o: x [từ, đến], y [từ, đến], u số px một đơn vị (uy: riêng trục y), mien [[điểm…]] tô, ham [[f, từ, đến, màu, đứt?]], doan [[x1,y1,x2,y2, màu, đứt?]],
   vec [[x1,y1,x2,y2, màu]], tron [[x,y,r,màu]], diem [[x,y,'tên',dx,dy]], vx, vy số ghi trên trục, chu [[x,y,'chữ']] */
function doThi(ten,o){
  const u=o.u||30,uy=o.uy||u,[x0,x1]=o.x,[y0,y1]=o.y,W=(x1-x0)*u+30,H=(y1-y0)*uy+30,X=x=>15+(x-x0)*u,Y=y=>15+(y1-y)*uy,id='c'+ten.length+Math.round(W+H),net=(l,d)=>`fill="none" stroke="var(--${l||'accent'})" stroke-width="2.6"${d?' stroke-dasharray="6 5"':''}`;let s=`<clipPath id="${id}"><rect x="8" y="8" width="${F(W-16)}" height="${F(H-16)}"/></clipPath><g clip-path="url(#${id})">`;
  for(const m of o.mien||[])s+=`<path d="M${m.map(p=>F(X(p[0]))+' '+F(Y(p[1]))).join('L')}Z" fill="var(--accent-soft)"/>`;
  s+='</g>'+`<path d="M6 ${F(Y(0))}H${F(W-8)}M${F(X(0))} ${F(H-6)}V8" stroke="var(--muted)" stroke-width="1.5"/><path d="M${F(W-4)} ${F(Y(0))}l-9 -4v8zM${F(X(0))} 4l-4 9h8z" fill="var(--muted)"/>`+`<g clip-path="url(#${id})">`;
  for(const [f,a,b,l,d] of o.ham||[]){let p='';for(let i=0;i<=80;i++){const x=a+(b-a)*i/80;p+=(i?'L':'M')+F(X(x))+' '+F(Y(f(x)))}s+=`<path d="${p}" ${net(l,d)}/>`}
  for(const [a,b,c,d,l,t] of o.doan||[])s+=`<path d="M${F(X(a))} ${F(Y(b))}L${F(X(c))} ${F(Y(d))}" ${net(l,t)}/>`;
  for(const [a,b,r,l] of o.tron||[])s+=`<circle cx="${F(X(a))}" cy="${F(Y(b))}" r="${F(r*u)}" ${net(l)}/>`;
  s+='</g>';for(const [a,b,c,d,l] of o.vec||[])s+=muiTen([X(a),Y(b)],[X(c),Y(d)],l);
  const so=v=>String(v).replace('-','−').replace('.',',');
  for(const v of o.vx||[])s+=`<path d="M${F(X(v))} ${F(Y(0)-3)}v6" stroke="var(--muted)"/>`+chu(X(v),Y(0)+17,so(v),'style="font-size:12.5px"');for(const v of o.vy||[])s+=`<path d="M${F(X(0)-3)} ${F(Y(v))}h6" stroke="var(--muted)"/><text x="${F(X(0)-7)}" y="${F(Y(v)+4)}" text-anchor="end" fill="currentColor" font-size="12.5">${so(v)}</text>`;
  s+=chu(W-10,Y(0)-9,'x')+chu(X(0)+13,17,'y')+(o.kO?'':chu(X(0)-10,Y(0)+16,'O'));
  for(const [a,b,n,dx=12,dy=-9] of o.diem||[])s+=`<circle cx="${F(X(a))}" cy="${F(Y(b))}" r="3.6" fill="var(--pen)"/>`+(n?chu(X(a)+dx,Y(b)+dy+5,n):'');
  for(const [a,b,t] of o.chu||[])s+=chu(X(a),Y(b)+5,t,'style="font-size:14px"');
  return bao(F(W),F(H),ten,s,Math.max(230,F(W*1.05)));
}
/* trục số: khoang [[từ, đến, '[' hoặc '(', ']' hoặc ')', 'tên']] (null là vô cực), mỗi tập một hàng; so: các số ghi dưới trục */
function trucSo(ten,khoang,so,o={}){
  const W=380,a=Math.min(...so),b=Math.max(...so),X=v=>v===null?null:52+(v-a)*(W-104)/(b-a||1),y0=26+khoang.length*30;let s='';
  khoang.forEach(([p,q,m,n,t],i)=>{const y=26+i*30,l=X(p)??14,r=X(q)??W-18,k=['accent','ok','pen'][i%3];s+=`<path d="M${F(l)} ${y}H${F(r)}" stroke="var(--${k})" stroke-width="4"/>`;
    if(p!==null)s+=chu(l,y+6,m,`style="font-size:21px;font-weight:700;fill:var(--${k})"`)+`<path d="M${F(l)} ${y+8}V${y0}" stroke="var(--line)" stroke-dasharray="4 3"/>`;if(q!==null)s+=chu(r,y+6,n,`style="font-size:21px;font-weight:700;fill:var(--${k})"`)+`<path d="M${F(r)} ${y+8}V${y0}" stroke="var(--line)" stroke-dasharray="4 3"/>`;
    s+=chu((l+r)/2,y-7,t,'style="font-size:14px"')});
  s+=`<path d="M8 ${y0}H${W-10}" stroke="currentColor" stroke-width="1.6"/><path d="M${W-4} ${y0}l-9 -4v8z" fill="currentColor"/>`+so.map(v=>`<path d="M${F(X(v))} ${y0-4}v8" stroke="currentColor"/>`+chu(X(v),y0+20,String(v).replace('-','−'),'style="font-size:14px"')).join('');
  return bao(W,y0+30,ten,s);
}
/* hình không gian vẽ bằng phang(), nét khuất đứt. Mỗi hàm nhận f(điểm, tr) trả thêm {P: điểm thêm, noi, mo, dam, to, …}; tr(X, Y, k) là điểm chia XY theo tỉ số k (mặc định trung điểm).
   chop: S.ABCD đáy hình bình hành (vg: SA vuông góc đáy; deu: S trên tâm O); tuDien: ABCD; hop: hình hộp ABCD.A′B′C′D′; langTru: ABC.A′B′C′. Tên có dấu phẩy thì cạnh viết ['A′','B′'] */
const tr=(p,q,k=.5)=>[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k],khong=(P,noi,mo)=>(ten,f=()=>({}))=>{const o=f(P,tr)||{},T={tam:null,...o,noi:[...noi,...(o.noi||[])],mo:[...mo.filter(e=>!(o.dut||[]).some(d=>String([...d])===String([...e]))),...(o.mo||[])]};delete T.P;if(!T.tam)delete T.tam;return phang(ten,{...P,...(o.P||{})},T)};
const DAY={A:[1.1,1.05],B:[0,0],C:[2.9,0],D:[4,1.05]},CHOP=[['SB','SC','SD','BC','CD'],['SA','AB','AD']];
const chop=khong({S:[1.7,3.5],...DAY},...CHOP),chopVg=khong({S:[1.1,3.6],...DAY},...CHOP),chopDeu=khong({S:[2,3.5],...DAY},...CHOP);
const tuDien=khong({A:[1.5,3],B:[0,.8],C:[1.3,-.5],D:[3.4,.8]},['AB','AC','AD','BC','CD'],['BD']);
const HP={A:[1,.9],B:[0,0],C:[2.7,0],D:[3.7,.9],'A′':[1,3.1],'B′':[0,2.2],'C′':[2.7,2.2],'D′':[3.7,3.1]};
const hop=khong(HP,['BC','CD',['A′','B′'],['B′','C′'],['C′','D′'],['D′','A′'],['B','B′'],['C','C′'],['D','D′']],['AB','AD',['A','A′']]);
const langTru=khong({A:[0,.6],B:[1.2,-.3],C:[3,.6],'A′':[0,3],'B′':[1.2,2.1],'C′':[3,3]},['AB','BC',['A','A′'],['B','B′'],['C','C′'],['A′','B′'],['B′','C′'],['C′','A′']],['AC']);
/* bảng biến thiên. x: các mốc; d: dấu y′ xen kẽ khoảng và mốc ['+','0','−','||','+'] (dài 2n − 3); y: mỗi mốc [chữ, 'tren'|'duoi'|'giua'], mốc không xác định thì [[chữ trái, vị trí],[chữ phải, vị trí]]; o.ten tên hàm */
function bbt(ten,x,d,y,o={}){
  const n=x.length,W=o.w||340,l=44,b=(W-l-42)/(n-1),X=i=>l+14+i*b,YY={tren:88,giua:118,duoi:148},nam=(c,t,u,an='middle')=>`<text x="${F(c)}" y="${u}" text-anchor="${an}" fill="currentColor" font-size="14" paint-order="stroke" stroke="var(--bg)" stroke-width="5">${t}</text>`;
  let s=`<path d="M4 30H${W-4}M4 62H${W-4}M${l-10} 6V164" stroke="var(--muted)" stroke-width="1.3"/><rect x="4" y="6" width="${W-8}" height="158" rx="4" fill="none" stroke="var(--muted)" stroke-width="1.3"/><g font-style="italic">${nam(20,'x',23)}${nam(20,(o.ten||'y')+'′',51)}${nam(20,o.ten||'y',122)}</g>`;
  x.forEach((t,i)=>{s+=nam(X(i),t,23)});d.forEach((t,i)=>{const c=X((i+1)/2);s+=t==='||'?`<path d="M${F(c-2)} 30V164M${F(c+2)} 30V164" stroke="currentColor" stroke-width="1.2"/>`:nam(c,t,51)});
  const R=y.map((v,i)=>Array.isArray(v[0])?v.map((z,k)=>[z[0],YY[z[1]],X(i)+(k?22:-22)]):[[v[0],YY[v[1]],X(i)],[v[0],YY[v[1]],X(i)]]);
  for(let i=0;i<n-1;i++){const p=R[i][1],q=R[i+1][0],dx=q[2]-p[2],dy=q[1]-p[1],L=Math.hypot(dx,dy),u=[dx/L,dy/L],m=Math.min(26,L*.27),A=[p[2]+u[0]*m,p[1]-5+u[1]*m],B=[q[2]-u[0]*m,q[1]-5-u[1]*m];s+=`<path d="M${A.map(F)}L${B.map(F)}" stroke="var(--accent)" stroke-width="1.8"/><path d="M${B.map(F)}L${F(B[0]-u[0]*9-u[1]*4)} ${F(B[1]-u[1]*9+u[0]*4)}L${F(B[0]-u[0]*9+u[1]*4)} ${F(B[1]-u[1]*9-u[0]*4)}Z" fill="var(--accent)"/>`}
  R.forEach((v,i)=>{s+=nam(v[0][2],v[0][0],v[0][1]);if(v[0]!==v[1]&&v[1][2]!==v[0][2])s+=nam(v[1][2],v[1][0],v[1][1])});
  return bao(W,170,ten,s,Math.min(440,W*1.2));
}
/* hệ trục Oxyz: trục x hướng về người xem, y sang phải, z lên. o: D [từ x, y, z lớn nhất], P {tên: [x,y,z]}, noi/mo/dam [[tên|toạ độ, tên|toạ độ]], mui, chu [[toạ độ,'chữ']], to [[tên…]], lech {tên:[dx,dy]}, an */
function oxyz(ten,o){
  const u=o.u||30,V=p=>[-p[0]*u*.55+p[1]*u,p[0]*u*.42-p[2]*u],P=o.P||{},T=p=>V(Array.isArray(p)?p:p==='O'?[0,0,0]:P[p]),[mx,my,mz]=o.D,g=[T([mx,0,0]),T([0,my,0]),T([0,0,mz]),...Object.values(P).map(V)];
  const x0=Math.min(...g.map(p=>p[0]),0)-26,x1=Math.max(...g.map(p=>p[0]))+26,y0=Math.min(...g.map(p=>p[1]))-22,y1=Math.max(...g.map(p=>p[1]),0)+24,S=p=>{const q=T(p);return[q[0]-x0,q[1]-y0]};
  const L=(a,b,st)=>`<path d="M${S(a).map(F)}L${S(b).map(F)}" ${st}/>`;let s='';
  for(const t of o.to||[])s+=`<path d="M${t.map(p=>S(p).map(F)).join('L')}Z" fill="var(--accent-soft)" opacity=".8"/>`;
  s+=[[mx,0,0],[0,my,0],[0,0,mz]].map((p,i)=>muiTen(S([0,0,0]),S(p),'muted').replace('stroke-width="2.6"','stroke-width="1.5"')+chu(S(p)[0]+[-10,10,12][i],S(p)[1]+[12,14,6][i],'xyz'[i])).join('')+chu(S([0,0,0])[0]-11,S([0,0,0])[1]-2,'O');
  for(const [a,b] of o.mo||[])s+=L(a,b,'stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="5 4"');for(const [a,b] of o.noi||[])s+=L(a,b,'stroke="currentColor" stroke-width="1.8"');for(const [a,b] of o.dam||[])s+=L(a,b,'stroke="var(--accent)" stroke-width="2.6"');
  for(const [a,b,l] of o.mui||[])s+=muiTen(S(a),S(b),l);
  for(const n in P){if((o.an||[]).includes(n))continue;const p=S(n),e=(o.lech||{})[n]||[10,-9];s+=`<circle cx="${F(p[0])}" cy="${F(p[1])}" r="3.4" fill="var(--pen)"/>`+chu(p[0]+e[0],p[1]+e[1]+5,n)}
  for(const [p,t,dx=0,dy=0] of o.chu||[]){const q=S(p);s+=chu(q[0]+dx,q[1]+dy+5,t,'style="font-size:14px"')}
  return bao(F(x1-x0),F(y1-y0),ten,s,Math.max(230,F((x1-x0)*1.1)));
}
/* miền giữa hai đồ thị cho mục mien của doThi: mienGiua(f, g, a, b) */
const mienGiua=(f,g,a,b,n=50)=>{const t=[...Array(n+1)].map((_,i)=>a+(b-a)*i/n);return[...t.map(x=>[x,f(x)]),...t.reverse().map(x=>[x,g(x)])]};
/* sơ đồ hình cây hai tầng: cay(tên, [P(A), P(Ā), P(B|A), P(B̄|A), P(B|Ā), P(B̄|Ā)], [nhãn A, Ā, B, B̄]); nhãn '¬X' in X có gạch trên */
function cay(ten,p,n){
  const N={O:[22,110],A:[128,56],b:[128,164],1:[262,26],2:[262,86],3:[262,134],4:[262,194]},ten2=(s,x,y)=>{const g=s[0]==='¬',t=g?s.slice(1):s;return`<circle cx="${x}" cy="${y}" r="15" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.8"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="currentColor" font-size="15" font-style="italic" font-weight="700" font-family="Times New Roman,serif">${t}</text>${g?`<path d="M${x-5} ${y-8.5}h11" stroke="currentColor" stroke-width="1.4"/>`:''}`},E=(a,b,t,dam,d)=>{const m=[(N[a][0]+N[b][0])/2,(N[a][1]+N[b][1])/2];return`<path d="M${N[a]}L${N[b]}" stroke="var(--${dam?'accent':'muted'})" stroke-width="${dam?2.6:1.5}"/>`+chu(m[0],m[1]+(d<0?-9:19),t,'style="font-size:13.5px" stroke-width="0"')};
  return bao(300,220,ten,E('O','A',p[0],1,-1)+E('O','b',p[1],1,1)+E('A',1,p[2],1,-1)+E('A',2,p[3],0,1)+E('b',3,p[4],1,-1)+E('b',4,p[5],0,1)+`<circle cx="22" cy="110" r="5" fill="currentColor"/>`+[['A',n[0]],['b',n[1]],[1,n[2]],[2,n[3]],[3,n[2]],[4,n[3]]].map(([k,t])=>ten2(t,...N[k])).join(''),340);
}
/* trục số có các điểm: diem [[giá trị, 'chữ', trên?]], chia: số phần chia mỗi đơn vị */
function trucDiem(ten,a,b,diem,chia=1){
  const W=380,X=v=>30+(v-a)*(W-70)/(b-a);let s=`<path d="M8 50H${W-10}" stroke="currentColor" stroke-width="1.6"/><path d="M${W-4} 50l-9 -4v8z" fill="currentColor"/>`;
  for(let i=0;i<=(b-a)*chia;i++){const v=a+i/chia,n=i%chia===0;s+=`<path d="M${F(X(v))} ${n?44:46}v${n?12:8}" stroke="${n?'currentColor':'var(--muted)'}"/>`+(n?chu(X(v),73,String(v).replace('-','−'),'style="font-size:14px"'):'')}
  for(const [v,t] of diem)s+=`<circle cx="${F(X(v))}" cy="50" r="5" fill="var(--accent)"/>`+(t?`<text x="${F(X(v))}" y="30" text-anchor="middle" fill="var(--accent)" font-size="15" font-weight="700">${t}</text>`:'');
  return bao(W,84,ten,s);
}
module.exports={trucDiem,mienGiua,cay,bbt,oxyz,tr,chop,chopVg,chopDeu,tuDien,hop,langTru,doThi,trucSo,muiTen,phang,vong,dg,bang,cot,cotKep,quat,tru,non,cau,hai};
