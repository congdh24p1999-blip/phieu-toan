/* Hàm vẽ thêm cho trang học Toán lớp 3 – 5 (lý thuyết, ví dụ mẫu); hình cơ bản lấy của hinh-th.js. Hình không cần tệp nào khác: chỉ dùng biến màu của trang. */
const H=require('./hinh-th.js'),{bao,T,bang}=H;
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
module.exports={...H,vach,bang:R=>`<div class="giua">${bang(R)}</div>`,xep,chu,hang,xich,may,lamTron,soSo,lop3,ve,thuocGoc,eke,doan,nhietKe,can,binh,tien,lich,thuocMm,duong,xucXac,xu,hopBi,nhanPS,khaiTrien,buoc,the,ch,trai,d,mui,o};
