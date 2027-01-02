/* Toán tiền lớp 1: hàm vẽ dùng chung cho trò chơi (cau.js) và phiếu in (phieu.js). Mọi hình là chuỗi SVG, biểu tượng gọi bằng <use href="#b5-…">. */
const f=v=>+(+v).toFixed(1);
/* tên gọi để đọc: t = tên kèm loại từ, nhom = nhóm đồ vật (cho bài phân loại) */
const VAT={
  tao:['quả táo','qua'],cam:['quả cam','qua'],chuoi:['quả chuối','qua'],dautay:['quả dâu tây','qua'],nho:['chùm nho','qua'],dua:['quả dứa','qua'],le:['quả lê','qua'],dao:['quả đào','qua'],xoai:['quả xoài','qua'],duahau:['miếng dưa hấu','qua'],
  carot:['củ cà rốt','rau'],cachua:['quả cà chua','rau'],catim:['quả cà tím','rau'],ngo:['bắp ngô','rau'],bingo:['quả bí ngô','rau'],
  ga:['con gà','vatnuoi'],gacon:['con gà con','vatnuoi'],vit:['con vịt','vatnuoi'],meo:['con mèo','vatnuoi'],cho:['con chó','vatnuoi'],tho:['con thỏ','vatnuoi'],lon:['con lợn','vatnuoi'],bo:['con bò','vatnuoi'],ngua:['con ngựa','vatnuoi'],de:['con dê','vatnuoi'],cuu:['con cừu','vatnuoi'],trau:['con trâu','vatnuoi'],
  voi:['con voi','rung'],khi:['con khỉ','rung'],gau:['con gấu','rung'],gautruc:['con gấu trúc','rung'],ho:['con hổ','rung'],sutu:['con sư tử','rung'],cao:['con cáo','rung'],huou:['con hươu cao cổ','rung'],soc:['con sóc','rung'],nhim:['con nhím','rung'],
  ca:['con cá','nuoc'],tom:['con tôm','nuoc'],cuabien:['con cua','nuoc'],bachtuoc:['con bạch tuộc','nuoc'],caheo:['con cá heo','nuoc'],rua:['con rùa','nuoc'],ech:['con ếch','nuoc'],canhcut:['con chim cánh cụt','nuoc'],
  buom:['con bướm','con'],ong:['con ong','con'],kien:['con kiến','con'],bocanh:['con bọ rùa','con'],oc:['con ốc sên','con'],chim:['con chim','con'],chuot:['con chuột','con'],
  xe:['ô tô','xe'],xebuyt:['xe buýt','xe'],xedap:['xe đạp','xe'],xemay:['xe máy','xe'],xecuuhoa:['xe cứu hoả','xe'],xecuuthuong:['xe cứu thương','xe'],xecanhsat:['xe cảnh sát','xe'],dautau:['tàu hoả','xe'],maybay:['máy bay','xe'],tructhang:['máy bay trực thăng','xe'],thuyen:['chiếc thuyền','xe'],tenlua:['tên lửa','xe'],
  ao:['cái áo','mac'],quan:['cái quần','mac'],vay:['cái váy','mac'],mu:['cái mũ','mac'],tat:['đôi tất','mac'],giaytt:['chiếc giày','mac'],gangtay:['chiếc găng tay','mac'],
  butchi:['cái bút chì','hoc'],butmau:['cái bút sáp','hoc'],sach:['quyển sách','hoc'],vo:['quyển vở','hoc'],cap:['cái cặp','hoc'],thuoc:['cái thước','hoc'],
  bat:['cái bát','an'],thia:['cái thìa','an'],coc:['cái cốc','an'],noi:['cái nồi','an'],am:['cái ấm','an'],
  hoa:['bông hoa','cay'],tulip:['bông hoa tuy líp','cay'],huongduong:['bông hoa hướng dương','cay'],cay:['cái cây','cay'],nam_:['cây nấm','cay'],la:['chiếc lá','cay'],laphong:['chiếc lá đỏ','cay'],
  bong:['quả bóng','choi'],bongbay:['quả bóng bay','choi'],gaubong:['con gấu bông','choi'],dieu:['cái diều','choi'],trong:['cái trống','choi'],bongro:['quả bóng rổ','choi'],
  sao:['ngôi sao','troi'],keo:['cái kẹo','banh'],banh:['cái bánh quy','banh'],kem:['cây kem','banh'],banhkem:['cái bánh kem','banh'],trung:['quả trứng','banh'],
  bi:['viên bi xanh','choi'],bido:['viên bi đỏ','choi'],bivang:['viên bi vàng','choi'],tim:['viên bi tím','choi'],bixanhla:['viên bi xanh lá','choi'],
  chiakhoa:['chìa khoá','nha'],okhoa:['ổ khoá','nha'],o:['cái ô','nha'],mua:['trời mưa','nha'],banchai:['bàn chải','nha'],xuong:['khúc xương','nha'],qua:['hộp quà','choi'],xo:['cái xô','nha'],ghe:['cái ghế','nha'],giuong:['cái giường','nha'],nha:['ngôi nhà','nha'],xucxac:['con xúc xắc','choi'],gach:['viên gạch','nha'],dongho:['đồng hồ','nha'],keocat:['cái kéo','hoc'],giay:['cuộn giấy','nha'],lonnuoc:['lon nước','an'],hopsua:['hộp sữa','an'],hop:['cái hộp','nha'],nam:['bạn trai','nguoi'],nu:['bạn gái','nguoi'],
};
const NHOM={qua:'quả',rau:'rau củ',vatnuoi:'con vật',rung:'con vật',nuoc:'con vật',con:'con vật',xe:'phương tiện đi lại',mac:'đồ để mặc',hoc:'đồ dùng học tập',an:'đồ dùng trong bếp'};
const ten=k=>VAT[k][0];
/* vật đếm được, dễ nhận, dùng trong đề đếm */
const DEM=['tao','cam','chuoi','dautay','carot','ga','vit','meo','cho','tho','lon','gau','voi','ca','buom','ong','xe','maybay','bongbay','hoa','sao','keo','banh','cuabien','rua','ech','chim','nam_','kem','gacon'];

/* ---- hộp vẽ ---- */
const svg=(w,h,s,ten='',o='')=>`<svg viewBox="0 0 ${f(w)} ${f(h)}" ${ten?`role="img" aria-label="${ten}"`:'aria-hidden="true"'} ${o}>${s}</svg>`;
const ic=(k,x,y,s=32,o='')=>`<use href="#b5-${k}" x="${f(x)}" y="${f(y)}" width="${f(s)}" height="${f(s)}"${o}/>`;
/* vật chạm vào để đếm: data-c là chỗ hiện số đếm */
const vat=(k,x,y,s=32)=>`<g class="vat" data-c="${f(x+s/2)} ${f(y+s/2)}">${ic(k,x,y,s)}</g>`;
const chu=(x,y,s,c=18,o='')=>`<text x="${f(x)}" y="${f(y)}" text-anchor="middle" font-size="${c}" ${o}>${s}</text>`;
const cot=n=>n<=3?n:n===4?2:n<=6?3:n<=8?4:5;
/* n vật xếp gọn trong khung w × h, căn giữa; trả về nội dung (chưa bọc svg) */
function xep(k,n,w,h,o={}){
  const c=o.cot||cot(n),r=Math.ceil(n/c),z=Math.min(w/c,h/r,o.max||1e9),s=z*.9,x0=(w-c*z)/2+(o.x||0),y0=(h-r*z)/2+(o.y||0);let t='';
  for(let i=0;i<n;i++)t+=(o.tinh?ic:vat)(Array.isArray(k)?k[i]:k,x0+(i%c)*z+z*.05,y0+Math.floor(i/c)*z+z*.05,s);return t;
}
const nhom=(k,n,w=300,h=120,o={})=>svg(w,h,xep(k,n,w,h,o),`${n} ${Array.isArray(k)?'hình':ten(k)}`);
/* chữ số: vẽ bằng nét nên trò tô và phiếu tô dùng chung một mẫu. Khung 100 × 140, mỗi nét là một đường. Thứ tự nét theo cách viết ở lớp 1 (Kết nối tri thức) */
const NET={
  0:['M50 10C22 10 14 42 14 70C14 98 22 130 50 130C78 130 86 98 86 70C86 42 78 10 50 10'],
  1:['M28 44L58 12','M58 12L58 130'],
  2:['M18 42C18 20 34 10 50 10C70 10 82 24 82 42C82 72 42 94 16 130','M16 130L86 130'],
  3:['M20 30C26 16 36 10 50 10C68 10 80 22 80 38C80 56 66 66 46 66','M46 66C70 66 86 78 86 98C86 118 70 130 50 130C34 130 22 122 16 108'],
  4:['M60 10L14 92','M14 92L90 92','M66 52L66 130'],
  5:['M28 12L24 62','M24 62C34 54 44 52 52 52C72 52 86 68 86 90C86 114 70 130 48 130C32 130 20 122 14 108','M28 12L82 12'],
  6:['M72 16C42 12 14 48 14 90C14 114 30 130 50 130C70 130 86 114 86 92C86 72 70 58 50 58C32 58 18 70 14 88'],
  7:['M16 12L84 12','M84 12C66 48 50 88 40 130'],
  8:['M76 32C72 18 62 10 50 10C34 10 22 20 22 36C22 66 82 64 82 98C82 118 68 130 50 130C32 130 18 118 18 98C18 64 80 64 76 32'],
  9:['M84 46C84 26 68 10 50 10C30 10 16 26 16 46C16 66 30 80 50 80C68 80 84 66 84 46','M84 46C86 92 76 130 48 130C34 130 24 124 18 112'],
};
/* lấy điểm trên một nét (chỉ có M, L, C viết hoa), cách đều chừng d */
function diem(net,d=6){
  const P=[];let p=null;const day=q=>{const l=P[P.length-1];if(!l||Math.hypot(l[0]-q[0],l[1]-q[1])>=d)P.push(q)};
  for(const [,k,s] of net.matchAll(/([MLC])([^MLC]*)/g)){const v=s.trim().split(/[\s,]+/).map(Number);
    if(k==='M'){p=v;day(p)}else if(k==='L'){for(let i=1;i<=60;i++)day([p[0]+(v[0]-p[0])*i/60,p[1]+(v[1]-p[1])*i/60]);p=v}
    else for(let j=0;j<v.length;j+=6){const [a,b,c,e,g,h]=v.slice(j,j+6),p0=p;for(let i=1;i<=100;i++){const t=i/100,u=1-t;day([u*u*u*p0[0]+3*u*u*t*a+3*u*t*t*c+t*t*t*g,u*u*u*p0[1]+3*u*u*t*b+3*u*t*t*e+t*t*t*h])}p=[g,h]}}
  P[P.length-1]=p;return P;
}
/* các chữ số của một số kèm độ lệch ngang: 10 gồm 1 và 0 */
const cacSo=n=>String(n).split('').map((c,i)=>[c,i*92]);
const rongSo=n=>String(n).length*92+8;
/* chữ số đậm; màu, bề dày tuỳ chỗ dùng */
const so=(n,x,y,h,o={})=>{const z=h/140;return`<g transform="translate(${f(x)} ${f(y)}) scale(${+z.toFixed(3)})" fill="none" stroke="${o.mau||'currentColor'}" stroke-width="${o.day||17}" stroke-linecap="round" stroke-linejoin="round"${o.net?` stroke-dasharray="${o.net}"`:''}>${cacSo(n).map(([c,d])=>NET[c].map(p=>`<path d="${p}"${d?` transform="translate(${d} 0)"`:''}/>`).join('')).join('')}</g>`};
/* mẫu có chấm đầu nét, số thứ tự nét và mũi tên */
function soMau(n,x,y,h,o={}){
  const z=h/140;let s='',stt=0;
  for(const [c,dx] of cacSo(n))for(const p of NET[c]){const L=diem(p,3),a=L[0],k=Math.min(L.length-1,9),b=L[k],g=Math.atan2(b[1]-L[k-3][1],b[0]-L[k-3][0])*180/Math.PI;stt++;
    const cung=stt>1&&NET[c].indexOf(p)>0&&Math.hypot(...a.map((v,i)=>v-diem(NET[c][NET[c].indexOf(p)-1],3).at(-1)[i]))<3;
    s+=`<g transform="translate(${dx} 0)"><path d="${p}" stroke="${o.mui||'#c2382b'}" stroke-width="1.8" stroke-dasharray="5 5" fill="none"/><path d="M-5 -5L5 0L-5 5Z" fill="${o.mui||'#c2382b'}" transform="translate(${f(b[0])} ${f(b[1])}) rotate(${Math.round(g)})"/>${cung?'':`<circle cx="${a[0]}" cy="${a[1]}" r="7.5" fill="${o.mui||'#c2382b'}"/><text x="${a[0]}" y="${a[1]+4}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${stt}</text>`}</g>`}
  return so(n,x,y,h,{mau:o.nen||'#f3d9a8',day:22})+`<g transform="translate(${f(x)} ${f(y)}) scale(${+z.toFixed(3)})">${s}</g>`;
}
/* ---- hình và khối ---- */
const MAUH={do:'#e5533d',vang:'#f4bd3a',xanh:'#4a9be0',la:'#55b06a',tim:'#9a72c9',cam:'#f08a3c'};
const dam='stroke="#00000030" stroke-width="2" stroke-linejoin="round"';
/* hình phẳng trong ô z × z tại (x, y); xoay tính bằng độ */
function hinh(k,x,y,z,mau='#4a9be0',xoay=0,vien=dam){
  const m=z/2,c=`fill="${mau}" ${vien}`,t={tron:`<circle cx="0" cy="0" r="${f(m*.92)}" ${c}/>`,vuong:`<rect x="${f(-m*.84)}" y="${f(-m*.84)}" width="${f(m*1.68)}" height="${f(m*1.68)}" ${c}/>`,chunhat:`<rect x="${f(-m*.96)}" y="${f(-m*.54)}" width="${f(m*1.92)}" height="${f(m*1.08)}" ${c}/>`,tamgiac:`<path d="M0 ${f(-m*.9)}L${f(m*.96)} ${f(m*.78)}H${f(-m*.96)}Z" ${c}/>`}[k];
  return`<g transform="translate(${f(x+m)} ${f(y+m)})${xoay?` rotate(${xoay})`:''}">${t}</g>`;
}
const TENH={tron:'hình tròn',vuong:'hình vuông',tamgiac:'hình tam giác',chunhat:'hình chữ nhật'};
const TENK={cau:'khối cầu',vuong:'khối vuông',chunhat:'khối chữ nhật',tru:'khối trụ'};
const KHOI={cau:'khoicau',vuong:'lapphuong',chunhat:'hopchunhat',tru:'khoitru'};
/* đồ vật có dạng hình phẳng: vẽ riêng cho rõ, khung 100 × 100 */
const DOVAT={
  dongho:['đồng hồ','tron','<circle cx="50" cy="50" r="44" fill="#fff" stroke="#3c86bd" stroke-width="7"/><path d="M50 50V24M50 50L68 58" stroke="#333" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#333"/><path d="M50 12v6M50 82v6M12 50h6M82 50h6" stroke="#333" stroke-width="3"/>'],
  dia:['cái đĩa','tron','<circle cx="50" cy="50" r="46" fill="#e8eef4" stroke="#9fb3c6" stroke-width="3"/><circle cx="50" cy="50" r="30" fill="#fff" stroke="#c6d3df" stroke-width="2"/>'],
  banhxe:['bánh xe','tron','<circle cx="50" cy="50" r="42" fill="#e6e6ea" stroke="#3a3a44" stroke-width="10"/><path d="M50 12V88M12 50H88M23 23L77 77M77 23L23 77" stroke="#8a8a96" stroke-width="3"/><circle cx="50" cy="50" r="8" fill="#3a3a44"/>'],
  cuaso:['ô cửa sổ','vuong','<rect x="8" y="8" width="84" height="84" fill="#a9dcf7" stroke="#8a5a2b" stroke-width="8"/><path d="M50 8V92M8 50H92" stroke="#8a5a2b" stroke-width="6"/>'],
  khan:['khăn tay','vuong','<rect x="8" y="8" width="84" height="84" fill="#f9c6d3" stroke="#d0708a" stroke-width="3"/><rect x="18" y="18" width="64" height="64" fill="none" stroke="#d0708a" stroke-width="2" stroke-dasharray="5 4"/><circle cx="50" cy="50" r="9" fill="#fff"/>'],
  nha_gach:['viên gạch lát nền','vuong','<rect x="8" y="8" width="84" height="84" fill="#f1dfb8" stroke="#b28b4c" stroke-width="4"/><path d="M50 20L80 50L50 80L20 50Z" fill="#d79c5b"/>'],
  bien:['biển báo','tamgiac','<path d="M50 10L94 86H6Z" fill="#ffd93b" stroke="#d1362b" stroke-width="8" stroke-linejoin="round"/><path d="M50 36V60" stroke="#222" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="73" r="4.500" fill="#222"/>'],
  coduoi:['lá cờ đuôi nheo','tamgiac','<path d="M10 18H90L50 90Z" fill="#e5533d" stroke="#a5301f" stroke-width="3" stroke-linejoin="round"/>'],
  banhmi:['miếng bánh','tamgiac','<path d="M50 90L10 20Q50 4 90 20Z" fill="#f7cf6b" stroke="#c4822e" stroke-width="4" stroke-linejoin="round"/><circle cx="40" cy="34" r="6" fill="#d9442f"/><circle cx="61" cy="38" r="6" fill="#d9442f"/><circle cx="49" cy="60" r="6" fill="#d9442f"/>'],
  cuaravao:['cánh cửa','chunhat','<rect x="26" y="4" width="48" height="92" fill="#b9783f" stroke="#6f4220" stroke-width="4"/><rect x="34" y="14" width="32" height="30" fill="#d39a61"/><rect x="34" y="54" width="32" height="32" fill="#d39a61"/><circle cx="66" cy="50" r="3.500" fill="#ffd93b"/>'],
  tivi:['màn hình ti vi','chunhat','<rect x="3" y="20" width="94" height="56" fill="#26303b"/><rect x="9" y="26" width="82" height="44" fill="#77c3ef"/><path d="M34 84H66M50 76V84" stroke="#26303b" stroke-width="6" stroke-linecap="round"/>'],
  sach:['quyển sách','chunhat','<rect x="20" y="5" width="60" height="90" fill="#3c86bd" stroke="#245a84" stroke-width="3"/><path d="M30 5V95" stroke="#245a84" stroke-width="3"/><rect x="40" y="20" width="30" height="16" fill="#fff"/>'],
};
const doVat=(k,x,y,z)=>`<g transform="translate(${f(x)} ${f(y)}) scale(${+(z/100).toFixed(3)})">${DOVAT[k][2]}</g>`;
/* đồ vật có dạng khối: [tên, khối, biểu tượng] */
const DOKHOI=[['quả bóng','cau','bong'],['quả cam','cau','cam'],['viên bi','cau','bi'],['con xúc xắc','vuong','xucxac'],['hộp quà','vuong','qua'],['lon nước','tru','lonnuoc'],['cuộn giấy','tru','giay'],['khúc gỗ','tru','go'],['cái hộp dài','chunhat','hopchunhat']];
/* hình ghép: mỗi mảnh [hình, x, y, z, màu, xoay, tỉ lệ dọc]; khung 200 × 200 */
const GHEP={
  nha:['ngôi nhà',[['vuong',50,88,110,'vang'],['tamgiac',34,8,132,'do',0,.72],['chunhat',82,122,52,'tim',90]]],
  tau:['con thuyền',[['chunhat',20,86,160,'xanh'],['tamgiac',48,14,104,'do']]],
  kem:['cây kem',[['tamgiac',52,88,100,'cam',180],['tron',50,12,100,'vang']]],
  xetai:['xe tải',[['chunhat',10,52,120,'la'],['vuong',124,80,62,'do'],['tron',26,128,46,'tim'],['tron',132,128,46,'tim']]],
  canhoa:['con cá',[['tron',22,46,110,'cam'],['tamgiac',114,62,78,'do',-90]]],
  cay:['cây thông',[['tamgiac',50,4,100,'la'],['tamgiac',36,58,128,'la'],['vuong',80,160,40,'cam']]],
  robot:['người máy',[['vuong',66,4,68,'xanh'],['vuong',48,66,104,'vang'],['chunhat',48,164,44,'tim',90],['chunhat',108,164,44,'tim',90]]],
};
const manh=(g,o={})=>GHEP[g][1].map(([k,x,y,z,m,r,d],i)=>{const an=o.an===i,s=hinh(k,x,y,z,an?'#fff':o.trang?'#fff':MAUH[m],r||0,an?'stroke="#c2382b" stroke-width="3" stroke-dasharray="7 6"':o.trang?'stroke="#333" stroke-width="2.200" stroke-linejoin="round"':dam);return d?`<g transform="translate(0 ${f(y*(1-d))}) scale(1 ${d})">${s}</g>`:s}).join('');
/* ---- cảnh vật ---- */
/* bạn nhỏ đứng quay lưng lại: tay phải của bạn cùng phía tay phải của bé. Gốc toạ độ ở giữa hai chân */
const luung=(x,y,z=1)=>`<g transform="translate(${f(x)} ${f(y)}) scale(${z})"><path d="M-13 0V-34H13V0H4V-22H-4V0Z" fill="#3c5a8c"/><path d="M-22 -72L-36 -48L-29 -44L-16 -60ZM22 -72L36 -48L29 -44L16 -60Z" fill="#f6c89a"/><path d="M-20 -76Q0 -86 20 -76L17 -32H-17Z" fill="#f4bd3a"/><rect x="-14" y="-72" width="28" height="32" rx="7" fill="#e5533d"/><path d="M-9 -54H9" stroke="#a5301f" stroke-width="2.500"/><rect x="-5" y="-88" width="10" height="12" fill="#f6c89a"/><circle cx="0" cy="-102" r="19" fill="#3a2a20"/><circle cx="-19" cy="-100" r="5" fill="#f6c89a"/><circle cx="19" cy="-100" r="5" fill="#f6c89a"/></g>`;
const ban_=(x,y,w=120)=>`<rect x="${x}" y="${y}" width="${w}" height="11" rx="4" fill="#b9783f"/><path d="M${x+14} ${y+11}V${y+74}M${x+w-14} ${y+11}V${y+74}" stroke="#8a5529" stroke-width="9" stroke-linecap="round"/>`;
const cayTo=(x,y,z=1)=>`<g transform="translate(${x} ${y}) scale(${z})"><path d="M-12 0L-8 -70H8L12 0Z" fill="#8a5529"/><ellipse cx="0" cy="-104" rx="56" ry="48" fill="#4fa463"/><ellipse cx="-26" cy="-88" rx="30" ry="26" fill="#5cb571"/></g>`;
/* chai đựng nước mức 0…1 */
const chai=(x,y,w,h,muc,m='#4a9be0')=>{const t=y+h*.06+(h*.88)*(1-muc);return`<path d="M${f(x)} ${f(y)}V${f(y+h-8)}Q${f(x)} ${f(y+h)} ${f(x+8)} ${f(y+h)}H${f(x+w-8)}Q${f(x+w)} ${f(y+h)} ${f(x+w)} ${f(y+h-8)}V${f(y)}" fill="#eef7fc"/><path d="M${f(x+2)} ${f(t)}H${f(x+w-2)}V${f(y+h-9)}Q${f(x+w-2)} ${f(y+h-2)} ${f(x+w-9)} ${f(y+h-2)}H${f(x+9)}Q${f(x+2)} ${f(y+h-2)} ${f(x+2)} ${f(y+h-9)}Z" fill="${m}"/><path d="M${f(x)} ${f(y)}V${f(y+h-8)}Q${f(x)} ${f(y+h)} ${f(x+8)} ${f(y+h)}H${f(x+w-8)}Q${f(x+w)} ${f(y+h)} ${f(x+w)} ${f(y+h-8)}V${f(y)}" fill="none" stroke="#5b7f99" stroke-width="3.500" stroke-linecap="round"/>`};
const coc=(x,y,z=30)=>`<g class="vat" data-c="${f(x+z/2)} ${f(y+z*.6)}"><path d="M${f(x+z*.12)} ${f(y)}L${f(x+z*.22)} ${f(y+z*1.1)}H${f(x+z*.78)}L${f(x+z*.88)} ${f(y)}Z" fill="#8fd0f5" stroke="#5b7f99" stroke-width="2.200" stroke-linejoin="round"/></g>`;
/* bút chì dài w, dùng cho bài dài – ngắn, đo độ dài */
const but=(x,y,w,m='#f4bd3a',h=24)=>`<path d="M${f(x)} ${f(y)}H${f(x+w-22)}L${f(x+w)} ${f(y+h/2)}L${f(x+w-22)} ${f(y+h)}H${f(x)}Z" fill="#f6d9ae" stroke="#00000030"/><path d="M${f(x+9)} ${f(y)}H${f(x+w-22)}V${f(y+h)}H${f(x+9)}Z" fill="${m}"/><path d="M${f(x+9)} ${f(y+h*.36)}H${f(x+w-22)}" stroke="#ffffff70" stroke-width="3"/><rect x="${f(x)}" y="${f(y)}" width="10" height="${h}" rx="3" fill="#e88a9c"/><path d="M${f(x+w-8)} ${f(y+h/2-4.3)}L${f(x+w)} ${f(y+h/2)}L${f(x+w-8)} ${f(y+h/2+4.3)}Z" fill="#333"/>`;
/* toà tháp khối, cao n tầng */
const thap=(x,y,n,z=24,m=['#e5533d','#f4bd3a','#4a9be0','#55b06a','#9a72c9'])=>Array.from({length:n},(_,i)=>`<rect x="${f(x)}" y="${f(y-(i+1)*z)}" width="${z}" height="${z}" rx="3" fill="${m[i%5]}" stroke="#00000030"/>`).join('');
const nut=(x,y,z,n,o={})=>`<rect x="${f(x)}" y="${f(y)}" width="${z}" height="${z}" rx="${f(z*.2)}" fill="${o.nen||'#fff'}" stroke="${o.vien||'#d9cdb8'}" stroke-width="2"/>${n===''?'':so(n,x+(z-rongSo(n)*z*.62/140)/2,y+z*.19,z*.62,{mau:o.mau||'#18161c',day:o.day||16})}`;
module.exports={f,VAT,NHOM,ten,DEM,svg,ic,vat,chu,cot,xep,nhom,NET,diem,cacSo,rongSo,so,soMau,MAUH,hinh,TENH,TENK,KHOI,DOVAT,doVat,DOKHOI,GHEP,manh,luung,ban_,cayTo,chai,coc,but,thap,nut};
