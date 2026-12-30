/* Dạng câu và lời giải từng bước chỉ dùng cho trang bài học Toán 6 (không vào ngân hàng đề) */
{
const themGiai=(kind,id,f)=>{const t=T[kind][id],g=t.gen;t.themGiai=true;t.gen=r=>{const q=g(r);q.giai=f(q);return q}};
const tron=s=>s.replace(/<[^>]+>/g,'').replace(/[.\s]+$/,'').trim(),so=s=>+s.replace(/[()]/g,'').replace('−','-').replace(',','.'),viet=v=>String(v).replace('-','−').replace('.',',');
/* câu hỏi đặc điểm của hình, khái niệm: nói rõ từng phương án đúng hay sai và vì sao. Khoá: đầu câu | phương án; dấu − ở đầu lí do: phương án sai */
const LI={
  'Hình vuông có|bốn cạnh bằng nhau và hai đường chéo không bằng nhau':'−hai đường chéo của hình vuông bằng nhau.',
  'Hình vuông có|bốn góc bằng nhau và các cạnh không bằng nhau':'−bốn cạnh của hình vuông bằng nhau.',
  'Hình vuông có|bốn cạnh bằng nhau và bốn góc vuông':'đặc điểm của hình vuông.',
  'Hình vuông có|hai cạnh đối không song song':'−hai cạnh đối của hình vuông song song.',
  'Hình lục giác đều có|sáu cạnh bằng nhau và sáu góc bằng nhau':'đặc điểm của lục giác đều.',
  'Hình lục giác đều có|sáu cạnh bằng nhau và các góc bằng 90°':'−mỗi góc bằng 120°.',
  'Hình lục giác đều có|sáu góc bằng nhau, các cạnh không bằng nhau':'−sáu cạnh cũng bằng nhau.',
  'Hình lục giác đều có|ba đường chéo chính không cắt nhau':'−ba đường chéo chính cùng đi qua một điểm.',
  'Trong tam giác đều, mỗi góc bằng|60°':'ba góc của tam giác đều bằng nhau và bằng 60°.',
  'Trong tam giác đều, mỗi góc bằng|45°':'−góc của tam giác đều không phải 45°.',
  'Trong tam giác đều, mỗi góc bằng|90°':'−đó là góc của hình vuông.',
  'Trong tam giác đều, mỗi góc bằng|120°':'−đó là góc của lục giác đều.',
  'Hình bình hành có|bốn góc vuông':'−chỉ đúng khi nó là hình chữ nhật.',
  'Hình bình hành có|bốn cạnh bằng nhau':'−chỉ đúng khi nó là hình thoi.',
  'Hình bình hành có|các cạnh đối song song và bằng nhau':'đặc điểm của hình bình hành.',
  'Hình bình hành có|hai đường chéo bằng nhau':'−chỉ đúng khi nó là hình chữ nhật.',
  'Hình thang cân có|hai đáy bằng nhau':'−hai đáy dài ngắn khác nhau.',
  'Hình thang cân có|hai cạnh bên bằng nhau và hai đường chéo bằng nhau':'đặc điểm của hình thang cân.',
  'Hình thang cân có|hai đường chéo vuông góc':'−hai đường chéo bằng nhau, không nhất thiết vuông góc.',
  'Hình thang cân có|bốn góc vuông':'−chỉ có hai góc kề một đáy bằng nhau.',
  'Hình thang cân có|bốn cạnh bằng nhau':'−chỉ có hai cạnh bên bằng nhau.',
  'Hình thoi có|bốn góc vuông':'−chỉ đúng khi nó là hình vuông.',
  'Hình thoi có|hai cạnh kề không bằng nhau':'−bốn cạnh của hình thoi bằng nhau.',
  'Hình thoi có|hai đường chéo vuông góc với nhau':'đặc điểm của hình thoi.',
  'Hình thoi có|hai đường chéo bằng nhau':'−chỉ đúng khi nó là hình vuông.',
  'Hình chữ nhật có|hai cạnh đối không bằng nhau':'−hai cạnh đối của hình chữ nhật bằng nhau.',
  'Hình chữ nhật có|hai đường chéo vuông góc với nhau':'−chỉ đúng khi nó là hình vuông.',
  'Hình chữ nhật có|hai đường chéo bằng nhau':'đặc điểm của hình chữ nhật.',
  'Hình chữ nhật có|bốn cạnh bằng nhau':'−chỉ đúng khi nó là hình vuông.',
  'Hai đường thẳng phân biệt có một điểm chung được gọi là hai đường thẳng|song song':'−hai đường thẳng song song không có điểm chung.',
  'Hai đường thẳng phân biệt có một điểm chung được gọi là hai đường thẳng|thẳng hàng':'−từ “thẳng hàng” dùng cho các điểm.',
  'Hai đường thẳng phân biệt có một điểm chung được gọi là hai đường thẳng|cắt nhau':'điểm chung đó là giao điểm.',
  'Hai đường thẳng phân biệt có một điểm chung được gọi là hai đường thẳng|trùng nhau':'−hai đường thẳng trùng nhau có vô số điểm chung.',
  'Ba điểm thẳng hàng là ba điểm|cùng thuộc một đường thẳng':'theo định nghĩa.',
  'Ba điểm thẳng hàng là ba điểm|tạo thành một tam giác':'−ba điểm tạo thành tam giác thì không thẳng hàng.',
  'Ba điểm thẳng hàng là ba điểm|không cùng thuộc một đường thẳng nào':'−đó là ba điểm không thẳng hàng.',
  'Ba điểm thẳng hàng là ba điểm|cách đều nhau':'−khoảng cách giữa các điểm không quan trọng.',
  'Qua hai điểm phân biệt có|hai đường thẳng':'−chỉ có một.',
  'Qua hai điểm phân biệt có|không có đường thẳng nào':'−luôn vẽ được một đường thẳng.',
  'Qua hai điểm phân biệt có|vô số đường thẳng':'−vô số là khi chỉ cho một điểm.',
  'Qua hai điểm phân biệt có|một và chỉ một đường thẳng':'tính chất của đường thẳng.'};
const xet=q=>{const d=tron(q.stem);return q.opts.map((o,i)=>{const l=LI[d+'|'+tron(o)];if(!l)throw Error('cau-toan-6: chưa có lí do cho “'+d+'|'+tron(o)+'”');
  const sai=l[0]==='−';if((i===q.ans)===sai)throw Error('cau-toan-6: lí do ngược với đáp án: '+o);return`${'ABCD'[i]} ${sai?'sai: '+l.slice(1):'đúng: '+l}`}).concat(`Vậy chọn ${'ABCD'[q.ans]}: ${q.opts[q.ans]}`)};
for(const id of ['k6-18-prop','k6-19-prop','k6-32-belong'])themGiai('nlc',id,xet);
/* so sánh bốn phân số: quy đồng về mẫu chung nhỏ nhất */
themGiai('nlc','k6-24-cmp',q=>{
  const u=(a,b)=>b?u(b,a%b):a,P=q.opts.map(o=>{const m=o.match(/<span>(\d+)<\/span><span>(\d+)<\/span>/);if(!m)throw Error('cau-toan-6: đọc sai phân số '+o);return[+m[1],+m[2]]}),M=P.reduce((t,p)=>t*p[1]/u(t,p[1]),1),fr=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  const t=P.map(p=>p[0]*M/p[1]),lon=/lớn nhất/.test(q.stem);if((lon?Math.max(...t):Math.min(...t))!==t[q.ans])throw Error('cau-toan-6: k6-24-cmp lệch đáp án');
  return[`Mẫu chung nhỏ nhất của các phân số là ${M}.`,P.map((p,i)=>p[1]===M?`${fr(...p)} giữ nguyên`:`${fr(...p)} = ${fr(t[i],M)}`).join('; ')+'.',`Trong các tử ${t.join('; ')}, số ${lon?'lớn':'nhỏ'} nhất là ${t[q.ans]}. Phân số cần tìm là ${q.opts[q.ans]}.`]});
/* cộng, trừ, nhân hai số thập phân có dấu */
const hai=q=>{
  const m=tron(q.stem).match(/phép tính (\(?−?[\d,]+\)?) ([+−·]) (\(?−?[\d,]+\)?) là/);if(!m)throw Error('cau-toan-6: đọc sai phép tính '+q.stem);
  const a=so(m[1]),b0=so(m[3]),kq=tron(q.opts[q.ans]),A=viet(Math.abs(a)),B=viet(Math.abs(b0)),g=v=>+v.toFixed(6);
  if(m[2]==='·'){const t=viet(g(Math.abs(a*b0)));return[`Nhân hai số không dấu: ${A} · ${B} = ${t}.`,`Hai thừa số ${a*b0<0?'khác':'cùng'} dấu nên tích ${a*b0<0?'âm':'dương'}: ${kq}.`]}
  const b=m[2]==='−'?-b0:b0,R=[];if(m[2]==='−'&&(b0<0||a<0))R.push(`Trừ một số là cộng với số đối: ${m[1]} − ${m[3]} = ${m[1]} + ${b<0?`(${viet(b)})`:viet(b)}.`);
  if(a>0&&b>0)R.push(`Đặt dấu phẩy thẳng cột rồi cộng: ${A} + ${B} = ${kq}.`);
  else if(a<0&&b<0)R.push(`Hai số cùng âm: cộng hai số không dấu rồi đặt dấu “−”: −(${A} + ${B}) = ${kq}.`);
  else{const l=Math.abs(a)>=Math.abs(b),x=l?A:B,y=l?B:A,am=(l?a:b)<0,h=viet(g(Math.abs(a+b)));R.push(am?`Hai số khác dấu, ${x} > ${y} và số có ${x} mang dấu âm: −(${x} − ${y}) = ${kq}.`:`Lấy số lớn trừ số nhỏ: ${x} − ${y} = ${h}.`)}
  const c=g(a+b);if(Math.abs(c-so(kq))>1e-6)throw Error('cau-toan-6: phép tính lệch đáp án '+q.stem);return R};
themGiai('nlc','k6-29-calc',hai);themGiai('nlc','m6g-29-add',hai);
/* sol mới liệt kê, chưa đếm: thêm câu trả lời */
for(const [id,dv,dau] of [['t6-10-ndiv',''],['t6f-9-make','số','Chọn chữ số tận cùng trước cho đúng điều kiện chia hết, chữ số đầu khác 0.'],['t6f-22-cnt','hình'],['t6g-37-count','góc']])if(T.tln[id])themGiai('tln',id,q=>[...(dau?[dau]:[]),q.sol,dv?`Có ${q.ans} ${dv}.`:`Đáp số: ${q.ans}.`]);
/* chỉ viết lại sol cho gọn trên trang bài học */
const suaSol=(kind,id,f)=>{const t=T[kind][id],g=t.gen;t.gen=r=>{const q=g(r);q.sol=f(q.sol);return q}};
suaSol('nlc','m6r-26-inv',s=>/^−/.test(s)?s.replace(/^(−<.*?)·(−<.*?) = 1 nên/,'($1)·($2) = 1 nên'):s);
suaSol('tln','t6-17-x',s=>s.replace(/tổng còn lại (.+?) \+ … \+ (.+?) = /,(m,x,y)=>x===y?`chỉ còn lại số ${x.replace(/[()]/g,'')} nên tổng bằng `:Math.abs(so(x)-so(y))===1?`tổng còn lại ${x} + ${y} = `:m));
/* SGK lớp 6 viết 1 000, ngân hàng viết 1.000: trang bài học viết theo SGK cho khớp phần lý thuyết (ghep-hoc.js nạp file này ở mọi bài lớp 6) */
const cach=v=>typeof v==='string'?v.replace(/<[^>]*>|(?<![\d,.])\d{1,3}(?:\.\d{3})+(?!\d|[.,]\d)/g,m=>m[0]==='<'?m:m.replace(/\./g,'\u00a0')):Array.isArray(v)?v.map(cach):v&&v.constructor===Object?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,cach(x)])):v;
for(const k of ['nlc','ds','tln'])for(const id in T[k]){const t=T[k][id];if((t.g||8)===6){const g=t.gen;t.gen=r=>cach(g(r))}}
}
