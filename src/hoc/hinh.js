/* Hình tĩnh cho trang bài học, dùng màu của trang nên hợp cả nền sáng lẫn tối. Mỗi hàm trả về HTML, bài gọi thẳng ở mục hinh hoặc h. */
const F=v=>+v.toFixed(1),dg=(g,r=1,c=[0,0])=>[c[0]+r*Math.cos(g*Math.PI/180),c[1]+r*Math.sin(g*Math.PI/180)];
const bao=(w,h,ten,s,rong=w)=>`<div class="cong" style="max-width:${rong}px"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${ten}">${s}</svg></div>`;
const chu=(x,y,s,o='')=>`<text x="${F(x)}" y="${F(y)}" text-anchor="middle" fill="currentColor" font-size="15" paint-order="stroke" stroke="var(--bg)" stroke-width="${/^[A-ZΩa-z]′?$/.test(s)?4:0}"${/^[A-ZΩa-z]′?$/.test(s)?' font-style="italic" font-family="Times New Roman,serif" font-weight="700"':''} ${o}>${s}</text>`;
/* hình phẳng. P: tên điểm → toạ độ (đơn vị tuỳ ý, trục y hướng lên). o: tron [[tâm, bán kính, lớp?]], noi/mo/dam ['AB'] (nét thường, nét đứt, nét đậm màu),
   vuong ['BAC'] góc vuông tại chữ giữa, goc [['BAC','70°']], cung [[tâm,r,từ,đến]] tô đỏ, chu [[x,y,'chữ']], lech {A:[dx,dy]}, an ['X'] điểm không ghi tên */
function phang(ten,P,o={}){
  const xs=[],ys=[];for(const k in P){xs.push(P[k][0]);ys.push(P[k][1])}for(const [t,r] of o.tron||[]){const c=P[t]||t;xs.push(c[0]-r,c[0]+r);ys.push(c[1]-r,c[1]+r)}
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),W=o.w||240,le=26,k=(W-2*le)/(x1-x0),H=(y1-y0)*k+2*le,S=p=>[le+(p[0]-x0)*k,le+(y1-p[1])*k],Q={};for(const n in P)Q[n]=S(P[n]);
  const tam=S(o.tam||[(x0+x1)/2,(y0+y1)/2]),L=(t,st)=>`<path d="M${Q[t[0]].map(F)}L${Q[t[1]].map(F)}" ${st}/>`;let s='';
  for(const [t,r,l] of o.tron||[]){const c=S(P[t]||t);s+=`<circle cx="${F(c[0])}" cy="${F(c[1])}" r="${F(r*k)}" fill="none" stroke="var(--${l||'muted'})" stroke-width="1.8"/>`}
  for(const [t,r,a,b] of o.cung||[]){const p=S(dg(a,r,P[t])),q=S(dg(b,r,P[t]));s+=`<path d="M${p.map(F)}A${F(r*k)} ${F(r*k)} 0 ${b-a>180?1:0} 0 ${q.map(F)}" fill="none" stroke="var(--pen)" stroke-width="4.5"/>`}
  if(o.to)s+=`<path d="M${o.to.map(n=>Q[n].map(F)).join('L')}Z" fill="var(--accent-soft)"/>`;
  for(const t of o.noi||[])s+=L(t,'stroke="currentColor" stroke-width="1.8"');for(const t of o.dam||[])s+=L(t,'stroke="var(--accent)" stroke-width="2.6"');for(const t of o.mo||[])s+=L(t,'stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="5 4"');
  const hg=(v,p)=>{const d=[Q[p][0]-Q[v][0],Q[p][1]-Q[v][1]],l=Math.hypot(...d);return[d[0]/l,d[1]/l]};
  for(const [a,v,b] of o.vuong||[]){const u=hg(v,a),w=hg(v,b),V=Q[v],m=11;s+=`<path d="M${F(V[0]+u[0]*m)} ${F(V[1]+u[1]*m)}l${F(w[0]*m)} ${F(w[1]*m)}l${F(-u[0]*m)} ${F(-u[1]*m)}" fill="none" stroke="var(--pen)" stroke-width="1.6"/>`}
  for(const [t,g,R=20] of o.goc||[]){const V=Q[t[1]],u=hg(t[1],t[0]),w=hg(t[1],t[2]),sw=u[0]*w[1]-u[1]*w[0]>0?1:0,m=[u[0]+w[0],u[1]+w[1]],l=Math.hypot(...m)||1;s+=`<path d="M${F(V[0]+u[0]*R)} ${F(V[1]+u[1]*R)}A${R} ${R} 0 0 ${sw} ${F(V[0]+w[0]*R)} ${F(V[1]+w[1]*R)}" fill="none" stroke="var(--pen)" stroke-width="1.8"/>`+(g?chu(V[0]+m[0]/l*(R+15),V[1]+m[1]/l*(R+15)+5,g,'style="font-size:13px"'):'')}
  for(const n in P){const p=Q[n],d=[p[0]-tam[0],p[1]-tam[1]],l=Math.hypot(...d);if(!(o.an||[]).includes(n)){const e=(o.lech||{})[n]||(l<6?[-11,-7]:[d[0]/l*15,d[1]/l*15]);s+=`<circle cx="${F(p[0])}" cy="${F(p[1])}" r="3" fill="currentColor"/>`+chu(p[0]+e[0],p[1]+e[1]+5,n)}}
  for(const [x,y,t] of o.chu||[]){const p=S([x,y]);s+=chu(p[0],p[1],t)}
  return bao(W,F(H),ten,s);
}
/* điểm trên đường tròn tâm O bán kính 1 theo góc: vong({A:210,B:330}) */
const vong=g=>Object.fromEntries([['O',[0,0]],...Object.entries(g).map(([k,v])=>[k,dg(v)])]);
/* bảng */
const bang=(dau,hang)=>`<div class="cuon"><table class="gt"><tr>${dau.map((h,i)=>i?`<td>${h}</td>`:`<th scope="row">${h}</th>`).join('')}</tr>${hang.map(r=>`<tr>${r.map((h,i)=>i?`<td>${h}</td>`:`<th scope="row">${h}</th>`).join('')}</tr>`).join('')}</table></div>`;
/* biểu đồ cột (lien: cột liền nhau, nhãn nằm ở mép cột), kiểu đoạn thẳng khi duong = true */
function cot(ten,nhan,v,o={}){
  const W=380,H=230,l=42,d=o.truc?44:30,t=22,pw=W-l-10,ph=H-t-d,max=o.max||Math.ceil(Math.max(...v)*1.12),b=o.buoc||Math.max(1,Math.round(max/5)),Y=u=>t+ph-ph*u/max,bw=pw/(v.length+(o.lien?1:0)),X=i=>l+bw*(i+.5+(o.lien?.5:0));let s='';
  for(let u=0;u<=max;u+=b)s+=`<path d="M${l} ${F(Y(u))}H${W-10}" stroke="var(--line)"/><text x="${l-7}" y="${F(Y(u)+4)}" text-anchor="end" fill="var(--muted)" font-size="12">${u}</text>`;
  if(o.duong)s+=`<path d="M${v.map((u,i)=>F(X(i))+' '+F(Y(u))).join('L')}" fill="none" stroke="var(--accent)" stroke-width="2.6"/>`+v.map((u,i)=>`<circle cx="${F(X(i))}" cy="${F(Y(u))}" r="4.5" fill="var(--accent)"/>`).join('');
  else s+=v.map((u,i)=>{const w=o.lien?bw:bw*.55;return`<rect x="${F(X(i)-w/2)}" y="${F(Y(u))}" width="${F(w)}" height="${F(ph*u/max)}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>`}).join('');
  s+=v.map((u,i)=>chu(X(i)+(o.duong&&i&&i===v.length-1&&u<v[i-1]?16:o.duong&&!i?-6:0),Y(u)-(o.duong?11:7),String(u).replace('.',',')+(o.pt?'%':''),'style="font-size:13px;font-weight:700"')).join('')+`<path d="M${l} ${t-8}V${F(Y(0))}H${W-10}" stroke="currentColor" stroke-width="1.5" fill="none"/>`;
  s+=nhan.map((n,i)=>chu(o.lien?l+bw*(i+.5):X(i),Y(0)+17,String(n),'style="font-size:13px"')).join('')+(o.truc?chu(W/2+14,H-6,o.truc,'style="font-size:13px"'):'')+(o.dung?`<text x="4" y="11" fill="var(--muted)" font-size="12">${o.dung}</text>`:'');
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
module.exports={phang,vong,dg,bang,cot,quat,tru,non,cau,hai};
