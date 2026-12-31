/* Hình minh hoạ cho trang học lớp 1, 2. Dùng ở hai nơi: lúc dựng trang (lý thuyết, ví dụ) và trên máy học sinh (câu luyện sinh ngẫu nhiên).
   BE.hinh({de,giai,lop,bai,ma}) đọc đề và lời giải rồi chọn hình: {truoc} hiện cùng câu hỏi (không ghi đáp án), {sau} hiện trong lời giải. Không chọn được thì để trống.
   Biểu tượng: bieu-tuong.js, vẽ bằng <use href="#be-…">. Cần thêm tia, dh, que, tach, nhom… của hinh-th.js (H). */
const taoBE=(HINH,H)=>{
const f=v=>+(+v).toFixed(1),W=(w,h,ten,s,rong)=>`<div class="cong be" style="max-width:${Math.round(rong||w*1.15)}px"><svg viewBox="0 0 ${f(w)} ${f(h)}" role="img" aria-label="${ten}">${s}</svg></div>`;
const T=(x,y,s,c=15,o='')=>`<text x="${f(x)}" y="${f(y)}" text-anchor="middle" fill="currentColor" font-size="${c}" ${o}>${s}</text>`,DAM='font-weight="700"',TRAI='style="text-anchor:start"';
const ic=(n,x,y,s=30,mo=0)=>`<use href="#be-${n}" x="${f(x)}" y="${f(y)}" width="${s}" height="${s}"${mo?` opacity="${mo}"`:''}/>`,gach=(x,y,s=30)=>`<path d="M${f(x+2)} ${f(y+s-2)}L${f(x+s-2)} ${f(y+2)}" stroke="var(--pen)" stroke-width="3" stroke-linecap="round"/>`;
const khung=(x,y,w,h,m='line',net='')=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="10" fill="var(--surface)" stroke="var(--${m})" stroke-width="1.6" ${net}/>`;
/* ---- đồ vật ---- */
/* các nhóm đồ vật cạnh nhau, mỗi nhóm một khung, mỗi dòng 5 vật: G [[số, biểu tượng, chữ dưới?]] */
function nhom(G,o={}){
  const z=32;let x=2,s='',hh=Math.max(...G.map(([n])=>Math.ceil(n/5)||1))*z+12;
  for(const [n,i,t] of G){const c=Math.max(2,Math.min(5,n)),w=c*z+12;s+=khung(x,2,w,hh);for(let k=0;k<n;k++)s+=ic(i,x+7+(k%5)*z,8+Math.floor(k/5)*z);if(t)s+=T(x+w/2,hh+20,t,15,DAM);x+=w+12}
  return W(x-8,hh+(G.some(g=>g[2])?28:4),o.ten||G.map(([n])=>`nhóm có ${n}`).join(', '),s);
}
const hangX=k=>(k%10)*31+(k%10>4?8:0);
/* n vật, gạch bớt g vật cuối */
function bot(n,g,i){let s='';for(let k=0;k<n;k++){const x=2+hangX(k),y=2+Math.floor(k/10)*34;s+=ic(i,x,y,30,k>=n-g?.35:0)+(k>=n-g?gach(x,y):'')}const c=Math.min(10,n);return W(hangX(c-1)+36,Math.ceil(n/10)*34+2,`${n} vật, gạch bớt ${g}`,s)}
const day=(n,i)=>bot(n,0,i);
/* các hàng có tên: L [[tên, số, biểu tượng, số vật thêm viền đỏ?]] */
function hang(L){
  const l=Math.max(0,...L.map(r=>String(r[0]||'').length))*8.4+(L.some(r=>r[0])?12:2);let s='',y=2,w=0;
  for(const [t,n,i,th=0] of L){if(t)s+=T(4,y+21,t,15,TRAI);if(th)s+=khung(l+hangX(n-th)-3,y-1,hangX(n-1)-hangX(n-th)+36,33,'pen','stroke-dasharray="5 4"');
    for(let k=0;k<n;k++)s+=ic(i,l+hangX(k),y+(Math.floor(k/10))*32);if(!n)s+=T(l+10,y+21,'0',16,DAM);w=Math.max(w,l+hangX(Math.min(10,n||1)-1)+36);y+=(Math.ceil(n/10)||1)*32+6}
  return W(w,y,L.map(r=>`${r[0]||'hàng'}: ${r[1]}`).join(', '),s);
}
/* ghép đôi hai hàng để so sánh */
function doi(a,b,i,j){let s='';const m=Math.min(a,b);for(let k=0;k<Math.max(a,b);k++){const x=2+k*36;if(k<m)s+=`<path d="M${x+15} 32V54" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 3"/>`;if(k<a)s+=ic(i,x,2);if(k<b)s+=ic(j,x,54)}return W(Math.max(a,b)*36+2,88,`Hàng trên ${a}, hàng dưới ${b}, nối từng cặp`,s)}
/* k nhóm, mỗi nhóm n vật */
function deu(k,n,i='bi'){const c=n<=4?Math.min(2,n):Math.ceil(n/2),h=Math.ceil(n/c),z=n>6?20:24,w=c*z+12,hh=h*z+10,d=Math.min(k,Math.max(2,Math.floor(400/(w+8))));let s='';for(let g=0;g<k;g++){const x=2+(g%d)*(w+8),y=2+Math.floor(g/d)*(hh+8);s+=khung(x,y,w,hh);for(let j=0;j<n;j++)s+=ic(i,x+6+(j%c)*z,y+5+Math.floor(j/c)*z,z-2)}return W(d*(w+8),Math.ceil(k/d)*(hh+8)+2,`${k} nhóm, mỗi nhóm có ${n}`,s)}
/* n hình xếp rời nhau bằng que tính; L là số que của từng hình */
const queHinh=L=>W(L.length*78+4,72,'Hình xếp bằng que tính: '+L.join(', ')+' que',L.map((c,k)=>{const x=10+k*78,P=c===3?[[0,56],[29,6],[58,56]]:c===4?[[4,6],[56,6],[56,58],[4,58]]:[[0,14],[62,14],[62,50],[0,50]];return P.map((a,j)=>{const b=P[(j+1)%P.length],t=.07;return`<path d="M${f(x+a[0]+(b[0]-a[0])*t)} ${f(4+a[1]+(b[1]-a[1])*t)}L${f(x+b[0]-(b[0]-a[0])*t)} ${f(4+b[1]-(b[1]-a[1])*t)}" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>`}).join('')}).join(''));
/* n điểm, nối từng cặp; tu = 1: chỉ nối từ điểm đầu */
function diem(n,noi,tu){const P=Array.from({length:n},(_,k)=>{const g=-Math.PI/2+k*2*Math.PI/n;return[100+72*Math.cos(g),88+66*Math.sin(g)]});let s='';if(noi)for(let a=0;a<(tu?1:n);a++)for(let b=a+1;b<n;b++)s+=`<path d="M${P[a].map(f).join(' ')}L${P[b].map(f).join(' ')}" stroke="var(--accent)" stroke-width="2"/>`;P.forEach((v,k)=>{s+=`<circle cx="${f(v[0])}" cy="${f(v[1])}" r="5" fill="var(--pen)"/>`+T(100+(v[0]-100)*1.2,93+(v[1]-88)*1.24,'ABCDEGH'[k],14,DAM)});return W(200,180,n+' điểm',s,230)}
/* đồ vật có chữ ở dưới: L [[biểu tượng, chữ]] */
const vatChu=L=>{const w=Math.max(84,...L.map(v=>v[1].length*7.6+10));return W(L.length*w,80,L.map(v=>v[1]).join(', '),L.map(([i,t],k)=>ic(i,k*w+w/2-24,2,48)+T(k*w+w/2,72,t,14,DAM)).join(''),L.length*w*1.1)};
/* thước có vạch xăng-ti-mét, đoạn thẳng từ vạch a đến vạch b nằm sát mép thước */
const thuoc=(a,b,n=10)=>{const z=34,X=v=>18+v*z;let s=`<rect x="4" y="30" width="${n*z+28}" height="44" rx="5" fill="#f4d98b" stroke="#8a6412"/>`;for(let i=0;i<=n*2;i++)s+=`<path d="M${X(i/2)} 30v${i%2?8:14}" stroke="#4a3608" stroke-width="1.3"/>`+(i%2?'':`<text x="${X(i/2)}" y="62" text-anchor="middle" font-size="15" font-weight="700" fill="#4a3608">${i/2}</text>`);return W(n*z+36,78,`Thước xăng-ti-mét, đoạn thẳng từ vạch ${a} đến vạch ${b}`,s+`<path d="M${X(a)} 22H${X(b)}" stroke="var(--pen)" stroke-width="4"/><circle cx="${X(a)}" cy="22" r="5.5" fill="var(--pen)"/><circle cx="${X(b)}" cy="22" r="5.5" fill="var(--pen)"/>`,430)};
/* các điểm cùng nằm trên một đường thẳng */
const thang=ten=>W(ten.length*80+20,56,ten.join(', ')+' thẳng hàng',`<path d="M6 34H${ten.length*80+14}" stroke="var(--accent)" stroke-width="2.4"/>`+ten.map((t,k)=>`<circle cx="${50+k*80}" cy="34" r="5.5" fill="var(--pen)"/>`+T(50+k*80,18,t,16,DAM)).join(''));
/* cặp hình: nhiều lên thì cộng, ít đi thì trừ */
const themBot=(i,a,b)=>chuT(nhom([[a,i],[b,i]]),`Nhiều lên: ${a} + ${b} = ${a+b}`)+chuT(bot(a+b,b,i),`Ít đi: ${a+b} − ${b} = ${a}`);
/* xếp các hình có chữ dưới cạnh nhau */
const ke=(...L)=>`<div class="canhnhau">${L.map(h=>`<div class="ke3">${h}</div>`).join('')}</div>`;
/* các cột khối lập phương nhỏ, L số khối từng cột */
const cotKhoi=L=>{const M=Math.max(...L),z=30;return W(L.length*(z+14)+6,M*(z-7)+16,'Các cột khối: '+L.join(', '),L.map((n,k)=>Array.from({length:n},(_,j)=>ic('lapphuong',6+k*(z+14),(M-1-j)*(z-7)+4,z)).join('')).join(''),L.length*56+10)};
/* dãy đồ vật trong đề */
const dayVat=L=>W(L.length*62+4,58,'Các đồ vật trong đề',L.map((i,k)=>ic(i,8+k*62,5,48)).join(''));
const chuT=(h,t)=>h&&h+`<p class="chub">${t}</p>`;
/* bậc thang chấm tròn: mỗi số một cột, '?' là ô trống */
function bac(L){const M=Math.max(...L.filter(v=>v!=='?'),1),y=M*15+6;let s='';L.forEach((v,k)=>{const x=22+k*38;for(let j=0;j<(v==='?'?0:v);j++)s+=`<circle cx="${x}" cy="${y-8-j*15}" r="6.3" fill="#2f86d6"/>`;s+=`<rect x="${x-15}" y="${y+2}" width="30" height="28" rx="6" fill="var(--surface)" stroke="var(--${v==='?'?'pen':'line'})" stroke-width="1.6"/>`+T(x,y+22,v,16,DAM)});return W(L.length*38+6,y+34,'Các số theo thứ tự, mỗi số có bấy nhiêu chấm',s)}
/* ---- số ---- */
const bo=(x,y,g)=>{let s='';for(let j=0;j<10;j++)s+=`<path d="M${f(x+j*2.4)} ${y}v56" stroke="var(--accent)" stroke-width="1.8"/>`;return s+`<rect x="${f(x-2)}" y="${y+23}" width="26" height="8" rx="3" fill="var(--pen)"/>`+(g?gach(x-3,y+4,30).replace(/L.*?"/,`L${f(x+27)} ${y+4}"`).replace(/M[\d.]+ [\d.]+/,`M${f(x-3)} ${y+52}`):'')};
/* các hàng que tính: L [[chục, đơn vị, chữ, số bó gạch, số que gạch]] */
function que(L){let s='',w=0;L.forEach(([c,d,t,gc=0,gd=0],k)=>{const y=4+k*66;let x=4;for(let i=0;i<c;i++){s+=bo(x,y,i>=c-gc);x+=31}x+=c?6:2;for(let i=0;i<d;i++){const g=i>=d-gd&&gd;s+=`<path d="M${f(x)} ${y}v56" stroke="var(--accent)" stroke-width="2.8"${g?' opacity=".35"':''}/>`+(g?`<path d="M${f(x-4)} ${y+36}l8 -16" stroke="var(--pen)" stroke-width="2.2"/>`:'');x+=9+(i%5===4?4:0)}if(t!=null)s+=T(x+8,y+34,t,17,DAM+' '+TRAI);w=Math.max(w,x+8+(t!=null?String(t).length*10+4:0))});return W(w,L.length*66,'Que tính: '+L.map(([c,d])=>`${c} bó chục, ${d} que rời`).join('; '),s)}
/* ô vuông trăm, thanh chục, ô đơn vị */
function khoi(L){let s='',w=0;L.forEach(([n,t],k)=>{const y=4+k*52,h=Math.floor(n/100),c=Math.floor(n/10)%10,d=n%10;let x=4;
    for(let i=0;i<h;i++){let p='';for(let j=1;j<10;j++)p+=`M${f(x+j*4)} ${y}v40M${x} ${y+j*4}h40`;s+=`<rect x="${x}" y="${y}" width="40" height="40" fill="var(--accent)" fill-opacity=".35" stroke="currentColor"/><path d="${p}" stroke="currentColor" stroke-width=".4"/>`;x+=44}
    if(h)x+=3;for(let i=0;i<c;i++){let p='';for(let j=1;j<10;j++)p+=`M${x} ${y+j*4}h5`;s+=`<rect x="${x}" y="${y}" width="5" height="40" fill="var(--ok)" fill-opacity=".45" stroke="currentColor" stroke-width=".9"/><path d="${p}" stroke="currentColor" stroke-width=".4"/>`;x+=8}
    if(c)x+=4;for(let i=0;i<d;i++)s+=`<rect x="${x+Math.floor(i/5)*8}" y="${y+(i%5)*8}" width="6" height="6" fill="var(--pen)" fill-opacity=".75" stroke="currentColor" stroke-width=".7"/>`;x+=d?Math.ceil(d/5)*8+4:0;
    if(t!=null)s+=T(x+4,y+26,t,16,DAM+' '+TRAI);w=Math.max(w,x+(t!=null?String(t).length*10+8:4))});
  return W(w,L.length*52,L.map(([n])=>`${Math.floor(n/100)} trăm, ${Math.floor(n/10)%10} chục, ${n%10} đơn vị`).join('; '),s,Math.min(560,w*1.1))}
/* hình của một số */
const so=(n,lop,t)=>n>100?khoi([[n,t]]):n===100?que([[10,0,t]]):n>10||lop>1?que([[Math.floor(n/10),n%10,t]]):day(n,'bi');
/* so sánh vài số */
const dsSo=(L,lop)=>{const M=Math.max(...L);if(M<=10)return hang(L.map(n=>[n,n,'bi']));if(M<=99&&L.length<=4)return que(L.map(n=>[Math.floor(n/10),n%10,n]));if(M>100&&L.length<=4)return khoi(L.map(n=>[n,n]));if(L.length>6||lop<2)return M<=99&&L.length<=6?que(L.map(n=>[Math.floor(n/10),n%10,n])):'';
  const S=[...L].sort((p,q)=>p-q);if(S.some((v,i)=>i&&v-S[i-1]<(M-S[0])*.09))return'';
  const k=M>100?100:10,a=Math.floor(Math.min(...L)/k)*k,b=Math.ceil((M+1)/k)*k;return H.tia(a,b,k,{dam:Object.fromEntries(L.map((v,i)=>[v,(i%2?'':'')+v]))})};
/* ---- thanh so sánh (sơ đồ) ---- */
/* L [[tên, giá trị, biểu tượng, chữ trên thanh, phần thêm {n, chu}?]] */
function thanh(L,dv=''){
  const M=Math.max(...L.map(r=>r[1]))||1,l=Math.max(0,...L.map(r=>String(r[0]||'').length))*8.6+(L.some(r=>r[2])?34:0)+(L.some(r=>r[0])?12:6),U=300-l*.2;let s='';
  L.forEach(([t,n,i,c,th],k)=>{const y=6+k*44,rong=v=>String(v).length*8.8+8,w=Math.max(rong(c==null?n+dv:c),n*U/M);if(i)s+=ic(i,2,y-1,28);if(t)s+=T(i?34:4,y+18,t,15,TRAI);
    const e=th?Math.max(rong(th.chu),th.n*U/M):0,x=f(l),a=th&&!th.thieu?Math.max(rong(c==null?n+dv:c),n*U/M-e):w;s+=`<rect x="${x}" y="${y}" width="${f(a)}" height="26" rx="4" fill="var(--accent)" fill-opacity=".4" stroke="currentColor" stroke-width="1.2"/>`+T(l+a/2,y+19,c==null?n+dv:c,15,DAM);
    if(th)s+=`<rect x="${f(l+a)}" y="${y}" width="${f(e)}" height="26" rx="4" fill="${th.thieu?'none':'var(--pen)'}" fill-opacity=".3" stroke="var(--pen)" stroke-width="1.4"${th.thieu?' stroke-dasharray="5 4"':''}/>`+T(l+a+e/2,y+19,th.chu,14,DAM)});
  return W(l+U+74,L.length*44+4,'Sơ đồ so sánh: '+L.map(r=>`${r[0]||''} ${r[3]||r[1]}${dv}`).join(', '),s,470);
}
/* một thanh gồm nhiều phần, ngoặc dưới ghi cả thanh: P [[giá trị, chữ, 'bot'?]] */
function gop(P,ca,i){const S=P.reduce((t,p)=>t+p[0],0)||1,l=i?38:4,U=300;let x=l,s=i?ic(i,2,4,30):'';P.forEach(([n,c,k],j)=>{const w=Math.max(String(c).length*8.8+8,n*U/S);s+=`<rect x="${f(x)}" y="6" width="${f(w)}" height="28" rx="4" fill="${k==='bot'?'none':`var(--${j%2?'pen':'accent'})`}" fill-opacity=".35" stroke="${k==='bot'?'var(--pen)':'currentColor'}" stroke-width="1.3"${k==='bot'?' stroke-dasharray="5 4"':''}/>`+T(x+w/2,26,c,15,DAM);x+=w});
  s+=`<path d="M${l} 40q0 8 8 8H${f((l+x)/2-8)}q8 0 8 7q0 -7 8 -7H${f(x-8)}q8 0 8 -8" fill="none" stroke="currentColor" stroke-width="1.4"/>`+T((l+x)/2,74,ca,16,DAM);return W(x+4,80,'Sơ đồ: '+P.map(p=>p[1]).join(', ')+'; cả thanh '+ca,s,460)}
/* băng giấy chia ô: P [[số ô, 'accent'|'pen', gạch?]] */
function o(L){const M=Math.max(...L.map(P=>P.reduce((t,p)=>t+p[0],0))),z=Math.min(26,380/M);let s='';L.forEach((P,k)=>{let x=3;for(const [n,m,g] of P)for(let j=0;j<n;j++){s+=`<rect x="${f(x)}" y="${3+k*34}" width="${f(z)}" height="24" fill="var(--${m||'accent'})" fill-opacity="${g?.08:.4}" stroke="currentColor" stroke-width="1.1"/>`+(g?`<path d="M${f(x+3)} ${24+k*34}l${f(z-6)} -18" stroke="var(--pen)" stroke-width="2"/>`:'');x+=z}});return W(M*z+6,L.length*34,'Băng giấy chia ô: '+L.map(P=>P.map(p=>p[0]).join(' và ')).join('; '),s)}
/* ---- thời gian ---- */
const TH=['Hai','Ba','Tư','Năm','Sáu','Bảy','CN'],iThu=s=>/ch[ủu] nh[ậa]t/i.test(s)?6:TH.findIndex(t=>new RegExp('thứ '+t,'i').test(s));
/* dải bảy ngày, dam {chỉ số: chữ dưới} */
const tuan=(D={})=>W(7*50+4,Object.keys(D).length?76:44,'Bảy ngày trong tuần',TH.map((t,i)=>`<rect x="${4+i*50}" y="4" width="46" height="34" rx="7" fill="${i in D?'var(--fill)':'var(--surface)'}" stroke="currentColor" stroke-width="1.2"/><text x="${27+i*50}" y="27" text-anchor="middle" font-size="15" font-weight="700" fill="${i in D?'var(--on-fill)':'currentColor'}">${t}</text>`+(D[i]?D[i].split(/ (?=\S+$)/).map((w,k)=>T(27+i*50,54+k*15,w,13)).join(''):'')).join(''),430);
/* dải ngày từ a đến b, ô cuối có thể là ? */
const ngay=(a,b,an)=>{const n=Math.abs(b-a)+1,p=Math.min(a,b),z=36;return W(n*z+4,46,`Các ngày từ ${p} đến ${p+n-1}`,Array.from({length:n},(_,k)=>{const v=p+k,h=v===a||v===b;return`<rect x="${3+k*z}" y="4" width="32" height="36" rx="6" fill="${h?'var(--fill)':'var(--surface)'}" stroke="currentColor" stroke-width="1.2"/><path d="M${3+k*z} 12h32" stroke="var(--pen)" stroke-width="2.4"/><text x="${19+k*z}" y="32" text-anchor="middle" font-size="15" font-weight="700" fill="${h?'var(--on-fill)':'currentColor'}">${an&&v===b?'?':v}</text>`}).join(''))};
const cot7=(a,b,an)=>{const L=[];for(let v=Math.min(a,b);v<=Math.max(a,b);v+=7)L.push(v);return W(L.length*92,50,'Cách nhau 7 ngày',L.map((v,k)=>`<rect x="${4+k*92}" y="6" width="38" height="38" rx="6" fill="var(--fill)" stroke="currentColor"/><text x="${23+k*92}" y="31" text-anchor="middle" font-size="16" font-weight="700" fill="var(--on-fill)">${an&&v===b?'?':v}</text>`+(k<L.length-1?`<path d="M${46+k*92} 34H${90+k*92}l-7 -4m7 4l-7 4" fill="none" stroke="var(--pen)" stroke-width="2"/>`+T(68+k*92,24,'7 ngày',11.5):'')).join(''))};
const gio=L=>L.length<2?`<div class="cong be" style="max-width:170px">${H.dh(L[0][0]%12||12,L[0][1],`Đồng hồ chỉ ${L[0][0]} giờ ${L[0][1]?L[0][1]+' phút':''}`)}</div>`:H.canh(...L.map(([h,m])=>H.dh(h%12||12,m,`Đồng hồ chỉ ${h} giờ ${m?m+' phút':''}`)));
/* ---- hình, tiền, cân, túi bi, hàng người ---- */
function gapKhuc(ten,dai){const n=ten.length,X=k=>26+k*(330/(n-1)),Y=k=>k%2?30:84;let s=`<path d="M${ten.map((_,k)=>f(X(k))+' '+Y(k)).join('L')}" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linejoin="round"/>`;ten.forEach((t,k)=>{s+=`<circle cx="${f(X(k))}" cy="${Y(k)}" r="4.5" fill="var(--pen)"/>`+T(X(k),Y(k)+(k%2?-10:20),t,15,DAM);if(k&&dai[k-1])s+=T((X(k)+X(k-1))/2+(k%2?-24:24),k%2?48:48,dai[k-1],n>4?12:13.500)});return W(382,112,'Đường gấp khúc '+ten.join(''),s,430)}
const tien=L=>{const C={100:'#c9b48a',200:'#d7a08c',500:'#e59aa8',1000:'#a9c39a'};let x=4,y=4,s='',w=0;for(const v of L){if(x>300){x=4;y+=46}s+=`<rect x="${x}" y="${y}" width="82" height="38" rx="4" fill="${C[v]||'#c9d2dc'}" stroke="#444" stroke-width="1.2"/><rect x="${x+4}" y="${y+4}" width="74" height="30" rx="2" fill="none" stroke="#fff" stroke-opacity=".8"/><text x="${x+41}" y="${y+25}" text-anchor="middle" font-size="16" font-weight="700" fill="#222">${H.N(v)} đ</text>`;x+=88;w=Math.max(w,x)}return W(w,y+42,'Các tờ tiền: '+L.join(', ')+' đồng',s)};
/* cân hai đĩa thăng bằng: trái, phải là danh sách [biểu tượng | số kg của quả cân, chữ] */
function can(A,B,l=0){   /* l > 0: đĩa trái thấp hơn (nặng hơn) */
  const d=(L,cx)=>L.map((v,k)=>{const x=cx+(k-(L.length-1)/2)*34;return typeof v==='number'?`<path d="M${f(x-12)} 62h24l4 -28h-32z" transform="rotate(180 ${f(x)} 48)" fill="#8d97a3" stroke="#4d5660"/><rect x="${f(x-5)}" y="27" width="10" height="8" rx="2" fill="#8d97a3" stroke="#4d5660"/><text x="${f(x)}" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#111">${v} kg</text>`:ic(v,x-17,28,34)}).join('');
  const dia=(x,y)=>`<path d="M${x-53} ${64+y}H${x+53}Q${x} ${86+y} ${x-53} ${64+y}" fill="var(--accent)" fill-opacity=".5" stroke="currentColor" stroke-width="1.5"/>`;
  return W(300,132,l?'Cân lệch, đĩa trái '+(l>0?'thấp':'cao')+' hơn':'Cân thăng bằng',`${dia(75,l)}${dia(225,-l)}<path d="M75 ${74+l}V${92+l}L225 ${92-l}V${74-l}M150 92V112M108 122H192L178 112H122Z" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/><g transform="translate(0 ${l})">${d(A,75)}</g><g transform="translate(0 ${-l})">${d(B,225)}</g>`,360)}
const MAU={đỏ:'bido',xanh:'bi',vàng:'bivang',tím:'tim',trắng:'#fff',hồng:'#f59ac0',cam:'cam'};
const bi=(m,x,y,z=26)=>{const c=MAU[m]||'bi';return c[0]==='#'?`<circle cx="${f(x+z/2)}" cy="${f(y+z/2)}" r="${f(z*.44)}" fill="${c}" stroke="#777"/>`:ic(c,x,y,z)};
function tui(L){const n=L.length,c=Math.min(6,Math.max(3,Math.ceil(n/2))),r=Math.ceil(n/c),w=c*30+24;return W(w,r*30+34,'Hộp có các viên bi: '+L.join(', '),`<path d="M6 8V${r*30+20}Q6 ${r*30+30} 16 ${r*30+30}H${w-16}Q${w-6} ${r*30+30} ${w-6} ${r*30+20}V8" fill="var(--surface)" stroke="currentColor" stroke-width="2.5"/>`+L.map((m,k)=>bi(m,13+(k%c)*30,r*30-4-Math.floor(k/c)*30)).join(''),w*1.3)}
/* hàng người (hoặc con vật): L tên hoặc '', noi {vị trí: 1} tô nền; dau: ghi đầu hàng ở bên trái */
function nguoi(L,o={}){const z=o.z||Math.min(46,370/L.length);return W(L.length*z+8,z+(L.some(Boolean)?26:8)+(o.dau?18:0),o.ten||'Hàng '+L.length+' bạn',(o.dau?T(4,14,'← đầu hàng',13,TRAI):'')+L.map((t,k)=>{const x=4+k*z,y=(o.dau?20:4),h=o.noi&&o.noi.includes(k);return(h?`<rect x="${f(x)}" y="${y-2}" width="${f(z-2)}" height="${f(z+2)}" rx="8" fill="var(--fill)" fill-opacity=".45"/>`:'')+ic(o.i?(Array.isArray(o.i)?o.i[k]:o.i):k%2?'nu':'nam',x+1,y,z-4)+(t?T(x+z/2-1,y+z+14,t,13.5,DAM):'')}).join(''),L.length*z*1.25)}
const cao=L=>{const z=[74,60,48,40];return W(L.length*92,104,'So sánh chiều cao',`<path d="M4 82H${L.length*92-4}" stroke="currentColor" stroke-width="2"/>`+L.map((t,k)=>ic(['bo_','me','nam','nu'][k%4],46+k*92-z[k]/2,82-z[k],z[k])+T(46+k*92,99,t,14,DAM)).join(''))};
/* bảng 100: vài hàng quanh số n, ô d hiện dấu ? */
function bang100(n,d,kem=1){const r=Math.floor((n-1)/10),a=Math.max(0,Math.min(8,r-1)),b=Math.min(9,a+2);let s='';for(let i=a;i<=b;i++)for(let j=0;j<10;j++){const v=i*10+j+1,x=3+j*36,y=3+(i-a)*28,h=v===n||v===d;s+=`<rect x="${x}" y="${y}" width="36" height="28" fill="${h?'var(--fill)':'var(--surface)'}" stroke="currentColor" stroke-width=".9"/><text x="${x+18}" y="${y+19}" text-anchor="middle" font-size="14" ${h?'font-weight="700"':''} fill="${h?'var(--on-fill)':'currentColor'}">${v===d&&kem?'?':v}</text>`}return W(366,(b-a+1)*28+6,'Một phần bảng các số từ 1 đến 100',s,440)}
/* ---- nhận ra đồ vật trong đề ---- */
const VAT=[[/bóng bay/,'bongbay'],[/bóng bàn/,'#ball'],[/quả bóng xanh|bóng xanh/,'bi'],[/quả bóng|bóng đá/,'bong'],[/dưa hấu|quả dưa/,'duahau'],[/bí ngô|quả bí/,'bingo'],[/cây|trồng/,'cay'],[/quả cam|cam\b/,'cam'],[/bưởi|quả mít|quả na|quả ổi/,'buoi'],[/táo/,'tao'],[/chuối/,'chuoi'],[/xoài/,'xoai'],[/cà rốt/,'carot'],[/khoai/,'khoai'],[/bông hoa|hoa hồng|bông\)|lọ hoa|\d bông|số hoa/,'hoa'],[/ngôi sao|ông sao/,'sao'],[/con cá|cá vàng/,'ca'],[/chim/,'chim'],[/con ong/,'ong'],[/\bgà\b/,'ga'],[/\bvịt\b/,'vit'],[/\bthỏ\b/,'tho'],[/mèo/,'meo'],[/con chó|\bchó\b/,'cho'],[/lợn/,'lon'],[/con bò/,'bo'],[/trâu/,'trau'],[/ngựa/,'ngua'],[/kẹo/,'keo'],[/trứng/,'trung'],[/bánh xe/,'banhxe'],[/bánh/,'banh'],[/xe đạp/,'xedap'],[/trên xe|xe buýt|xe khách/,'nam'],[/xe máy/,'bi'],[/ô tô|xe tải|\bxe\b/,'xe'],[/quyển vở|\bvở\b/,'vo'],[/nhãn vở/,'nhan'],[/sách|truyện|quyển/,'sach'],[/hộp bút/,'hopbut'],[/bút màu|bút mực|sáp màu/,'butmau'],[/bút/,'butchi'],[/thước/,'thuoc'],[/cục tẩy|cái tẩy/,'tay_'],[/con tem|\btem\b/,'tem'],[/nhãn/,'nhan'],[/viên bi|\bbi\b/,'bi'],[/xúc xắc/,'xucxac'],[/gạch/,'gach'],[/cái ghế|\bghế\b/,'ghe'],[/thìa/,'thia'],[/cốc|\bca\b/,'coc'],[/\bbát\b/,'bat'],[/gạo|kg đường|bao đường|thóc/,'gao'],[/quạt/,'quat'],[/\bdép\b/,'dep'],[/thuyền/,'thuyen'],[/bướm/,'buom'],[/\blá\b/,'la'],[/bạn|em bé|học sinh|người/,'nam']];
for(const v of VAT)v[0]=new RegExp(v[0].source.replace(/^\\b|\|\\b/g,m=>(m[0]==='|'?'|':'')+'(?<!\\p{L})').replace(/\\b/g,'(?!\\p{L})'),'u');
const vat=(s,mac='bi')=>{let k=1e9,r=mac;for(const [e,i] of VAT){const m=e.exec(s);if(m&&m.index<k&&HINH[i]){k=m.index;r=i}}return r};
/* vật đếm trong mỗi nhóm: "mỗi xe đạp có 2 bánh" đếm bánh xe, không đếm xe, không phải bánh ăn */
const vatNhom=(t,mac)=>{const e=/[Mm]ỗi ([^.,]*?) \d+ ([^.]*)/.exec(t);return !e?mac:/xe/.test(e[1])&&/bánh/.test(e[2])?'banhxe':/^chân/.test(e[2])?(/gà|vịt|chim/.test(e[1])?'changa':'chanmeo'):vat(e[2],mac)};
/* tên đồ vật để đặt hình vào phương án: phải khớp cả cụm */
const PA=[[/^mặt đồng hồ|^đồng hồ/i,'dongho'],[/đĩa ăn cơm/i,'dia'],[/đồng xu/i,'xu'],[/bánh xe/i,'banhxe'],[/xúc xắc/i,'xucxac'],[/đường giao nhau/i,'bienbao'],[/ê-ke/i,'eke'],[/cờ đuôi nheo/i,'co'],[/quyển sách/i,'sach'],[/quyển vở/i,'vo'],[/cánh cửa/i,'cua'],[/hộp quà/i,'qua'],[/hộp bánh|bao diêm/i,'hopchunhat'],[/viên gạch/i,'gach'],[/hộp sữa tươi/i,'hopchunhat'],[/tủ lạnh/i,'tulanh'],[/quả bóng/i,'bong'],[/lon nước/i,'lonnuoc'],[/hộp sữa bột/i,'lonnuoc'],[/quả cam/i,'cam'],[/quả trứng/i,'trung'],[/viên bi/i,'bi'],[/khúc gỗ/i,'go'],[/cái trống/i,'trong'],[/cuộn giấy/i,'giay'],[/địa cầu/i,'diacau'],[/lịch/i,'lich'],[/mặt bàn/i,'ban'],[/^thước/i,'thuoc'],[/^cái cân/i,'ban'],[/^con mèo/i,'meo'],[/^con chó/i,'cho'],[/^con gà/i,'ga'],[/^con vịt/i,'vit'],[/^con thỏ/i,'tho'],[/^con lợn/i,'lon'],[/^con bò/i,'bo'],[/^con ngựa/i,'ngua'],[/^con trâu/i,'trau'],[/^quả chuối/i,'chuoi'],[/^quả xoài/i,'xoai'],[/^bút chì/i,'butchi'],[/^cục tẩy/i,'tay_'],[/^hộp bút/i,'hopbut'],[/^hình lập phương|^khối lập phương/i,'lapphuong'],[/^khối hộp chữ nhật/i,'hopchunhat'],[/^khối trụ/i,'khoitru'],[/^khối cầu/i,'khoicau'],[/^hình tròn/i,'htron'],[/^hình vuông/i,'hvuong'],[/^hình tam giác/i,'htamgiac'],[/^hình chữ nhật/i,'hchunhat'],[/^can(?!\p{L})/iu,'can'],[/^[Cc]hai|^bình|^Bình (?:sữa|nước)/,'binh'],[/^xô|cái xô/i,'xo'],[/^nồi|^ấm/i,'am'],[/bàn học/i,'ban'],[/^bút /i,'butchi'],[/^thìa|cái thìa/i,'thia'],[/bàn chải/i,'banchai'],[/cửa ra vào/i,'cua'],[/^bao gạo|^túi gạo|^bao đường/i,'gao'],[/^quả dưa hấu/i,'duahau'],[/^quả bưởi|^quả ổi/i,'buoi'],[/^quả bí ngô/i,'bingo'],[/^quả táo/i,'tao']];
const bieuTuong=s=>{for(const [e,i] of PA)if(e.test(s)&&HINH[i])return i;return''};
const nho=(i,z=30)=>`<svg class="bt" viewBox="0 0 32 32" width="${z}" height="${z}" aria-hidden="true"><use href="#be-${i}" width="32" height="32"/></svg>`;
/* ---- chọn hình cho một câu ---- */
const chu=s=>String(s).replace(/<svg[\s\S]*?<\/svg>/g,' ▣ ').replace(/<table[\s\S]*?<\/table>/g,' ▣ ').replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&nbsp;|\u00a0/g,' ').replace(/&[a-z]+;/g,' ').replace(/(\d) (?=\d{3}(?!\d))/g,'$1').replace(/ - (?=[\d□])/g,' − ').replace(/\s+/g,' ').trim();
const SO='(\\d+)',PT=new RegExp(`${SO}(?: (?:kg|l|cm|dm|m|km))? ([+−×:]) ${SO}`),PTQ=new RegExp(`${SO} ([+−×:]) ${SO} = ${SO}`);
const DV=s=>{const c=u=>new RegExp(`\\d ${u}(?!\\p{L})`,'u').test(s);return/ki-lô-gam/.test(s)||c('kg')?' kg':/(?<!\p{L})lít(?!\p{L})/u.test(s)||c('l')?' l':/xăng-ti-mét/.test(s)||c('cm')?' cm':/đề-xi-mét/.test(s)||c('dm')?' dm':/ki-lô-mét/.test(s)||c('km')?' km':/(?<!-)mét(?!\p{L})/u.test(s)||c('m')?' m':/tuổi/.test(s)?' tuổi':/đồng(?! hồ)/.test(s)?' đồng':''};
const p3=(...L)=>L.every(v=>/^[1-9]0*$/.test(v))&&new Set(L.map(v=>String(v).length)).size===L.length;
const cua=s=>[...s.matchAll(/(\d+) giờ(?: (\d+) phút)?/g)].map(m=>[+m[1],+(m[2]||0)]);
const tenRieng=t=>[...new Set([...t.matchAll(/(?<=^|[.,;:?] |và |Hỏi |hơn |cho )(\p{Lu}\p{Ll}*)(?= (?:có|hơn|cao|cân|\d))/gu)].map(m=>m[1]))].filter(x=>!/^(Có|Hỏi|Một|Quả|Bao|Con|Cây|Lớp|Mẹ|Anh|Hàng|Trong|Dây|Băng)$/.test(x));
/* phép tính a op b; an: kết quả chưa biết */
function phep(a,op,b,c,t,x){
  const {lop}=x,dv=DV(t),vv=op==='+'&&/^Mỗi/.test(t)?vatNhom(t,''):vat(t,''),loiVan=!!vv||/(?<!\p{L})[Tt]hôn /u.test(t),i=vv||(lop<2?'tao':'bi'),it=/[Cc]ả hai cân/.test(t)?'':vv||(dv===' kg'?'gao':dv===' l'?'can':'');
  if(op==='×'){const i=vatNhom(t,/[Mm]ỗi/.test(t)?'bi':vv||'bi');if(a*b<=50)return deu(b,a,dv?'bi':i);return''}
  if(op===':')return /chia đều|rót đều|thành \d+ (phần|đoạn)/i.test(t)?deu(b,a/b,dv?'bi':i):a/b<=10&&b<=10?deu(a/b,b,dv?'bi':i):'';
  const hoiHon=/(hơn|kém)[^.]*(bao nhiêu|mấy|\?)|\d (hơn|kém) \d+ là/i.test(t),hon=/(nhiều|dài|cao|nặng|lớn) hơn|\bhơn\b/i.test(t),kem=/(ít|ngắn|thấp|nhẹ|bé) hơn|\bkém\b/i.test(t),N=tenRieng(t);
  if(op==='−'&&hoiHon){if(a<=10&&!dv&&loiVan)return hang([[N[0]||'',a,i],[N[1]||'',b,i]]);if(a>100&&!loiVan)return'';if(lop<2)return dv?o([[[a]],[[b,'pen']]]):que([[Math.floor(a/10),a%10,a],[Math.floor(b/10),b%10,b]]);return thanh([['',a,'',a+dv,{n:a-b,chu:'?'}],['',b,'',b+dv]])}
  if(hon||kem){const lon=op==='+';if(lop<2&&!dv&&Math.max(a,c)<=10)return hang([['',a,i],['',lon?c:c,i,lon?b:0]]);if(lop>1&&c>0)return thanh(lon?[['',a,loiVan&&!dv?i:'',a+dv],['',c,loiVan&&!dv?i:'',a+dv,{n:b,chu:b+dv}]]:[['',a,loiVan&&!dv?i:'',a+dv],['',c,loiVan&&!dv?i:'','?',{n:b,chu:b+dv,thieu:1}]])}
  if(dv===' cm'&&Math.max(a,c)<=20)return op==='+'?o([[[a],[b,'pen']]]):o([[[a-b],[b,'pen',1]]]);
  if(dv&&dv!==' tuổi'||loiVan&&lop>1&&Math.max(a,c)>20)return lop<2?(Math.max(a,c)<100?op==='+'?queCong(a,b):queTru(a,b):''):op==='+'?gop([[a,a+dv],[b,b+dv]],'?',it):gop([[c,'?'],[b,(/trong đó có/.test(t)?'':'bớt ')+b+dv,'bot']],a+dv,it);
  if(op==='−'&&a<=20&&/bóng xanh/.test(t))return mau2(b,a-b);
  if(op==='+'){if(c<=20)return loiVan||lop<2?nhom([[a,i],[b,hai(t,i,lop,loiVan)]]):H.o10(a,b);return c>100&&(a>99||b>99)?khoi([[a,a],[b,b]]):queCong(a,b)}
  if(a<=20&&/trong đó có \d+ bạn nữ/.test(t))return nhom([[a-b,'nam'],[b,'nu']]);
  if(a<=20)return loiVan||lop<2?bot(a,b,i):bot(a,b,'bi');
  return a>100?khoi([[a,a],[b,'bớt '+b]]):queTru(a,b);
}
const mau2=(a,b)=>{const n=a+b;let s='';for(let k=0;k<n;k++)s+=ic(k<a?'bi':'bido',2+hangX(k),2+Math.floor(k/10)*34);return W(hangX(Math.min(10,n)-1)+36,Math.ceil(n/10)*34+2,`${a} bóng xanh và ${b} bóng đỏ`,s)};
/* loại vật thứ hai trong bài cộng: gà và vịt, cây cam và cây bưởi; phép tính trơn lớp 1 thì đổi quả */
const hai=(t,i,lop,lv)=>{if(!lv)return lop<2?'cam':i;const m=/(?:và|,) (.*)/.exec(t.replace(/Hỏi.*/,''));if(!m||/^\d+ bạn/.test(m[1]))return m?'nu':i;return vat(m[1],i)};
const queCong=(a,b)=>que([[Math.floor(a/10),a%10,a],[Math.floor(b/10),b%10,b]]);
function queTru(a,b){const c=Math.floor(a/10),d=a%10,m=Math.floor(b/10),n=b%10;return n<=d?que([[c,d,null,m,n]]):que([[c-1,d+10,null,m,n]])}
function hinh(x){
  const theoDap=()=>{const m=new RegExp(`^${SO} ([+−×:]) ${SO}(?: = (\\d+))?$`).exec(chu(x.dap||''));if(!m)return'';const a=+m[1],b=+m[3],c={'+':a+b,'−':a-b,'×':a*b,':':a/b}[m[2]];if(c<0||c>1000||a>1000||!Number.isInteger(c)||m[4]&&+m[4]!==c)return'';return chuT(phep(a,m[2],b,c,'',x),`${a} ${m[2]} ${b} = ${c}`)};
  const t=chu(x.de),g=chu((x.giai||[]).join(' ; ')),lop=x.lop,ma=x.ma||'',R=(truoc,sau)=>({truoc:truoc||'',sau:sau||''});let m;
  if(/▣/.test(t))return R();
  /* thời gian */
  if(/Kim ngắn/.test(t)&&/kim dài/.test(t)&&cua(g).length)return R('',gio([cua(g)[0]]));
  if(/(giờ)/.test(t)&&!/24 giờ/.test(t)&&cua(t).length){const L=cua(t);
    if(/kim phút.*chỉ|còn gọi|buổi nào|là mấy giờ|bằng bao nhiêu phút/.test(t)&&L.length===1&&!/nữa/.test(t))return R('',L[0][0]===1&&/phút\?/.test(t)?'':gio([L[0]]));
    if(/\d giờ nữa|cách đây|kéo dài \d/.test(t)){const c=PTQ.exec(g);return R(gio([L[0]]),c?gio([[+c[1],0],[+c[4],0]]):'')}
    if(L.length>=2)return R(gio(L.slice(0,2)));if(/chỉ \d+ giờ|Lúc \d+ giờ/.test(t))return R('',gio([L[0]]))}
  if((m=/(?:Hôm nay|Tờ lịch hôm nay ghi:?)[^.]*?((?:thứ|chủ) \p{L}+)/iu.exec(t))&&!/ngày \d+/.test(t)){const a=iThu(m[1]);const k=[...g.matchAll(/(?:thứ|chủ) \p{L}+/giu)].map(v=>iThu(v[0]));return R(a<0?'':tuan({[a]:'hôm nay'}),a<0||!k.length||/Thứ tự các ngày/.test(g)?'':tuan({[a]:'hôm nay',[k[k.length-1]]:k[k.length-1]===a?'hôm nay':'đáp án'}))}
  if(/ngày/i.test(t)&&!/bao nhiêu ngày\?|1 ngày/.test(t.replace(/Hỏi còn.*|Còn.*/,''))||/tuần (sau|trước)|còn (bao nhiêu|mấy) ngày/i.test(t)){const L=[...t.matchAll(/ngày (\d+)/gi)].map(v=>+v[1]),c=PTQ.exec(g);
    if(L.length>=2&&L[0]!==L[1]){const d=Math.abs(L[1]-L[0]);return R(d%7===0?cot7(L[0],L[1]):d<=10?ngay(L[0],L[1]):'')}
    if(L.length&&c&&/[+−]/.test(c[2])){const e=+c[4],d=Math.abs(e-L[0]);if(+c[1]===L[0]&&d<=21)return R(d%7===0&&d?cot7(L[0],e,1):d<=10?ngay(L[0],e,1):'');const h=Math.abs(+c[1]-L[0]);if(h<=10&&+c[3]===L[0])return R(ngay(L[0],+c[1]))}
    if(L.length&&(m=/ngày (\d+)\.?$/.exec(g.replace(/ ;.*$/,'')))&&Math.abs(m[1]-L[0])<8&&+m[1]!==L[0])return R(ngay(L[0],+m[1],1))}
  if((m=/lịch .*?: (.*)\. .* học (\p{L}+(?: \p{L}+)?) vào ngày/iu.exec(t)))return R(tuan({}));
  if(/đi học từ thứ|nghỉ học vào thứ|cả tuần|Dãy nào viết đúng thứ tự các ngày|bắt đầu đọc truyện vào/i.test(t))return R(tuan(/nghỉ học vào/.test(t)?{5:'nghỉ',6:'nghỉ'}:(m=/truyện vào ((?:thứ|chủ) \p{L}+)/iu.exec(t))?{[iThu(m[1])]:'tập 1'}:{}));
  /* tách, gộp trong phạm vi 10 */
  if((m=/^(\d+) gồm (?:(\d+) và (?:mấy|□))?/.exec(t))&&+m[1]<=10){const n=+m[1],k=/(\d+) và (\d+)/.exec(g),a=m[2]!=null?+m[2]:k?+k[1]:0;return m[2]!=null?R(H.canh(H.tach(n,a,'?'),nhom([[a,'bi'],[n-a,'bido']])),''):R(day(n,'bi'),k&&+k[1]+ +k[2]===n?H.tach(n,+k[1],+k[2]):'')}
  if((m=/(\d+) và (\d+) là (□|mấy)/.exec(t)))return R(nhom([[+m[1],'bi'],[+m[2],'bido']]));
  if((m=/Có (\d+) (.*?), trong đó có (\d+) .*?màu xanh/.exec(t))&&+m[1]<=10)return R(nhom([[+m[3],'bi'],[+m[1]-m[3],'bido']]));
  if((m=/^(\d+) gồm (\d+) và (\d+)/.exec(g))&&lop<2&&+m[1]<=10)return R('',H.canh(H.tach(+m[1],+m[2],+m[3]),nhom([[+m[2],vat(t)],[+m[3],vat(t)]])));
  if((m=/thứ nhất (\d+) quả, đĩa thứ hai (\d+) quả, đĩa thứ ba (\d+) quả/.exec(t)))return R(nhom([[+m[1],'cam'],[+m[2],'cam'],[+m[3],'cam']]));
  if((m=/^Số thích hợp|^Đếm thêm|^Điền số|□/.exec(t))&&(m=/((?:(?:\d+|□), ?){2,}(?:\d+|□))/.exec(t))){const L=m[1].split(/, ?/).map(v=>v==='□'?'?':+v),k=L.filter(v=>v!=='?'),M=Math.max(...k);if(M<=10)return R(bac(L));
    const i=L.indexOf('?'),st=i>1?L[1]-L[0]:L[L.length-1]-L[L.length-2],a=i===0?L[1]-st:L[0],N=[];for(let q=0;q<L.length;q++)N.push(a+q*st);const up=st>0?N:[...N].reverse(),z=Math.abs(st);if(lop<2)return R(M<=100&&z===1?bang100(N[Math.min(1,i?0:1)],N[i]):'',z===10?que(up.map(v=>[Math.floor(v/10),v%10,v]).slice(0,4)):'');
    return R(H.tia(up[0],up[up.length-1],z,{chu:up.filter(v=>v!==N[i]),dam:{[N[i]]:'?'},nhay:up.slice(1).map((v,q)=>[up[q],v,'+'+z])}))}
  /* hình, vị trí */
  if(/con vật|Bên (trái|phải) con/.test(t)&&(m=/: (.*?)\. /.exec(t))){const C=m[1].split(', ').map(v=>vat(v,''));if(C.every(Boolean)&&C.length>2)return R(nguoi(C.map(()=>''),{i:C,z:46,ten:m[1]}))}
  if(/hàng dọc/.test(t)&&(m=/(?:đầu hàng|Thứ tự)[^:]*: (\p{Lu}\p{Ll}*), (\p{Lu}\p{Ll}*), (\p{Lu}\p{Ll}*)/u.exec(g)))return R('',nguoi([m[1],m[2],m[3]],{z:60,dau:1}));
  if((m=/(?:Một hàng (?:ngang|dọc) có|Có|Hàng có) (\d+) (?:bạn|cây)/.exec(t))&&/thứ \d+|đầu hàng|cuối hàng|đứng đầu|đứng cuối/.test(t)&&+m[1]<=10){const n=+m[1],k=/thứ (\d+)/.exec(t),v=k?+k[1]-1:/cuối/.test(t)?n-1:0,L=Array(n).fill('');L[v]=(/(\p{Lu}\p{Ll}*) đứng/u.exec(t.replace(/^.*?\. /,''))||['',''])[1].replace(/^Bạn$/,'');if(!L[v])L[v]=(/bạn (\p{Lu}\p{Ll}*)/u.exec(t)||/(\p{Lu}\p{Ll}*) đứng/u.exec(t)||['',''])[1]||' ';return R(nguoi(L,{noi:[v],dau:!/ngang|cây/.test(t),i:/cây/.test(t)?'cay':'',ten:`Hàng ${n}, tô vị trí ${v+1}`}))}
  if((m=/(?:cao đến thấp|thấp đến cao): (\p{Lu}\p{Ll}*), (\p{Lu}\p{Ll}*), (\p{Lu}\p{Ll}*)/u.exec(g)))return R('',cao(/cao đến thấp/.test(g)?[m[1],m[2],m[3]]:[m[3],m[2],m[1]]));
  if((m=/^Quả (.*) ở trên mặt bàn|^(.*?) ở trên mặt bàn, (.*?) ở dưới gầm bàn/.exec(t))){const a=vat(t.split(',')[0].toLowerCase(),'cap'),b=vat((t.split(',')[1]||'').split('.')[0],'cap');return R(trenBan(a,b))}
  if(/dạng (hình|khối) gì/.test(t)){if(/tờ tiền/i.test(t))return R(tien([1000]));const i=bieuTuong(t);return R(i?W(64,64,'',ic(i,2,2,60),110):'')}
  {const G=[...t.matchAll(/Đường gấp khúc (\p{Lu}{3,6}) có ([^.]*)\./gu)];if(G.length===2)return R(G.map(v=>gapKhuc([...v[1]],[...v[2].matchAll(/(\d+) cm/g)].map(q=>q[1]+' cm'))).join(''))}
  if((m=/Cho (\d) điểm, không có ba/.exec(t))&&+m[1]<8)return R(diem(+m[1],0),diem(+m[1],1));
  if((m=/điểm A và (\d) điểm/.exec(t))&&+m[1]<7)return R(diem(+m[1]+1,0),diem(+m[1]+1,1,1));
  if(/cột/.test(t)&&/khối/.test(t)){const K={Hai:2,hai:2,Ba:3,ba:3};if((m=/cột có ((?:\d+(?:, | và ))+\d+) khối/.exec(t)))return R(cotKhoi(m[1].split(/, | và /).map(Number)));if((m=/(Hai|hai|Ba|ba) cột[^.]*?(?:mỗi cột|đều có) (\d+)/.exec(t)))return R(cotKhoi(Array(K[m[1]]).fill(+m[2])))}
  if(/Đường gấp khúc nào/.test(t))return R();
  if(/que tính/.test(t)&&/[Xx]ếp/.test(t)&&lop<2){const S=x=>/tam giác/.test(x)?3:/chữ nhật/.test(x)?5:4,L=[...t.matchAll(/(\d+|một|hai) hình (vuông|tam giác|chữ nhật)/g)].flatMap(v=>Array(+v[1]||({một:1,hai:2})[v[1]]).fill(S(v[2])));if(L.length&&L.length<6)return R('',queHinh(L))}
  if((m=/Ghép khít (hai|ba|bốn) hình vuông/.exec(t)))return R('',o([[[{hai:2,ba:3,bốn:4}[m[1]]]]]));
  if((m=/(?:đồ vật|con vật)[^:]*: ([^.]*)\./.exec(t))){const L=m[1].split(/, | và /).map(v=>bieuTuong(v)||vat(v,''));if(L.length>2&&L.every(Boolean))return R(dayVat(L))}
  if((m=/Đường gấp khúc (\p{Lu}{3,6})/u.exec(t))&&!/Đường gấp khúc \p{Lu}+ có.*Đường gấp khúc|nào/u.test(t)){const N=[...m[1]],D=N.slice(1).map((q,k)=>{const r=new RegExp(`(?<!\\p{Lu})${N[k]}${q}(?: =| dài) (\\d+) cm`,'u').exec(t);return r?r[1]+' cm':/dài \d+ cm/.test(t)?'?':''});return R(gapKhuc(N,D))}
  if((m=/gồm (\d) đoạn thẳng, mỗi đoạn dài (\d+) cm/.exec(t)))return R(gapKhuc([...'ABCDEGH'].slice(0,+m[1]+1),Array(+m[1]).fill(m[2]+' cm')));
  /* tiền */
  if(/đồng/.test(t)&&lop>1){const L=[];for(const v of t.matchAll(/(\d+) tờ (\d+) đồng/g))if(+v[1]<=9)for(let k=0;k<v[1];k++)L.push(+v[2]);{const P=[...t.replace(/(Hỏi|Bạn nào).*/,'').matchAll(/(\p{Lu}\p{Ll}*) có ([^.]*?)(?=, \p{Lu}|\.|$)/gu)];if(P.length>1)return R(P.map(v=>chuT(tien([...v[2].matchAll(/(\d+) tờ (\d+) đồng/g)].flatMap(q=>Array(+q[1]).fill(+q[2]))),v[1])).join(''))}if(L.length&&L.length<=10&&!/^Trong các tờ/.test(t)){const s=/Đổi 1 tờ (\d+) đồng được bao nhiêu tờ (\d+)/.exec(t);return R(tien(L),s&&s[1]/s[2]<=10?tien(Array(s[1]/s[2]).fill(+s[2])):'')}if(/^Trong các tờ/.test(t))return R(tien([100,200,500,1000]))}
  /* túi bi, màu áo */
  if(/hộp|túi/i.test(t)&&/bi |bi,|quả bóng/.test(t)&&/màu|bi (đỏ|xanh)|lấy/i.test(t)){const L=[];for(const v of t.matchAll(/(\d+) (?:viên bi|quả bóng)(?: màu)? (đỏ|xanh|vàng|tím|trắng|hồng)/g))for(let k=0;k<+v[1];k++)L.push(v[2]);if(L.length&&L.length<=20)return R(tui(L));const n=/màu ([^.]*)/.exec(t);if(n){const c=n[1].match(/đỏ|xanh|vàng|tím|trắng|hồng/g);if(c)return R(tui([...c,...c]))}const s=/chỉ có bi (đỏ|xanh)/.exec(t);if(s){const h=/cả bi (đỏ|xanh) và bi (đỏ|xanh)/.exec(t);return R(H.canh(tui([s[1],s[1],s[1],s[1]]),h?tui([h[1],h[2],h[1],h[2]]):''))}}
  if((m=/màu áo[^:]*: ([^.]*)\./.exec(t))){const L=m[1].split(', ');return R(W(L.length*32+4,34,'Màu áo: '+m[1],L.map((c,k)=>bi(c,3+k*32,3,28)).join('')))}
  if((m=/(\d) tấm thẻ ghi các số từ 1 đến (\d+)/.exec(t)))return R(the(Array.from({length:+m[2]},(_,k)=>k+1)));
  if((m=/thẻ(?: ghi các số| )?:? ?(\d)[,;] (\d)(?:[,;] (\d))?/.exec(t))||(m=/thẻ (\d) và (\d)()/.exec(t)))return R(the([m[1],m[2],m[3]].filter(Boolean)));
  if(/xúc xắc/.test(t))return R(W(6*44,46,'Sáu mặt xúc xắc',[1,2,3,4,5,6].map((n,k)=>mat(n,3+k*44,3)).join('')));
  /* cân, lượng nước */
  if((m=/đĩa bên trái đặt (.*?), đĩa bên phải đặt các quả cân ([^.]*)/.exec(t)))return R(can([vat(m[1],'gao')],[...m[2].matchAll(/(\d+) kg/g)].map(v=>+v[1])));
  if((m=/đĩa bên trái có (.*?) và quả cân (\d+) kg, đĩa bên phải có quả cân (\d+) kg/.exec(t)))return R(can([vat(m[1],'gao'),+m[2]],[+m[3]]));
  if((m=/đầy (\d+) ca|được (\d+) ca đầy/.exec(t))&&+(m[1]||m[2])<=10){const n=+(m[1]||m[2]);return R(n>0?day(n,'coc'):'')}
  {const L=[...t.replace(/Hỏi.*/,'').matchAll(/(?:^|, |\. |; |và )([^,.;]*?) (cân nặng|nặng|dài|chứa|cao|trồng được|thứ (?:nhất|hai|ba)) (\d+) ?(kg|l|cm|m|dm|ô|cây)(?!\p{L})/gu)].map(v=>[v[0],v[1].replace(/^.*: /,'')+(/^thứ/.test(v[2])?' '+v[2]:''),v[3],v[4]]).filter(v=>v[1].length<26);if(L.length>=3||L.length===2&&(!PTQ.test(g)&&/nào/.test(t)||L[0][3]==='ô')){const u=' '+L[0][3];if(lop<2&&u===' ô')return R(o(L.map((v,k)=>[[+v[2],k%2?'pen':'accent']])));return R(thanh(L.map(v=>{const n=v[1].replace(/^(có|Có) /,'').trim(),i=bieuTuong(n)||vat(n.toLowerCase(),'');return[n[0].toUpperCase()+n.slice(1),+v[2],i,v[2]+u]})))}}
  /* mỗi bạn có mấy cái */
  {const L=[...t.replace(/(Hỏi|Bạn nào|Câu nào).*/,'').matchAll(/(\p{Lu}\p{Ll}*) có (\d+) ([^,.;]*)/gu)];if(L.length>=2&&(L.length>=3||!PTQ.test(g)||/Câu nào/.test(t))&&!/nhiều hơn|ít hơn/.test(t.replace(/(Hỏi|Câu nào).*/,''))){const M=Math.max(...L.map(v=>+v[2]));return R(M<=10?hang(L.map(v=>[v[1],+v[2],vat(v[3])])):lop<2?que(L.map(v=>[Math.floor(v[2]/10),v[2]%10,v[1]+': '+v[2]])):thanh(L.map(v=>[v[1],+v[2],vat(v[3]),v[2]])))}}
  if(lop<2&&(m=/Có (\d+) (.*?)(?: và|,) (\d+) ([^.]*)\./.exec(t))&&+m[1]<=10&&+m[3]<=10&&/Mỗi|Câu nào đúng|nào ít hơn|nào nhiều hơn/.test(t))return R(doi(+m[1],+m[3],vat(m[2]),vat(m[4])));
  if((m=/Hàng trên (\d+), hàng dưới (\d+)/.exec(t)))return R(doi(+m[1],+m[2],'hoa','hoa'));
  if((m=/(?:từ|Từ) (?:ba|hai|bốn) chữ số ((?:\d, ?)+\d)/.exec(t)))return R(the(m[1].split(/, ?/)));
  if((m=/(?:(\d+) trăm)?(?:(?:, | và )?(\d+) chục)?(?:(?:, | và )?(\d+) đơn vị)?/.exec((/gồm (.*)/.exec(t)||/^(\d+ (?:trăm|chục) .*)/.exec(t)||['',''])[1]))&&(m[1]||m[2])){const n=(+m[1]||0)*100+(+m[2]||0)*10+(+m[3]||0);if(n<1000)return R(so(n,lop))}
  if((m=/^Số (\d+) (?:gồm|đọc)/.exec(t))&&+m[1]>10&&+m[1]<1000)return R(so(+m[1],lop));
  if((m=/(\d+) trăm để/.exec(t)))return R(khoi([[m[1]*100]]));
  if(/□/.test(t)&&(t.match(/\+/g)||[]).length===2&&(m=(t.match(/\d+/g)||[]).map(Number))&&Math.max(...m)>100&&Math.max(...m)<1000)return R(so(Math.max(...m),lop));
  if((m=/^Viết (?:số )?(\d+) thành tổng/.exec(t)))return R(so(+m[1],lop));
  if((m=/tròn (chục|trăm) liền (?:trước|sau)[^\d]*(\d+)/.exec(t))){const z=m[1]==='chục'?10:100,n=+m[2],a=Math.max(0,Math.floor(n/z)*z-2*z);return R('',H.tia(a,a+(a+5*z>1000?4:5)*z,z,{dam:{[n]:'★'}}))}
  /* bảng các số đến 100 */
  if(/Bảng các số từ 1 đến 100|bảng các số từ 1 đến 100/.test(t)){const n=/(?:số|có số) (\d+) (?:là|là số nào)/.exec(t),k=/là (\d+) [−+] 10 = (\d+)/.exec(g)||/(?:cuối cùng là) ((\d+))/.exec(g);if(n&&k)return R(bang100(+n[1],+k[2]));if(/lớn nhất|bao nhiêu số/.test(t))return R(bang100(100,0));return R('',n?bang100(+n[1],0):'')}
  if((m=/^Số ngay (trên|dưới) (\d+)/.exec(t)))return R(bang100(+m[2],+m[2]+(m[1]==='trên'?-10:10)));
  if(/^Dãy/.test(t)&&(m=/^\d+(?:[,;] \d+){2,5}$/.exec(chu(x.dap||''))))return R('',dsSo(m[0].split(/[,;] /).map(Number),lop));
  if(/^Cách viết/.test(t)&&(m=/^(\d+) [<>] (\d+)$/.exec(chu(x.dap||''))))return R('',dsSo([+m[1],+m[2]],lop));
  /* so sánh, sắp xếp */
  if((m=/(?<!\d [+−×:] )(?<!\d)(\d+) (?:…|<|>|=) (\d+)(?! [+−×:]|\d)/.exec(t.replace(/ là$/,'')))&&!/□/.test(t)&&!/< … </.test(t))return R(dsSo([+m[1],+m[2]],lop));
  if((m=/(\d+) < … < (\d+)|ở giữa (?:số )?(\d+) và (?:số )?(\d+)|lớn hơn (\d+) và bé hơn (\d+)/.exec(t))){const a=+(m[1]||m[3]||m[5]),b=+(m[2]||m[4]||m[6]);if(b-a<=10&&b<=10)return R(bac(Array.from({length:b-a+1},(_,k)=>k&&k<b-a?'?':a+k)));const z=/tròn chục/.test(t)?10:1,n=(b-a)/z;if(n<=12&&lop>1)return R(H.tia(a,b,z,{chu:[a,b]}),H.tia(a,b,z,{dam:Object.fromEntries(Array.from({length:n-1},(_,k)=>[a+(k+1)*z,'']))}));return R('',b<=100&&b-a<=20?bang100(a,b,0):'')}
  if((m=/(?:số|đến (?:lớn|bé):?|trong|So sánh) ((?:\d+(?:[,;] | và ))+\d+)/.exec(t))&&!/chữ số|thẻ|tổng|tích|hiệu|tròn chục|thừa số/i.test(t)&&!/^Trong phép/.test(t)&&!/\d [+−×:] \d/.test(t)){const L=m[1].split(/[,;] | và /).map(Number);if(L.length>1&&!/^Với ba số/.test(t))return L.length<=4?R(dsSo(L,lop)):R('',Math.max(...L)<=10?dsSo(L,lop):lop>1?dsSo(L,lop):'')}
  if((m=/(\d+) [<>] (\d+) là cách viết đúng|sai là (\d+) [<>] (\d+)/.exec(g)))return R('',dsSo([+(m[1]||m[3]),+(m[2]||m[4])],lop));
  if((m=/(?:liền (?:trước|sau)|ngay (?:trước|sau)|ngay sau số|ngay trước số)[^\d]*(\d+)/.exec(t))&&!/tròn/.test(t)&&+m[1]<=1000){const n=+m[1];if(n<=10&&lop<2)return R('',bac([n-1,n,n+1].filter(v=>v>=0&&v<=10)));if(lop<2)return R('',bang100(n,0));const a=Math.max(0,n-3);return R('',H.tia(a,a+6,1,{dam:{[n]:'★'}}))}
  if((m=/(\d+) (?:là|bằng) mấy đề-xi-mét|(\d+) cm = … dm|(\d+) dm|1 m = … cm/.exec(t))&&/cm|xăng|đề/.test(t)&&/bằng|=|là mấy|bao nhiêu/.test(t)&&!PT.test(t))return R('',DM);
  /* phép tính */
  if((m=/(?<!\+ )(?<!\d)(\d+) \+ (\d+) \+ (\d+) = /.exec(g))&&DV(t)&&lop>1&&![m[1],m[2]].every(v=>v===m[3]))return R(gop([1,2,3].map(k=>[+m[k],m[k]+DV(t)]),'?',vat(t,'')));
  if(!/\d [+−×:]/.test(t)&&!DV(t)&&(m=/(?<!\+ )(?<!\d)(\d+) \+ (\d+) \+ (\d+) = /.exec(g))&&Math.max(m[1],m[2],m[3])<=10)return R('',nhom([1,2,3].map(k=>[+m[k],vatNhom(t,vat(t))])));
  if((m=/(\d+) được lấy (\d+) lần/.exec(t))&&m[1]*m[2]<=50)return R(deu(+m[2],+m[1]));
  if((m=/(\d+)((?: \+ \1){2,})(?! [+−]| \d)/.exec(g+' '))&&lop>1&&!/[+−×:] \d/.test(t)){const k=m[2].split('+').length;if(m[1]*k<=50)return R(deu(k,+m[1],vatNhom(t,vat(t))))}
  if(!/hơn|kém/.test(t)&&(vat(t,'')||DV(t))){const L=[...g.matchAll(/(\d+) ([+−]) (\d+) = (\d+)/g)];if(L.length===2&&L[1][1]===L[0][4]&&L[0][4]!==L[0][1]){const [p,q]=L;if(p[2]==='+'&&q[2]==='+'&&lop>1&&DV(t))return R(gop([p[1],p[3],q[3]].map(v=>[+v,v+DV(t)]),'?',vat(t,'')));if(vat(t,'')&&Math.max(+p[1],+p[4],+q[4])<=20)return R('',baBuoc(+p[1],p[2],+p[3],q[2],+q[3],+p[4],+q[4],vat(t)))}}
  if((m=/(\d+)((?: \+ \1){2,})(?! [+−]| \d)/.exec(t+' '))&&lop>1){const k=m[2].split('+').length;if(m[1]*k<=50)return R(deu(k,+m[1],vatNhom(t,vat(t))))}
  if((m=/^Tính (\d+) ([+−]) (\d+) bằng cách/.exec(t))){const a=+m[1],b=+m[3],p=m[2]==='+';return R(p?nhom([[a,'bi'],[b,'bido']]):'',p?H.o10(a,b):bot(a,b,'bi'))}
  if((m=/bao nhiêu cách tách (\d+) thành hai số/.exec(t))&&+m[1]<=10){const n=+m[1],L=[];for(let k=1;k<=n/2;k++)L.push([k,n-k]);return R(day(n,'bi'),W(108+n*30,L.length*32+4,'Các cách tách '+n,L.map(([p,q],r)=>T(4,24+r*32,`${p} và ${q}`,16,DAM+' '+TRAI)+Array.from({length:n},(_,k)=>ic(k<p?'bi':'bido',74+k*30+(k>=p?10:0),3+r*32,26)).join('')).join('')))}
  if((m=/^(\d{3}) = \?/.exec(t)))return R(so(+m[1],lop));
  if(/^Phép (tính|nhân|chia) nào|^Trong các phép|^Hai thừa số nào|cách (tách|làm)/.test(t)){const L=[...g.matchAll(/(\d+) ([+−]) (\d+) = (\d+)/g)].slice(0,4);if(lop<2&&L.length>1&&L.every(v=>Math.max(+v[1],+v[4])<=10))return R('',nhieuPhep(L));if(L.length>1&&/bao nhiêu phép/.test(t))return R();return R('',theoDap())}
  if((m=/(\d+) ([+−]) (\d+) ([+−]) (\d+)(?! [+−×:])/.exec(t))&&!DV(t)){const a=+m[1],b=+m[3],c=+m[5],s1=m[2]==='+'?a+b:a-b,s2=m[4]==='+'?s1+c:s1-c;if(p3(a,b,c)&&m[2]==='+'&&m[4]==='+')return R('',so(s2,lop));if(Math.max(a,s1,s2)<=20)return R('',baBuoc(a,m[2],b,m[4],c,s1,s2));if(Math.max(a,s1,s2)<=1000)return R('',chuT(phep(a,m[2],b,s1,'',x),`${a} ${m[2]} ${b} = ${s1}`)+chuT(phep(s1,m[4],c,s2,'',x),`${s1} ${m[4]} ${c} = ${s2}`));return R()}
  if((m=PT.exec(t))){const a=+m[1],b=+m[3],op=m[2],c=op==='+'?a+b:op==='−'?a-b:op==='×'?a*b:a/b;if(c<0||c>1000||a>1000||!Number.isInteger(c))return R();const h=phep(a,op,b,c,t,x);return op===':'?R(a<=20?day(a,vat(t)):'',h):R(h)}
  if((m=PTQ.exec(g))){const a=+m[1],b=+m[3],c=+m[4],op=m[2];if(Math.max(a,b,c)>1000||(op==='−'&&c!==a-b))return R();const co=[a,b].every(v=>new RegExp(`(?<!\\d)${v}(?!\\d)`).test(t)),h=phep(a,op,b,c,t,x);return co&&op!==':'?R(h):op===':'&&co?R(a<=20?day(a,vat(t)):'',h):R('',h)}
  /* cấu tạo số */
  if(/đọc|viết|gồm|chữ số|chục|trăm|tổng|□/i.test(t)&&!/chẵn|có bao nhiêu số|liên tiếp/.test(t)){const dd=chu(x.dap||'');if(/^\d+$/.test(dd)&&+dd<1000&&/^Số nào|^Dãy/.test(t))return R('',so(+dd,lop));const L=(g.match(/\d+/g)||[]).map(Number).filter(v=>v<=1000&&v>=0);if(L.length&&L.length<=8){const n=Math.max(...L);if(n>=(lop>1?10:0)&&n<1000)return new RegExp(`(?<!\\d)${n}(?!\\d)`).test(t)||/gồm \d+ (trăm|chục)|\d+ chục|\d+ trăm/i.test(t)?R(so(n,lop)):R('',so(n,lop))}if((m=/(?:Đọc số|Số) (\d+)/.exec(t))&&+m[1]<1000)return R(so(+m[1],lop))}
  if((m=/^\d+(?:[,;] \d+){2,5}$/.exec(chu(x.dap||''))))return R('',dsSo(m[0].split(/[,;] /).map(Number),lop));
  if(/dài khoảng|nặng khoảng|chứa khoảng|cao khoảng|đơn vị (đo )?thích hợp/.test(t)){const i=bieuTuong(t.replace(/^.*thích hợp: /,'').replace(/^(Cái|Chiếc|Một) /,''))||vat(t.toLowerCase(),'');return R(i?W(64,64,'',ic(i,2,2,60),110):'')}
  return R('',theoDap());
}
const the=L=>W(L.length*46+4,58,'Các thẻ số '+L.join(', '),L.map((n,k)=>`<rect x="${4+k*46}" y="4" width="38" height="50" rx="6" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>`+T(23+k*46,37,n,22,DAM)).join(''));
const mat=(n,x,y)=>`<rect x="${x}" y="${y}" width="38" height="38" rx="7" fill="#fff" stroke="#444" stroke-width="1.6"/>`+({1:[[2,2]],2:[[1,1],[3,3]],3:[[1,1],[2,2],[3,3]],4:[[1,1],[1,3],[3,1],[3,3]],5:[[1,1],[1,3],[2,2],[3,1],[3,3]],6:[[1,1],[1,2],[1,3],[3,1],[3,2],[3,3]]})[n].map(([i,j])=>`<circle cx="${x+i*9.5}" cy="${y+j*9.5}" r="3.6" fill="${n===1?'#c2382b':'#222'}"/>`).join('');
const trenBan=(a,b)=>W(180,132,'Một vật ở trên bàn, một vật ở dưới gầm bàn',`<path d="M12 48H168V58H12ZM24 58H34V126H24ZM146 58H156V126H146Z" fill="#b8793f"/><path d="M4 127H176" stroke="currentColor" stroke-width="1.5"/>`+ic(a,70,8,40)+ic(b,70,86,40),240);
const DM=W(330,60,'1 đề-xi-mét bằng 10 xăng-ti-mét',Array.from({length:10},(_,k)=>`<rect x="${5+k*32}" y="26" width="32" height="20" fill="var(--accent)" fill-opacity="${k%2?.2:.45}" stroke="currentColor"/>`+T(21+k*32,41,'1 cm',11)).join('')+T(165,17,'1 dm = 10 cm',14,DAM));
const nhieuPhep=L=>{let y=2,s='',w=0;for(const [,a,op,b,c] of L){const n=op==='+'?+a+ +b:+a;s+=T(4,y+20,`${a} ${op} ${b}`,16,DAM+' '+TRAI);for(let k=0;k<n;k++){const x=62+hangX(k);s+=op==='+'?ic(k<a?'bi':'bido',x,y,26):ic('bi',x,y,26,k>=c?.35:0)+(k>=c?gach(x,y,26):'')}s+=T(62+hangX(9)+44,y+20,'= '+c,16,DAM);w=62+hangX(9)+66;y+=34}return W(w,y,'Hình cho từng phép tính',s)};
/* hai bước: a, thêm hoặc bớt b, rồi thêm hoặc bớt c */
function baBuoc(a,p,b,q,c,s1,s2,i='bi'){const d=(n,them,gachBot)=>{let s='';for(let k=0;k<n;k++){const x=hangX(k),y=Math.floor(k/10)*32;s+=[x,y,k>=n-gachBot?'g':k>=n-them?'t':''].join(',')+' '}return s.trim().split(' ').filter(Boolean).map(v=>v.split(','))};
  let y=2,s='';const ve=(L,t)=>{s+=T(4,y+20,t,15,DAM+' '+TRAI);let h=0;for(const [x,z,k] of L){const X=96+ +x,Y=y+ +z;s+=ic(k==='t'&&i==='bi'?'bido':i,X,Y,28,k==='g'?.35:0)+(k==='g'?gach(X,Y,28):'');h=Math.max(h,+z)}y+=h+40};
  ve(p==='+'?d(s1,b,0):d(a,0,b),`${a} ${p} ${b} = ${s1}`);ve(q==='+'?d(s2,c,0):d(s1,0,c),`${s1} ${q} ${c} = ${s2}`);return W(96+hangX(9)+34,y,'Tính lần lượt hai bước',s,470)}
return{vatChu,thuoc,thang,themBot,ke,bi,hinh,vat,mat,baBuoc,khung,nhom,bot,day,hang,doi,bac,que,khoi,so,dsSo,thanh,gop,o,tuan,ngay,cot7,gio,gapKhuc,tien,can,tui,nguoi,cao,bang100,the,deu,queHinh,diem,dayVat,cotKhoi,mau2,chuT,trenBan,bieuTuong,nho,ic,W,T,bi,DM,phep,chu,H,xucXac:()=>W(6*44,46,'Sáu mặt xúc xắc',[1,2,3,4,5,6].map((n,k)=>mat(n,3+k*44,3)).join(''))};
};
if(typeof module!=='undefined')module.exports=taoBE;
