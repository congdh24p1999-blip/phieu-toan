/* ================= Hình vẽ môn Sinh học lớp 10 – 12 (dùng svgH của mon-nen.js) =================
   hinhPhaHe: sơ đồ phả hệ; hinhDuong: đồ thị đường; hinhCot: biểu đồ cột; hinhLuoiTA: lưới thức ăn; hinhBangS: bảng số liệu */
const chuSvg=(x,y,s,o='')=>`<text x="${x}" y="${y}" font-size="14" text-anchor="middle" ${o}>${s}</text>`;
/* o.n: [[thế hệ, vị trí ngang, 'nam'|'nữ', bị bệnh, số thứ tự], …]; o.c: [[chỉ số bố, chỉ số mẹ, [chỉ số các con]], …]; o.benh: tên bệnh; o.nhan: {chỉ số: chữ ghi thêm (nhóm máu)} */
function hinhPhaHe(o){
  const R=13,X=i=>40+o.n[i][1]*46,Y=i=>30+(o.n[i][0]-1)*74,W=Math.max(300,Math.max(...o.n.map((_,i)=>X(i)))+40),G=Math.max(...o.n.map(x=>x[0])),H=30+(G-1)*74+78;let s='';
  for(const [b,m,C] of o.c){const y=Y(b),xm=(X(b)+X(m))/2,yc=y+42;
    s+=`<path d="M${X(b)} ${y}H${X(m)}M${xm} ${y}V${yc}" stroke="#222" fill="none"/>`;
    const L=C.map(X);s+=`<path d="M${Math.min(xm,...L)} ${yc}H${Math.max(xm,...L)}${L.map(x=>`M${x} ${yc}V${yc+20}`).join('')}" stroke="#222" fill="none"/>`}
  o.n.forEach(([g,,gt,b,so],i)=>{const x=X(i),y=Y(i),f=b?'#444':'#fff';
    s+=gt==='nam'?`<rect x="${x-R}" y="${y-R}" width="${2*R}" height="${2*R}" fill="${f}" stroke="#222" stroke-width="1.4"/>`:`<circle cx="${x}" cy="${y}" r="${R}" fill="${f}" stroke="#222" stroke-width="1.4"/>`;
    s+=chuSvg(x,y+5,so,b?'fill="#fff"':'');if(o.nhan&&o.nhan[i])s+=chuSvg(x+R+4,y-R+2,o.nhan[i],'font-weight="700"')});
  for(let g=1;g<=G;g++)s+=chuSvg(12,30+(g-1)*74+5,['I','II','III','IV'][g-1]);
  const y=H-16,cg=[['nam',0,'Nam'],['nữ',0,'Nữ'],...(o.benh?[['nam',1,'Nam '+o.benh],['nữ',1,'Nữ '+o.benh]]:[])],dx=(W-8)/cg.length;
  if(o.benh)cg[0][2]='Nam '+(o.lanh||'bình thường'),cg[1][2]='Nữ '+(o.lanh||'bình thường');
  const hai=o.benh&&W<560;cg.forEach(([gt,b,t],i)=>{const x=14+(hai?(i%2)*W/2:i*dx),yy=hai?y-20+Math.floor(i/2)*22:y,f=b?'#444':'#fff';
    s+=(gt==='nam'?`<rect x="${x-6}" y="${yy-10}" width="12" height="12" fill="${f}" stroke="#222"/>`:`<circle cx="${x}" cy="${yy-4}" r="6.5" fill="${f}" stroke="#222"/>`)+`<text x="${x+13}" y="${yy}" font-size="13">${t}</text>`});
  return svgH(W,H,'Sơ đồ phả hệ',s);
}
/* o: {x:[nhãn trục hoành], y:[max, bước], xl, yl, d:[[tên đường, [giá trị…]], …]} */
const NET=['','6 4','2 3'],khungDT=(o,W,H,x0,y0,k)=>{const [mx,b]=o.y;let s=`<text x="${x0-34}" y="14" font-size="13">${o.yl}</text>`;
  for(let v=0;v<=mx+1e-9;v+=b){const y=y0-v/mx*k;s+=`<path d="M${x0} ${y}H${W-14}" stroke="#ccc" stroke-width=".7"/><text x="${x0-5}" y="${y+4}" font-size="12" text-anchor="end">${so(lam(v,2)).replace('&nbsp;',' ')}</text>`}
  return s+`<path d="M${x0} 24V${y0}H${W-8}" stroke="#222" stroke-width="1.3" fill="none"/>`+chuSvg((x0+W)/2,y0+36,o.xl,'style="font-size:13px"')};
function hinhDuong(o){
  const W=o.w||340,x0=48,y0=170,k=136,n=o.x.length,nh=o.d.length>1,H=y0+(nh?64:44),dx=(W-x0-34)/(n-1);let s=khungDT(o,W,H,x0,y0,k);
  o.x.forEach((t,i)=>{if(t!=='')s+=chuSvg(x0+8+i*dx,y0+17,t,'style="font-size:12px"')});
  o.d.forEach(([t,v],j)=>{const P=v.map((q,i)=>`${lam(x0+8+i*dx,1)} ${lam(y0-q/o.y[0]*k,1)}`);s+=`<path d="M${P.join('L')}" stroke="#222" stroke-width="1.6" fill="none" stroke-dasharray="${NET[j]}"/>`;
    if(!o.tron)P.forEach(p=>{const [a,b]=p.split(' ');s+=j%2?`<rect x="${a-3}" y="${b-3}" width="6" height="6" fill="#fff" stroke="#222"/>`:`<circle cx="${a}" cy="${b}" r="3" fill="#222"/>`});
    if(nh){const x=x0+j*(W-x0)/o.d.length;s+=`<path d="M${x} ${H-8}h26" stroke="#222" stroke-width="1.6" stroke-dasharray="${NET[j]}"/><text x="${x+31}" y="${H-4}" font-size="13">${t}</text>`}});
  return svgH(W,H,`Đồ thị ${o.yl} theo ${o.xl}`,s);
}
/* o: {x:[nhãn cột], y:[max, bước], xl, yl, v:[giá trị]} */
function hinhCot(o){
  const n=o.x.length,W=o.w||Math.max(300,60+n*58),x0=48,y0=170,k=136,H=y0+44,dx=(W-x0-14)/n;let s=khungDT(o,W,H,x0,y0,k);
  o.v.forEach((v,i)=>{const h=v/o.y[0]*k,x=x0+dx*(i+.5);s+=`<rect x="${x-dx*.28}" y="${y0-h}" width="${dx*.56}" height="${h}" fill="#bbb" stroke="#222"/>`+chuSvg(x,y0+17,o.x[i],'style="font-size:12px"')+(o.so?chuSvg(x,y0-h-4,so(v),'style="font-size:12px"'):'')});
  return svgH(W,H,`Biểu đồ ${o.yl} theo ${o.xl}`,s);
}
/* o.n: {A:[cột, hàng]}; o.c: ['AB', …] mũi tên từ con mồi đến loài ăn nó */
function hinhLuoiTA(o){
  const X=k=>34+o.n[k][0]*84,Y=k=>26+o.n[k][1]*52,W=68+84*Math.max(...Object.values(o.n).map(x=>x[0])),H=52+52*Math.max(...Object.values(o.n).map(x=>x[1]));
  let s=`<defs><marker id="mtTA" markerWidth="9" markerHeight="9" refX="8" refY="4" orient="auto"><path d="M0 0L9 4L0 8Z" fill="#222"/></marker></defs>`;
  for(const c of o.c){const [a,b]=[c[0],c[1]],dx=X(b)-X(a),dy=Y(b)-Y(a),L=Math.hypot(dx,dy),u=dx/L,v=dy/L;s+=`<path d="M${lam(X(a)+u*15,1)} ${lam(Y(a)+v*15,1)}L${lam(X(b)-u*16,1)} ${lam(Y(b)-v*16,1)}" stroke="#222" stroke-width="1.3" marker-end="url(#mtTA)"/>`}
  for(const k in o.n)s+=`<circle cx="${X(k)}" cy="${Y(k)}" r="14" fill="#fff" stroke="#222"/>`+chuSvg(X(k),Y(k)+5,k,'font-weight="700"');
  return svgH(W,H,'Sơ đồ lưới thức ăn',s);
}
/* bảng số liệu: R[0] là hàng đầu */
const hinhBangS=R=>`<table class="dt">${R.map((h,i)=>`<tr>${h.map((c,j)=>i&&j?`<td>${c}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</table>`;
/* Đồ thị điện thế hoạt động: trục tung từ −90 đến +60 mV, trục hoành 0 – 5 ms */
function hinhDienThe(){
  const X=t=>54+t*50,Y=v=>16+(60-v)*1.1;let s='';
  for(const v of [35,0,-70])s+=`<path d="M54 ${Y(v)}H314" stroke="#ccc" stroke-width=".8"/><text x="49" y="${Y(v)+4}" font-size="12" text-anchor="end">${v>0?'+'+v:String(v).replace('-','−')}</text>`;
  s+=`<path d="M54 12V${Y(-95)}H320" stroke="#222" stroke-width="1.3" fill="none"/>`;
  for(let t=0;t<6;t++)s+=chuSvg(X(t),Y(-95)+16,t,'style="font-size:12px"');
  s+=`<path d="M${[[0,-70],[1,-70],[1.3,-55],[1.7,0],[2,35],[2.3,5],[2.7,-55],[3,-72],[3.4,-80],[4,-72],[5,-70]].map(([t,v])=>`${X(t)} ${Y(v)}`).join('L')}" stroke="#222" stroke-width="1.7" fill="none" stroke-linejoin="round"/>`;
  s+=`<text x="4" y="11" font-size="12">mV</text>`+chuSvg(184,Y(-95)+33,'Thời gian (ms)','style="font-size:13px"');
  return svgH(334,Y(-95)+40,'Đồ thị điện thế hoạt động',s);
}
