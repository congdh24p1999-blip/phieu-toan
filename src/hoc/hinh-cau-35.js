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
if(typeof module!=='undefined')module.exports=taoV35;
