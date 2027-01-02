/* Đề đánh giá năng lực, đánh giá tư duy (HSA, V-ACT, TSA): hàm dùng chung cho các file soạn câu trong thư mục này.
   Một câu: {k, d, p, a, g}
     k: 'mot' chọn một trong bốn; 'nhieu' chọn mọi phương án đúng; 'ds' đúng sai từng ý; 'dien' điền số; 'keo' kéo thả
     d: đề (ở câu kéo thả, chỗ trống viết {{0}}, {{1}}…); p: phương án, các ý, hoặc các thẻ kéo; g: lời giải (chuỗi; câu nhieu, ds là lời giải từng ý)
     a: số thứ tự phương án đúng | [số thứ tự các phương án đúng] | [đúng/sai từng ý] | đáp số | [thẻ đúng của từng chỗ trống]
   Một chùm: CHUM(nhóm, mã, tên, 'bài học liên quan', r => ({nl: ngữ liệu, q: [câu…]})); r là bộ sinh số ngẫu nhiên có hạt giống nên cùng mã cho cùng đề. */
const DS=[];
const CHUM=(nhom,ma,ten,hoc,gen)=>DS.push({nhom,ma,ten,hoc,gen});
const MINUS='−';
/* viết số kiểu Việt Nam: dấu phẩy thập phân, cách nghìn bằng khoảng trắng từ 10 000 */
function f(x,k=2){const v=Math.round(x*10**k)/10**k,[a,b]=String(Math.abs(v)).split('.'),n=a.length>4?a.replace(/\B(?=(\d{3})+$)/g,' '):a;return(v<0?MINUS:'')+n+(b?','+b:'')}
/* viết đủ k chữ số thập phân (bảng số đo) */
const fx=(x,k)=>x.toFixed(k).replace('.',',').replace('-',MINUS);
const tron=(x,k=2)=>Math.round((x+Number.EPSILON*Math.sign(x))*10**k)/10**k;
const i_=s=>`<i>${s}</i>`,ps=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`,mu=(a,b)=>`${a}<sup>${b}</sup>`,duoi=(a,b)=>`${a}<sub>${b}</sub>`;
/* chọn một: nhieu là các phương án sai */
function M(r,d,dung,nhieu,g,o={}){
  const s=[...new Set(nhieu.map(String))].filter(x=>x!==String(dung)).slice(0,3);if(s.length<3)throw new Error('thiếu phương án nhiễu: '+d.slice(0,80)+' | '+dung+' | '+nhieu);
  const p=r.shuffle([String(dung),...s]);return{k:'mot',d,p,a:p.indexOf(String(dung)),g,...o}}
/* chọn một, phương án là số: k chữ số thập phân, dv đơn vị; tự thêm nhiễu khi trùng */
function MS(r,d,v,nhieu,g,{k=2,dv='',...o}={}){
  const w=x=>f(x,k)+(dv?(dv==='%'||dv==='°C'?(dv==='%'?'%':' °C'):dv[0]==='·'?dv:' '+dv):''),s=[...new Set(nhieu.filter(Number.isFinite).map(w))].filter(x=>x!==w(v));
  for(const h of [1.5,.5,2,1.25,.75,3,1.1])if(s.length<3&&!s.includes(w(v*h))&&w(v*h)!==w(v))s.push(w(v*h));
  /* xếp tăng dần như đề thật */
  const L=[{t:w(v),x:v},...s.slice(0,3).map(t=>({t,x:parseFloat(t.replace(/ /g,'').replace(MINUS,'-').replace(',','.'))}))].sort((a,b)=>a.x-b.x);
  if(L.length<4)throw new Error('thiếu nhiễu số: '+d.slice(0,80));
  if(r.chance(.35))L.reverse();return{k:'mot',d,p:L.map(x=>x.t),a:L.findIndex(x=>x.t===w(v)),g,...o}}
/* chọn nhiều: L = [[phương án, đúng?, vì sao]] */
function N(r,d,L,o={}){const s=r.shuffle(L);return{k:'nhieu',d,p:s.map(x=>x[0]),a:s.flatMap((x,i)=>x[1]?[i]:[]),g:s.map(x=>x[2]),...o}}
/* đúng sai từng ý, giữ thứ tự */
const D=(d,L,o={})=>({k:'ds',d,p:L.map(x=>x[0]),a:L.map(x=>!!x[1]),g:L.map(x=>x[2]),...o});
/* điền số */
const S=(d,v,g,o={})=>({k:'dien',d,a:tron(v,6),g,...o});
/* kéo thả: dung là thẻ đúng theo thứ tự chỗ trống, nhieu là thẻ thừa */
function K(r,d,dung,nhieu,g,o={}){const t=[...new Set([...dung,...nhieu].map(String))],p=r.shuffle(t);return{k:'keo',d,p,a:dung.map(x=>p.indexOf(String(x))),g,...o}}

/* ---- bảng, biểu đồ ---- */
const bang=(dau,hang,o={})=>`<div class="bg"><table class="dt">${o.ten?`<caption>${o.ten}</caption>`:''}<thead><tr>${dau.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${hang.map(h=>`<tr>${h.map((x,i)=>i?`<td>${x}</td>`:`<th scope="row">${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const svg=(w,h,s,mo)=>`<div class="figure"><svg class="bd" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${mo}">${s}</svg></div>`;
const chu=(x,y,t,o='')=>`<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" ${o}>${t}</text>`;
const NET=['','stroke-dasharray="7 4"','stroke-dasharray="2 4"'],DAU=[(x,y)=>`<circle cx="${x}" cy="${y}" r="3.4" class="d0"/>`,(x,y)=>`<rect x="${(x-3.2).toFixed(1)}" y="${(y-3.2).toFixed(1)}" width="6.4" height="6.4" class="d1"/>`,(x,y)=>`<path d="M${x} ${(y-4.2).toFixed(1)}l4 7.4h-8z" class="d2"/>`];
/* đồ thị đường: ds [{ten, p:[[x,y]], cham}], trục x: [đầu, cuối, bước], trục y: như x */
function duong(ds,X,Y,tx,ty,mo,o={}){
  const W=440,H=250,l=54,rr=16,t=26,b=46,px=x=>l+(x-X[0])/(X[1]-X[0])*(W-l-rr),py=y=>H-b-(y-Y[0])/(Y[1]-Y[0])*(H-t-b);let s='';
  for(let x=X[0];x<=X[1]+1e-9;x+=X[2])s+=`<line x1="${px(x).toFixed(1)}" y1="${t}" x2="${px(x).toFixed(1)}" y2="${H-b}" class="lu"/>`+chu(px(x),H-b+16,f(x),'text-anchor="middle"');
  for(let y=Y[0];y<=Y[1]+1e-9;y+=Y[2])s+=`<line x1="${l}" y1="${py(y).toFixed(1)}" x2="${W-rr}" y2="${py(y).toFixed(1)}" class="lu"/>`+chu(l-7,py(y)+4,f(y),'text-anchor="end"');
  s+=`<path d="M${l} ${t}V${H-b}H${W-rr}" class="tr"/>`+chu(W-rr,H-b+33,tx,'text-anchor="end"')+chu(6,14,ty);
  ds.forEach((d,i)=>{const q=d.p.map(([x,y])=>[+px(x).toFixed(1),+py(y).toFixed(1)]);s+=`<path d="M${q.map(z=>z.join(' ')).join('L')}" class="du u${i}" ${NET[i]}/>`;if(d.cham!==false)s+=q.map(z=>DAU[i](...z)).join('');});
  if(ds.length>1){let x=l;ds.forEach((d,i)=>{s+=`<line x1="${x}" y1="${H-9}" x2="${x+26}" y2="${H-9}" class="du u${i}" ${NET[i]}/>`+DAU[i](x+13,H-9)+chu(x+32,H-5,d.ten);x+=46+d.ten.length*7.2})}
  return svg(W,H,s,mo)}
/* biểu đồ cột: nhan ['2020',…], ds [{ten, v:[…]}] */
function cot(nhan,ds,Y,ty,mo,o={}){
  const W=440,H=250,l=50,rr=10,t=26,b=o.b||46,n=nhan.length,w=(W-l-rr)/n,c=Math.min(30,w*.72/ds.length),py=y=>H-b-(y-Y[0])/(Y[1]-Y[0])*(H-t-b);let s='';
  for(let y=Y[0];y<=Y[1]+1e-9;y+=Y[2])s+=`<line x1="${l}" y1="${py(y).toFixed(1)}" x2="${W-rr}" y2="${py(y).toFixed(1)}" class="lu"/>`+chu(l-7,py(y)+4,f(y),'text-anchor="end"');
  s+=chu(6,14,ty);
  nhan.forEach((x,i)=>{const g=l+w*(i+.5);ds.forEach((d,j)=>{const x0=g+(j-ds.length/2)*c,y=py(d.v[i]);s+=`<rect x="${x0.toFixed(1)}" y="${y.toFixed(1)}" width="${(c-2).toFixed(1)}" height="${(H-b-y).toFixed(1)}" class="c${j}"/>`+chu(x0+c/2-1,y-4,f(d.v[i]),'text-anchor="middle" class="nho"')});s+=chu(g,H-b+16,x,'text-anchor="middle"')});
  s+=`<path d="M${l} ${t}V${H-b}H${W-rr}" class="tr"/>`;
  if(ds.length>1){let x=l;ds.forEach((d,j)=>{s+=`<rect x="${x}" y="${H-15}" width="12" height="12" class="c${j}"/>`+chu(x+17,H-5,d.ten);x+=32+d.ten.length*7.2})}
  return svg(W,H,s,mo)}
/* hai biểu đồ tròn cạnh nhau: nhan, [tên 1, [tỉ lệ %]], [tên 2, […]] */
function banh(nhan,cap,mo){
  const R=78,W=440,H=250;let s='';
  cap.forEach(([ten,v],k)=>{const cx=112+k*216,cy=112;let a=-Math.PI/2;v.forEach((x,i)=>{const z=a+x/100*2*Math.PI,p=q=>`${(cx+R*Math.cos(q)).toFixed(1)} ${(cy+R*Math.sin(q)).toFixed(1)}`;
      s+=`<path d="M${cx} ${cy}L${p(a)}A${R} ${R} 0 ${x>50?1:0} 1 ${p(z)}Z" class="b${i}"/>`;const m=(a+z)/2;s+=chu(cx+R*.64*Math.cos(m),cy+R*.64*Math.sin(m)+4,x+'%',`text-anchor="middle" class="tb${i}"`);a=z});s+=chu(cx,20,ten,'text-anchor="middle" font-weight="600"')});
  let x=20;nhan.forEach((t,i)=>{s+=`<rect x="${x}" y="${H-36}" width="13" height="13" class="b${i}"/>`+chu(x+18,H-25,t);x+=34+t.length*7.3});
  return svg(W,H,s,mo)}
/* hai tập hợp (biểu đồ Ven) không dùng hình; viết bảng là đủ */
module.exports={DS,CHUM,f,fx,tron,i_,ps,mu,duoi,M,MS,N,D,S,K,bang,duong,cot,banh,MINUS,svg,chu};
