/* ================================================================
   TIỂU HỌC – phần dùng chung cho lớp 3, 4, 5 (core03.js, core04.js, core05.js) và đề lớp 2 – 5 (core25de.js), 12/2026.
   TB(lớp, bài, {tên: [mức, hàm sinh, tuỳ chọn]}): mỗi "bài toán gốc" trả về
     q câu hỏi · a đáp số (số, hoặc chữ nếu chỉ dùng trắc nghiệm) · u đơn vị · w phương án sai · s lời giải · d khẳng định (chỗ # là đáp số) · b các bước giải
   và tự lập thành: câu trắc nghiệm, câu trả lời ngắn (đuôi t), câu đúng/sai (ds), hai câu tự luận (tl, tl2).
   Tuỳ chọn: n chỉ trắc nghiệm · t chỉ trả lời ngắn · x không đưa vào tự luận · s đáp số chữ vẫn đưa vào tự luận.
   Câu trắc nghiệm và câu trả lời ngắn của cùng một bài toán gốc có chung cờ cap để phiếu tránh lấy cả hai.
   Ghép sau core02.js.
   ================================================================ */
const TH_P={};
/* Tính lại mọi đẳng thức số có trong lời giải; sai một đẳng thức là câu không qua tự kiểm */
function thPT(h){let t=String(h).replace(/<span class="fr"><span>([^<]*)<\/span><span>([^<]*)<\/span><\/span>/g,'(($1)/($2))').replace(/<svg[\s\S]*?<\/svg>|<[^>]+>/g,' ').replace(/(\d)\u00a0(?=\d)/g,'$1').replace(/\u00a0/g,' ')
    .replace(/(\d+) : (\d+) = (\d+) \(dư (\d+)\)/g,(m,a,b,q,d)=>+a===b*q+ +d&&+d<+b?' ; ':' 1 = 2 ;').replace(/(\d),(?=\d)/g,'$1.').replace(/([\d.]+)%/g,'($1/100)').replace(/−/g,'-').replace(/×/g,'*').replace(/([\d)]) : (?=[\d(])/g,'$1/').replace(/[;,]/g,'|');
  let n=0;for(const run of t.match(/[\d.+\-*/()= ]*=[\d.+\-*/()= ]*/g)||[]){
    const V=run.split('=').map(x=>{let y=x.trim().replace(/[.( ]+$/,'').replace(/^[.) ]+/,'');if(!/\d/.test(y)||/\d \d|\)\s*[\d(]|\d\s*\(/.test(y)||/^[+*/]|[+\-*/]$/.test(y))return null;try{return Function('return '+y.replace(/(?<![\d.])0+(?=\d)/g,''))()}catch(e){return null}});
    for(let i=1;i<V.length;i++)if(V[i-1]!==null&&V[i]!==null){n++;if(!(Math.abs(V[i-1]-V[i])<1e-6))return false}}
  return n||true}
const thChk=s=>{const n=thPT(s);return typeof n==='number'?()=>thPT(s)!==false:n?()=>true:()=>false};
/* bài toán có lời văn: b = [[câu lời giải, phép tính]] */
const thBT=(q,b,a,u,n)=>({q,a,u,b,s:b.map(([l,p])=>`${l}: ${p}.`).join(' ')+` Đáp số: ${thN(a)}${n||u?' '+(n||u):''}.`,ds:`Đáp số: ${thN(a)}${n||u?' '+(n||u):''}.`});
const thLN=x=>x.b?[...x.b.flatMap(([l,p])=>[l+':',p]),x.ds]:[x.s];
/* số tròn trăm, tròn nghìn thì nhiễu cũng tròn trăm, tròn nghìn */
const thBuoc=a=>!Number.isInteger(a)?.1:a>=1000&&a%1000===0?1000:a>=1000&&a%100===0?100:1;
const thGan=a=>[...new Set((thBuoc(a)>=100?[1,-1,2,-2,10,-10].map(k=>a+k*thBuoc(a)):Number.isInteger(a)?[a+1,a-1,a+10,a-10,a+2,...(a>=1000?[a+100,a-100,a+1000]:[])]:[a*10,a/10,a+.1,a-.1,a+1,a-1]).map(thRd))].filter(v=>v>=0&&v!==a);
const thTxt=(x,v)=>typeof v==='string'?v:thN(v)+(x.u?(x.u==='%'||x.u==='°'?'':' ')+x.u:'');
function thRaNlc(r,x){const chk=thChk(x.s);
  if(typeof x.a==='string')return mkTxt(r,{stem:x.q,correct:x.a,wrongs:x.w,sol:x.s,chk});
  const w=(x.w||[]).map(thRd).filter(v=>v!==x.a&&v>=0),W=[...new Set(w)].length>=3?w:[...w,...r.shuffle(thGan(x.a))].slice(0,Math.max(4,w.length));
  return mkNum(r,{stem:x.q,correct:x.a,cands:W,f:v=>thTxt(x,v),ok:c=>c>=0&&c<=TH_MX,step:thBuoc(x.a),sol:x.s,chk})}
const thHai=(r,L,k)=>{const o=[],s=new Set();for(let i=0;i<200&&o.length<k;i++){const x=L[i%L.length](r);if(!s.has(x.q)){s.add(x.q);o.push(x)}}return o};
/* giá trị sai cho câu đúng/sai: bỏ "Không so sánh được"; đáp số tròn trăm, tròn nghìn… thì giá trị sai không lệch vài đơn vị (nhìn là biết sai) */
const thSaiDS=(r,x)=>{if(typeof x.a==='string')return r.pick(x.w.filter(v=>v!==x.a&&v!=='Không so sánh được'));
  const W=[...(x.w||[]).map(thRd),...thGan(x.a)].filter(v=>v>=0&&v<=TH_MX&&v!==x.a&&!(/Số liền/.test(x.d)&&x.d.includes(` ${thN(v)} `))),z=Number.isInteger(x.a)&&x.a>=100?10**String(x.a).match(/0*$/)[0].length:0,X=W.filter(v=>Math.abs(v-x.a)>=z);return r.pick(X.length?X:W)};
function TB(g,l,S){
  const pre=`th${g}-${l}-`,I=Object.keys(S).map(k=>{const [lv,f,o='']=S[k],P=r=>{for(let i=0;i<300;i++){const x=f(r);if(x)return x}throw new Error('TB '+pre+k)};
    TH_P[pre+k]=P;const x=P(new RNG('mau|'+pre+k));return{k,lv,P,o,str:typeof x.a==='string',d:!!x.d,b:!!x.b}});
  const R=(kind,suf,lv,fn,cap)=>{THR(kind,g,pre+suf,lv,l,fn);if(cap)T[kind][pre+suf].cap=pre+cap};
  I.forEach(i=>{const hai=!i.str&&!/[nt]/.test(i.o);
    if(!i.o.includes('t'))R('nlc',i.k,i.lv,r=>thRaNlc(r,i.P(r)),hai?i.k:'');
    if(!i.str&&!i.o.includes('n'))R('tln',i.k+'t',i.lv,r=>{const x=i.P(r);return thTLN(x.q,x.a,x.s,x.u,thChk(x.s))},hai?i.k:'')});
  const D=I.filter(i=>i.d),TL=I.filter(i=>!i.o.includes('x')&&(!i.str||i.o.includes('s'))),B=TL.filter(i=>i.b),N=TL.filter(i=>!i.b);
  if(D.length>=2)R('ds','ds','TH',r=>{for(let t=0;t<60;t++){const L=r.shuffle(D),it=[];
      for(let i=0;it.length<4&&i<40;i++){const x=L[i%L.length].P(r),w=thSaiDS(r,x),z=v=>x.d.replace('#',thTxt(x,v));
        if(it.some(y=>y.t===z(x.a)||y.f===z(w)||y.t===z(w)))continue;it.push({t:z(x.a),f:z(w),why:x.s})}
      if(it.length===4)return thDS(r,'Mỗi câu sau đúng hay sai?',it,thChk(it.map(x=>x.why).join(' ; ')))}
    throw new Error('TB ds '+pre)});
  const tl=(suf,lv,ch)=>R('tl',suf,lv,r=>{const X=ch(r);return thTL(LESSON_TITLES[g][l],X.map(x=>x.q),X.map(thLN),thChk(X.map(x=>x.s).join(' ; ')))});
  const C=N.length>=2?N:TL;if(C.length)tl('tl','TH',r=>thHai(r,r.shuffle(C).map(i=>i.P),2));
  if(B.length)tl('tl2','VD',r=>[...thHai(r,r.shuffle(N.length?N:B).map(i=>i.P),1),...thHai(r,r.shuffle(B).map(i=>i.P),1)].filter((x,i,A)=>!i||x.q!==A[0].q));
  else if(TL.length>=3)tl('tl2','VD',r=>thHai(r,r.shuffle(TL.filter(i=>i.lv!=='NB').length>=2?TL.filter(i=>i.lv!=='NB'):TL).map(i=>i.P),2));
}

/* ---------- tiện ích số ---------- */
const thKhac=(r,k,f)=>{const o=[];for(let i=0;i<500&&o.length<k;i++){const x=f();if(!o.includes(x))o.push(x)}return o};
const thU2=(a,b)=>b?thU2(b,a%b):a;
const thF=(a,b)=>fr(thN(a),thN(b));
const thFG=(a,b)=>{const g=thU2(a,b);a/=g;b/=g;return b===1?thN(a):thF(a,b)};/* phân số tối giản, mẫu 1 thì viết số tự nhiên */
/* phương án sai là phân số khác giá trị (p, q) */
const thFW=(a,b,L)=>{const o=[];for(const [x,y] of L)if(x>0&&y>0&&x*b!==y*a){const h=thFG(x,y);if(!o.includes(h))o.push(h)}for(let k=1;o.length<3;k++){const h=thFG(a+k,b);if(!o.includes(h)&&(a+k)*b!==b*a)o.push(h)}return o};
const thSo=(r,lo,hi)=>{let n=r.int(lo,hi);if(r.chance(.35)){const k=10**r.int(1,Math.max(1,String(hi).length-3)),m=Math.floor(n/k/10)*k*10+n%k;if(m>=lo)n=m}return n};
const TH_HANG=['đơn vị','chục','trăm','nghìn','chục nghìn','trăm nghìn','triệu','chục triệu','trăm triệu'];
const thTong=n=>{const s=String(n);return [...s].map((c,i)=>+c*10**(s.length-1-i)).filter(x=>x).map(thN).join(' + ')};
const thDao=(n,r)=>{const s=[...String(n)],o=new Set();for(let i=0;i<40&&o.size<4;i++){const t=[...s],a=r.int(1,s.length-1),b=r.int(0,s.length-1);[t[a],t[b]]=[t[b],t[a]];const v=+t.join('');if(v!==n&&t[0]!=='0')o.add(v)}for(const d of [10,-10,100,1000])if(o.size<4)o.add(n+d);return[...o]};
/* đọc, viết, cấu tạo số lớn */
const thSoLon=(lo,hi,lop)=>({
  doc:['NB',r=>{const n=thSo(r,lo,hi);return{q:`Số ${thN(n)} đọc là`,a:thCap(thDoc(n)),w:thDao(n,r).map(x=>thCap(thDoc(x))),s:`${thN(n)} đọc là “${thDoc(n)}”.`,d:`Số ${thN(n)} đọc là: #.`}},'n'],
  viet:['NB',r=>{const n=thSo(r,lo,hi);return{q:`Số “${thDoc(n)}” viết là số nào?`,a:n,w:thDao(n,r),s:`“${thDoc(n)}” viết là ${thN(n)}.`,d:`Số “${thDoc(n)}” viết là #.`}}],
  gtri:['TH',r=>{const n=thSo(r,lo,hi),s=String(n),i=r.int(0,s.length-1),c=+s[i];if(!c||s.split(s[i]).length>2)return;const v=c*10**(s.length-1-i);return{q:`Trong số ${thN(n)}, chữ số ${c} có giá trị là bao nhiêu?`,a:v,w:[v*10,v>=10?v/10:v*100,c,v*100].filter(x=>x!==v),s:`Chữ số ${c} ở hàng ${TH_HANG[s.length-1-i]} nên có giá trị ${thN(v)}.`,d:`Giá trị của chữ số ${c} trong số ${thN(n)} là #.`}}],
  hang:['NB',r=>{const n=thSo(r,lo,hi),s=String(n),i=r.int(0,s.length-1);return{q:`Chữ số hàng ${TH_HANG[s.length-1-i]} của số ${thN(n)} là chữ số nào?`,a:+s[i],w:[...s].map(Number).filter(x=>x!==+s[i]),s:`Số ${thN(n)} có chữ số hàng ${TH_HANG[s.length-1-i]} là ${s[i]}.`}},'t'],
  tong:['TH',r=>{const n=thSo(r,lo,hi),s=String(n);if([...s].filter(c=>c!=='0').length<3)return;return{q:`Số ${thN(n)} viết thành tổng là`,a:thTong(n),w:thDao(n,r).map(thTong),s:`${thN(n)} = ${thTong(n)}.`}},'ns'],
  gom:['TH',r=>{const n=thSo(r,lo,hi),t=thTong(n);return{q:`${t} = ?`,a:n,w:thDao(n,r),s:`${t} = ${thN(n)}.`,d:`${t} = #`}}],
  lien:['NB',r=>{const n=r.chance(.4)?Math.ceil(thSo(r,lo,hi-100)/100)*100:thSo(r,lo+1,hi-1),t=r.chance(.5),v=t?n+1:n-1;return{q:`Số liền ${t?'sau':'trước'} của ${thN(n)} là số nào?`,a:v,w:[t?n-1:n+1,n+10,n-10,n+100],s:`${thN(n)} ${t?'+':'−'} 1 = ${thN(v)}.`,d:`Số liền ${t?'sau':'trước'} của ${thN(n)} là #.`}}],
  chenh:['VD',r=>{const n=thSo(r,lo,hi),S=String(n),i=r.int(0,S.length-2),j=r.int(i+1,S.length-1),x=+S[i],y=+S[j];if(!x||!y||x===y||S.split(S[i]).length>2||S.split(S[j]).length>2)return;const p=x*10**(S.length-1-i),q=y*10**(S.length-1-j);return{q:`Trong số ${thN(n)}, giá trị của chữ số ${x} lớn hơn giá trị của chữ số ${y} bao nhiêu đơn vị?`,a:p-q,w:[p+q,Math.abs(x-y),p-y,p],s:`Chữ số ${x} có giá trị ${thN(p)}, chữ số ${y} có giá trị ${thN(q)}; ${thN(p)} − ${thN(q)} = ${thN(p-q)}.`}}],
  ...(lop||{})});
/* làm tròn: L = [[đơn vị làm tròn, tên hàng]] */
const thTron=(L,lo,hi)=>{const V=(n,k)=>Math.round(n/k+1e-9)*k,G=r=>{const [k,t]=r.pick(L);let n=r.int(lo,hi);if(n%k===0||V(n,k)===0)return;return[n,k,t,V(n,k)]};return{
  tron:['NB',r=>{const x=G(r);if(!x)return;const [n,k,t,v]=x;return{q:`Làm tròn số ${thN(n)} đến hàng ${t} thì được số nào?`,a:v,w:[v>n?v-k:v+k,v+2*k,Math.max(0,v-2*k),v+k/10],s:`Xét chữ số hàng ${TH_HANG[Math.log10(k)-1]||'đơn vị'} của ${thN(n)}: chữ số đó ${v>n?'lớn hơn hoặc bằng 5 nên làm tròn lên':'bé hơn 5 nên làm tròn xuống'} được ${thN(v)}.`,d:`Làm tròn số ${thN(n)} đến hàng ${t} được #.`}}],
  nao:['TH',r=>{const x=G(r);if(!x)return;const [n,k,t,v]=x,W=thKhac(r,3,()=>v+(r.chance(.5)?1:-1)*r.int(Math.floor(k*.6),Math.floor(k*1.9))).filter(m=>m>0&&m<=TH_MX&&V(m,k)!==v);if(W.length<3)return;return{q:`Số nào dưới đây làm tròn đến hàng ${t} thì được ${thN(v)}?`,a:thN(n),w:W.map(thN),s:`${thN(n)} làm tròn đến hàng ${t} được ${thN(v)}; các số còn lại làm tròn được số khác.`}},'n'],
  tt:['TH',r=>{const x=G(r);if(!x)return;const [n,k,t,v]=x,[c,u]=r.pick(n<1000?[['Quyển truyện dày','trang'],['Trường em có','học sinh']]:n<100000?[['Sân vận động có','chỗ ngồi'],['Thư viện có','quyển sách'],['Xã Tân Bình có','người dân']]:[['Thành phố đó có','người dân'],['Khu rừng đó có','cây'],['Nhà máy đó làm được','sản phẩm']]);return{q:`${c.replace(/^(Thành phố|Khu rừng|Nhà máy) đó/,(_,z)=>'Một '+thLow(z))} ${thN(n)} ${u}. Nếu làm tròn đến hàng ${t} thì ta nói ${thLow(c)} khoảng bao nhiêu ${u}?`,a:v,u,w:[v>n?v-k:v+k,v+2*k,n],s:`${thN(n)} làm tròn đến hàng ${t} được ${thN(v)}.`}}],
  max:['VD',r=>{const [k,t]=r.pick(L.filter(z=>z[0]<=1000).length?L.filter(z=>z[0]<=1000):L),v=k*r.int(Math.max(2,Math.ceil(lo/k)),Math.floor(hi/k)-1),b=r.chance(.5),m=b?v+k/2-1:v-k/2;return{q:`Số ${b?'lớn':'bé'} nhất khi làm tròn đến hàng ${t} được ${thN(v)} là số nào?`,a:m,w:[b?v+k/2:v-k/2+1,b?v+k-1:v-k+1,v,b?v-k/2:v+k/2-1],s:`Các số làm tròn đến hàng ${t} được ${thN(v)} là từ ${thN(v-k/2)} đến ${thN(v+k/2-1)}. Số ${b?'lớn':'bé'} nhất là ${thN(m)}.`}}],
  tia:['NB',r=>{const [k,t]=r.pick(L),c=k*r.int(Math.max(1,Math.ceil(lo/k)),Math.floor(hi/k)-1),e=r.pick([1,2,3,4,6,7,8,9])*k/10,n=c+e,v=e>=k/2?c+k:c;return{q:`Trên tia số, số ${thN(n)} nằm giữa ${thN(c)} và ${thN(c+k)}. Số ${thN(n)} gần với số nào hơn?`,a:thN(v),w:[thN(v===c?c+k:c),'Cách đều hai số',thN(c+k/2)],s:`${thN(n)} − ${thN(c)} = ${thN(e)}; ${thN(c+k)} − ${thN(n)} = ${thN(k-e)}. Vậy ${thN(n)} gần ${thN(v)} hơn.`}},'n'],
  dungs:['TH',r=>{const X=[];for(let i=0;i<200&&X.length<4;i++){const x=G(r);if(x&&!X.some(y=>y[0]===x[0]))X.push(x)}const t=([n,k,h],v)=>`${thN(n)} làm tròn đến hàng ${h} được ${thN(v)}`,[a,...B]=X;return{q:'Câu nào dưới đây đúng?',a:t(a,a[3]),w:B.map(b=>t(b,b[3]>b[0]?b[3]-b[1]:b[3]+b[1])),s:X.map(x=>t(x,x[3])).join('; ')+'.'}},'n'],
  demt:['TH',r=>{const [k,t]=r.pick(L),v=k*r.int(Math.ceil(lo/k)+1,Math.floor(hi/k)-1),X=thKhac(r,5,()=>v+r.int(-Math.floor(k*.95),Math.floor(k*.95))).filter(n=>n!==v),Y=X.filter(n=>V(n,k)===v),c=Y.length;if(X.length<5||c<1||c>4)return;return{q:`Trong các số ${X.map(thN).join('; ')}, có bao nhiêu số khi làm tròn đến hàng ${t} thì được ${thN(v)}?`,a:c,w:thGanN(c,5),s:`Các số làm tròn đến hàng ${t} được ${thN(v)}: ${Y.map(thN).join('; ')}. Có ${c} số.`}}],
  tongt:['VD',r=>{const [k,t]=r.pick(L),[a,b]=[0,1].map(()=>r.int(lo,Math.floor(hi/2)));if(a%k===0||b%k===0)return;const x=V(a,k),y=V(b,k),p=r.chance(.5)||x<=y?'+':'−',v=thV(x,p,y);if(!x||!y)return;return{q:`Làm tròn mỗi số ${thN(a)} và ${thN(b)} đến hàng ${t} rồi tính ${p==='+'?'tổng':'hiệu'} hai số vừa làm tròn. Kết quả là bao nhiêu?`,a:v,w:[v+k,v-k,thV(Math.max(a,b),p,Math.min(a,b))],s:`Làm tròn đến hàng ${t}: ${thN(a)} được ${thN(x)}; ${thN(b)} được ${thN(y)}. ${thE(x,p,y)} = ${thN(v)}.`}}]}};

/* ---------- nhân, chia ---------- */
const thNg=(a,b)=>a>=5000&&b<=12?'tháng':'ngày';
const TH_NH=[[2,60,(a,b)=>[`Mỗi hộp có ${thN(a)} cái bánh. Hỏi ${b} hộp như thế có bao nhiêu cái bánh?`,`Số bánh trong ${b} hộp là`,'cái','cái bánh']],
  [2,60,(a,b)=>[`Mỗi hàng có ${thN(a)} học sinh. Hỏi ${b} hàng như thế có bao nhiêu học sinh?`,`Số học sinh ở ${b} hàng là`,'học sinh','học sinh']],
  [10,900,(a,b)=>[`Mỗi thùng có ${thN(a)} quyển vở. Hỏi ${b} thùng như thế có bao nhiêu quyển vở?`,`Số quyển vở trong ${b} thùng là`,'quyển','quyển vở']],
  [100,9999,(a,b)=>[`Mỗi chuyến xe chở được ${thN(a)} kg hàng. Hỏi ${b} chuyến như thế chở được bao nhiêu ki-lô-gam hàng?`,`Số hàng ${b} chuyến xe chở được là`,'kg','kg hàng']],
  [100,900000,(a,b,t=thNg(a,b))=>[`Một nhà máy mỗi ${t} làm được ${thN(a)} sản phẩm. Hỏi trong ${b} ${t} nhà máy làm được bao nhiêu sản phẩm?`,`Số sản phẩm làm được trong ${b} ${t} là`,'sản phẩm','sản phẩm']]];
const TH_CH=[[2,60,(A,b)=>[`Chia đều ${thN(A)} cái kẹo vào ${b} túi. Hỏi mỗi túi có bao nhiêu cái kẹo?`,'Mỗi túi có số cái kẹo là','cái','cái kẹo']],
  [2,60,(A,b)=>[`Có ${thN(A)} học sinh xếp đều thành ${b} hàng. Hỏi mỗi hàng có bao nhiêu học sinh?`,'Mỗi hàng có số học sinh là','học sinh','học sinh']],
  [10,900,(A,b)=>[`Người ta xếp đều ${thN(A)} quyển vở vào ${b} thùng. Hỏi mỗi thùng có bao nhiêu quyển vở?`,'Mỗi thùng có số quyển vở là','quyển','quyển vở']],
  [100,9999,(A,b)=>[`Có ${thN(A)} kg hàng chia đều cho ${b} chuyến xe. Hỏi mỗi chuyến xe chở bao nhiêu ki-lô-gam hàng?`,'Mỗi chuyến xe chở số ki-lô-gam hàng là','kg','kg hàng']],
  [100,900000,(A,b,t=thNg(A/b,b))=>[`Trong ${b} ${t}, một nhà máy làm được ${thN(A)} sản phẩm, số sản phẩm mỗi ${t} như nhau. Hỏi mỗi ${t} nhà máy làm được bao nhiêu sản phẩm?`,`Mỗi ${t} nhà máy làm được số sản phẩm là`,'sản phẩm','sản phẩm']]];
const TH_NHD=[(a,b)=>[`Mỗi bao gạo nặng ${thN(a)} kg. Hỏi ${thN(b)} bao như thế nặng bao nhiêu ki-lô-gam?`,`${thN(b)} bao gạo nặng là`,'kg','kg'],(a,b)=>[`Mỗi cuộn dây dài ${thN(a)} m. Hỏi ${thN(b)} cuộn như thế dài bao nhiêu mét?`,`${thN(b)} cuộn dây dài là`,'m','m dây'],(a,b)=>[`Mỗi can chứa ${thN(a)} l dầu. Hỏi ${thN(b)} can như thế chứa bao nhiêu lít dầu?`,`Số lít dầu trong ${thN(b)} can là`,'l','l dầu']];
const TH_CHD=[(A,b)=>[`${b} bao gạo như nhau nặng ${thN(A)} kg. Hỏi mỗi bao nặng bao nhiêu ki-lô-gam?`,'Mỗi bao gạo nặng là','kg','kg'],(A,b)=>[`Một sợi dây dài ${thN(A)} m được cắt thành ${b} đoạn bằng nhau. Hỏi mỗi đoạn dài bao nhiêu mét?`,'Mỗi đoạn dây dài là','m','m'],(A,b)=>[`Rót đều ${thN(A)} l dầu vào ${b} can. Hỏi mỗi can có bao nhiêu lít dầu?`,'Mỗi can có số lít dầu là','l','l dầu']];
const TH_NHDT=[(a,b)=>[`Một người đi xe máy, trung bình mỗi giờ đi được ${thN(a)} km. Hỏi trong ${thN(b)} giờ người đó đi được bao nhiêu ki-lô-mét?`,`Trong ${thN(b)} giờ người đó đi được là`,'km','km'],(a,b)=>[`Một mảnh vườn hình chữ nhật có chiều dài ${thN(Math.max(a,b))} m, chiều rộng ${thN(Math.min(a,b))} m. Hỏi diện tích mảnh vườn đó là bao nhiêu mét vuông?`,'Diện tích mảnh vườn là','m²','m²']];
const TH_CHDT=[(A,b)=>[`Trong ${thN(b)} giờ, một người đi được ${thN(A)} km. Hỏi trung bình mỗi giờ người đó đi được bao nhiêu ki-lô-mét?`,'Trung bình mỗi giờ người đó đi được là','km','km'],(A,b)=>[`Một tấm bìa hình chữ nhật có diện tích ${thN(A)} dm², một cạnh dài ${thN(b)} dm. Hỏi cạnh kia dài bao nhiêu đề-xi-mét?`,'Độ dài cạnh kia là','dm','dm']];
/* một phép tính × hoặc : trong bài toán; a × b = c (b là số nhóm) */
const thLoiNC=(r,a,op,b)=>{const tp=!Number.isInteger(a)||!Number.isInteger(b)||!Number.isInteger(thV(a,op,b)),m=op==='×'?a:thV(a,op,b);
  const [q,l,u,n]=(tp?r.pick(op==='×'?(Number.isInteger(b)?TH_NHD:TH_NHDT):(Number.isInteger(b)?TH_CHD:TH_CHDT)):r.pick((op==='×'?TH_NH:TH_CH).filter(t=>m>=t[0]&&m<=t[1]).concat(m<2?[(op==='×'?TH_NH:TH_CH)[0]]:[]))[2])(a,b);return{q,l,u,n}};
function thNC(gen,o={}){
  const G=r=>{for(let i=0;i<80;i++){const x=gen(r);if(x)return[...x,thV(...x)]}},K=o.gan||(v=>[]),MX=o.mx||Infinity;/* mx: số lớn nhất đã học */
  const wr=(a,op,b,c)=>[...K(c),op==='×'?thRd(a*(b+1)):c+1,op==='×'&&b>1?thRd(a*(b-1)):c+10,...(Number.isInteger(c)?[c+10,c-10,c+100]:[thRd(c*10),thRd(c/10)])].map(thRd).filter(v=>v>=0&&v!==c);
  return{
  kq:['NB',r=>{const x=G(r);if(!x)return;const [a,op,b,c]=x;return{q:`${o.dat?'Đặt tính rồi tính':'Tính'}: ${thE(a,op,b)} = ?`,a:c,w:wr(a,op,b,c),s:`${thE(a,op,b)} = ${thN(c)}.`,d:`${thE(a,op,b)} = #`}}],
  tp:['TH',r=>{const x=G(r);if(!x)return;const [a,op,b,c]=x;return op==='×'?{q:`Tìm số thích hợp: □ × ${thN(b)} = ${thN(c)}`,a,w:wr(a,op,b,a),s:`Muốn tìm thừa số ta lấy tích chia cho thừa số kia: ${thN(c)} : ${thN(b)} = ${thN(a)}.`}
    :{q:`Tìm số thích hợp: □ : ${thN(b)} = ${thN(c)}`,a,w:[a+b,a-b,a+10,a+100],s:`Muốn tìm số bị chia ta lấy thương nhân với số chia: ${thN(c)} × ${thN(b)} = ${thN(a)}.`}}],
  max:['TH',r=>{const X=[0,1,2,3].map(()=>G(r));if(X.some(x=>!x)||new Set(X.map(x=>x[3])).size<4)return;const v=X.map(x=>x[3]),b=r.chance(.5),k=v.indexOf(b?Math.max(...v):Math.min(...v)),t=x=>thE(x[0],x[1],x[2]);return{q:`Phép tính nào có kết quả ${b?'lớn':'bé'} nhất?`,a:t(X[k]),w:X.filter((_,i)=>i!==k).map(t),s:X.map(x=>`${t(x)} = ${thN(x[3])}`).join('; ')+'.'}},'n'],
  bt:['TH',r=>{const x=G(r);if(!x||x[2]>200)return;const [a,op,b,c]=x,w=thLoiNC(r,a,op,b);return{...thBT(w.q,[[w.l,`${thE(a,op,b)} = ${thN(c)} (${w.u})`]],c,w.u,w.n),w:wr(a,op,b,c)}}],
  bt2:['VD',r=>{const x=G(r);if(!x||x[2]>200||!Number.isInteger(x[2]))return;const [a,op,b,c]=x,w=thLoiNC(r,a,op,b);if(!/^(cái|quyển|kg|sản phẩm|m|l)$/.test(w.u))return;const tp=!Number.isInteger(c);
    if(op==='×'){const e=tp?thRd(Math.floor(c*5)/10):r.int(1,9)*10**Math.max(0,String(Math.round(c)).length-2);if(!(e>0&&e<c))return;const t=thRd(c-e),dv={cái:'cái bánh',quyển:'quyển vở',kg:w.n==='kg'?'kg gạo':'kg hàng','sản phẩm':'sản phẩm',m:'m dây',l:'l dầu'}[w.u],dd=dv.replace(/^m /,'mét ').replace(/^l /,'lít ').replace(/^kg/,'ki-lô-gam');
      return{...thBT(w.q.replace(/ Hỏi.*$/,` Người ta có ${thN(b)} ${w.q.match(/(hộp|thùng|chuyến|ngày|tháng|bao|cuộn|can)/)[1]} như thế và đã dùng ${thN(e)} ${dv}. Hỏi còn lại bao nhiêu ${dd}?`).replace(/Người ta có (\d+) (ngày|tháng) như thế và đã dùng/,'Sau $1 $2, nhà máy đã bán').replace(/Người ta có (\d+) chuyến như thế và đã dùng/,'Người ta đã chở $1 chuyến như thế và đã dùng'),[[w.l,`${thE(a,op,b)} = ${thN(c)} (${w.u})`],[`Số ${dd} còn lại là`,`${thE(c,'−',e)} = ${thN(t)} (${w.u})`]],t,w.u,dv),w:[c,thRd(c+e),thRd(t+(tp?1:10))]}}
    const k=r.int(2,5),t=thRd(c*k);if(b===k||t>MX)return;const nh=w.q.match(/(túi|thùng|chuyến xe|ngày|tháng|bao|đoạn|can)/)[1],dv={cái:'cái kẹo',quyển:'quyển vở',kg:w.n==='kg'?'ki-lô-gam':'ki-lô-gam hàng','sản phẩm':'sản phẩm',m:'mét',l:'lít dầu'}[w.u];
    return{...thBT(w.q.replace(/ Hỏi.*$/,` Hỏi ${k} ${nh} như thế có bao nhiêu ${dv}?`).replace(/(ngày|tháng) như thế có/,'$1 như thế nhà máy làm được').replace(/chuyến xe như thế có/,'chuyến xe như thế chở được').replace(/bao như thế có/,'bao như thế nặng').replace(/đoạn như thế có/,'đoạn như thế dài'),[[w.l,`${thE(a,op,b)} = ${thN(c)} (${w.u})`],[nh==='ngày'||nh==='tháng'?`Trong ${k} ${nh} nhà máy làm được số sản phẩm là`:nh==='bao'?`${k} bao như thế nặng là`:nh==='đoạn'?`${k} đoạn như thế dài là`:nh==='chuyến xe'?`${k} chuyến xe như thế chở được số ki-lô-gam hàng là`:`${k} ${nh} như thế có số ${dv} là`,`${thE(c,'×',k)} = ${thN(t)} (${w.u})`]],t,w.u,w.n),w:[c,thRd(c+k),thRd(t+(tp?1:10))]}}],
  bieu:['TH',r=>{const x=G(r);if(!x)return;const [a,op,b,c]=x,tp=!Number.isInteger(c),e=tp?thRd(r.int(1,9)/10):r.int(1,9)*10**Math.max(0,String(Math.round(c)).length-2),p=c<=e||c+e<=MX&&r.chance(.5)?'+':'−',v=thV(c,p,e);if(v>MX)return;return{q:`Tính giá trị của biểu thức: ${thE(a,op,b)} ${p} ${thN(e)}`,a:v,w:[c,thRd(v+(tp?1:10)),thV(c,p==='+'?'−':'+',e)].filter(z=>z>=0),s:`${thE(a,op,b)} ${p} ${thN(e)} = ${thN(c)} ${p} ${thN(e)} = ${thN(v)}.`}}],
  dempt:['TH',r=>{const X=[];for(let i=0;i<60&&X.length<4;i++){const x=G(r);if(x&&!X.some(y=>y[3]===x[3]))X.push(x)}if(X.length<4)return;const S=X.map(x=>x[3]).sort((a,b)=>a-b),M=(S[1]+S[2])/2,d=10**Math.floor(Math.log10(Math.max(M,1e-6))),m=thRd(Math.round(M/d)*d),lon=r.chance(.5),n=X.filter(x=>lon?x[3]>m:x[3]<m).length;if(!n||S.includes(m))return;return{q:`Trong các phép tính ${X.map(x=>thE(x[0],x[1],x[2])).join(';  ')}, có bao nhiêu phép tính có kết quả ${lon?'lớn':'bé'} hơn ${thN(m)}?`,a:n,w:thGanN(n,4),s:`${X.map(x=>`${thE(x[0],x[1],x[2])} = ${thN(x[3])}`).join('; ')}. Có ${n} phép tính có kết quả ${lon?'lớn':'bé'} hơn ${thN(m)}.`}}],
  ss:['TH',r=>{const x=G(r),y=G(r);if(!x||!y||(x[0]===y[0]&&x[2]===y[2]))return;const t=z=>thE(z[0],z[1],z[2]),h=thRd(Math.abs(x[3]-y[3]));if(!h)return;return{q:`Kết quả của ${t(x)} và ${t(y)} hơn kém nhau bao nhiêu đơn vị?`,a:h,s:`${t(x)} = ${thN(x[3])}; ${t(y)} = ${thN(y[3])}; ${thE(Math.max(x[3],y[3]),'−',Math.min(x[3],y[3]))} = ${thN(h)}.`}},'t']}}

/* ---------- đổi đơn vị: L = [[đơn vị lớn, đơn vị bé, tỉ số, số lớn nhất]] ---------- */
const thDoi=(L,o={})=>({
  doi:['NB',r=>{const [A,B,k,m]=r.pick(L),a=r.int(2,m||9);return{q:`${thN(a)} ${A} = ? ${B}`,a:a*k,u:B,w:[a*k*10,a*k/10,a+k,a*k*100].filter(Number.isInteger),s:`1 ${A} = ${thN(k)} ${B} nên ${thN(a)} ${A} = ${thN(a*k)} ${B}.`,d:`${thN(a)} ${A} = #`}}],
  nguoc:['TH',r=>{const [A,B,k,m]=r.pick(L),a=r.int(2,m||9);return{q:`${thN(a*k)} ${B} = ? ${A}`,a,u:A,w:[a*10,a*100,a+1,a*k],s:`${thN(k)} ${B} = 1 ${A} nên ${thN(a*k)} ${B} = ${thN(a)} ${A}.`,d:`${thN(a*k)} ${B} = #`}}],
  kep:['TH',r=>{const [A,B,k,m]=r.pick(L),a=r.int(2,m||9),b=r.int(1,k-1);return{q:`${thN(a)} ${A} ${thN(b)} ${B} = ? ${B}`,a:a*k+b,u:B,w:[a*k*10+b,a+b,+(''+a+b),a*k+b*10].filter(v=>v!==a*k+b),s:`${thN(a)} ${A} = ${thN(a*k)} ${B}; ${thN(a*k)} + ${thN(b)} = ${thN(a*k+b)}. Vậy ${thN(a)} ${A} ${thN(b)} ${B} = ${thN(a*k+b)} ${B}.`,d:`${thN(a)} ${A} ${thN(b)} ${B} = #`}}],
  ss:['TH',r=>{const [A,B,k,m]=r.pick(L),a=r.int(2,m||9),z=a*k,e=z+r.pick([-1,1])*r.pick([1,2,Math.max(3,Math.round(k/10))]),q=r.chance(.3)?z:e,S=z>q?'&gt;':z<q?'&lt;':'=';return{q:`Dấu thích hợp điền vào chỗ chấm: ${thN(a)} ${A} … ${thN(q)} ${B} là`,a:S,w:['&gt;','&lt;','=','Không so sánh được'].filter(t=>t!==S),s:`${thN(a)} ${A} = ${thN(z)} ${B}, so sánh ${thN(z)} với ${thN(q)}: điền dấu ${S}.`}},'n'],
  cong:['NB',r=>{const [A,B]=r.pick(L),u=A==='thế kỉ'?B:r.pick([A,B]),a=r.int(15,480),b=r.int(5,a-3),p=r.chance(.5)?'+':'−',c=thV(a,p,b);return{q:`${a} ${u} ${p} ${b} ${u} = ?`,a:c,u,w:[c+10,c-10,thV(a,p==='+'?'−':'+',b)],s:`${a} ${p} ${b} = ${c} nên kết quả là ${c} ${u}.`,d:`${a} ${u} ${p} ${b} ${u} = #`}}],
  lon:['VD',r=>{const [A,B,k,m]=r.pick(L),a=r.int(2,Math.min(9,m||9)),z=a*k,V=[[`${thN(a)} ${A}`,z],[`${thN(z-r.int(1,Math.min(9,k-1)))} ${B}`,0],[`${thN(a-1)} ${A} ${thN(r.int(1,k-2))} ${B}`,0],[`${thN(z-r.int(10,Math.max(11,Math.min(99,k-1))))} ${B}`,0]];if(new Set(V.map(x=>x[0])).size<4)return;return{q:'Số đo nào dưới đây lớn nhất?',a:V[0][0],w:V.slice(1).map(x=>x[0]),s:`Đổi cùng ra ${B}: ${thN(a)} ${A} = ${thN(z)} ${B}, lớn hơn các số đo còn lại.`}},'n'],
  ...o});

/* ---------- hình vẽ ---------- */
const thS='stroke="#222" stroke-width="1.6"',thW='fill="#f6f6f6"',thChu=(x,y,t,o)=>`<text x="${x}" y="${y}" font-size="13" text-anchor="${o||'middle'}">${t}</text>`;
const thVHcn=(a,b,w,h,u)=>{const k=Math.min(150/Math.max(w,h*1.5),90/h),W=Math.max(40,w*k),H=Math.max(28,h*k);return thSvg(W+70,H+30,`<rect x="8" y="6" width="${W}" height="${H}" ${thW} ${thS}/>`+thChu(8+W/2,H+22,a+' '+u)+thChu(W+14,H/2+11,b+' '+u,'start'),'Hình chữ nhật')};
/* lưới ô vuông: m hàng, n cột, tô k ô đầu (hoặc danh sách ô) */
const thVO=(m,n,k,z)=>{z=z||24;let s='';for(let i=0;i<m*n;i++)s+=`<rect x="${2+(i%n)*z}" y="${2+Math.floor(i/n)*z}" width="${z}" height="${z}" fill="${(Array.isArray(k)?k.includes(i):i<k)?'#9db8d2':'#fff'}" stroke="#222" stroke-width="1.2"/>`;return thSvg(n*z+4,m*z+4,s,'Ô vuông')};
const thVTron=(t,dk)=>thSvg(112,112,`<circle cx="56" cy="56" r="48" ${thW} ${thS}/><circle cx="56" cy="56" r="2.4" fill="#222"/><line x1="${dk?8:56}" y1="56" x2="104" y2="56" ${thS}/>`+thChu(dk?56:80,49,t),'Hình tròn');
const thVGoc=(d,t)=>{const a=d*Math.PI/180,X=x=>x.toFixed(1),x0=d>90?96:20,x=x0+78*Math.cos(a),y=96-78*Math.sin(a),o=d===90?`<path d="M${x0+14} 96v-14h-14" fill="none" ${thS}/>`:`<path d="M${x0+20} 96A20 20 0 0 0 ${X(x0+20*Math.cos(a))} ${X(96-20*Math.sin(a))}" fill="none" stroke="#222" stroke-width="1.2"/>`;return thSvg(x0+92,108,`<path d="M${X(x)} ${X(y)}L${x0} 96h84" fill="none" ${thS}/>`+o+(t?thChu(x0+22+(d>90?8:16),82-(d>90?8:0),t,'start'):''),'Góc')};
const thVTg=(a,h,u)=>thSvg(190,122,`<path d="M10 100h150L60 14z" ${thW} ${thS}/><line x1="60" y1="14" x2="60" y2="100" stroke="#222" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M60 92h8v8" fill="none" stroke="#222" stroke-width="1"/>`+thChu(92,117,`${a} ${u}`)+thChu(66,64,`${h} ${u}`,'start'),'Hình tam giác');
const thVHt=(a,b,h,u)=>thSvg(210,126,`<path d="M10 104h176L140 24H56z" ${thW} ${thS}/><line x1="56" y1="24" x2="56" y2="104" stroke="#222" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M56 96h8v8" fill="none" stroke="#222" stroke-width="1"/>`+thChu(98,121,`${a} ${u}`)+thChu(98,18,`${b} ${u}`)+thChu(62,70,`${h} ${u}`,'start'),'Hình thang');
const thVHop=(a,b,c,u)=>{const M=Math.max(a,b,c),W=Math.max(38,a/M*100),H=Math.max(30,c/M*84),D=Math.max(20,b/M*46);return thSvg(W+D+84,H+D+28,`<rect x="8" y="${D+4}" width="${W}" height="${H}" fill="#f3f3f3" ${thS}/><path d="M8 ${D+4}l${D} ${-D}h${W}l${-D} ${D}z" fill="#e2e2e2" ${thS}/><path d="M${8+W} ${D+4}l${D} ${-D}v${H}l${-D} ${D}z" fill="#c9c9c9" ${thS}/>`+thChu(8+W/2,D+H+20,`${a} ${u}`)+thChu(16+W+D/2,D+H-D/2+16,`${b} ${u}`,'start')+thChu(W+D+14,H/2+10,`${c} ${u}`,'start'),'Hình hộp')};
/* biểu đồ cột: T = tên cột, V = giá trị */
const thVCot=(t,N,V,b)=>{const M=Math.max(...V),top=Math.ceil(M/b)*b,k=110/top,u=58;let s='';for(let v=0;v<=top;v+=b){const y=128-v*k;s+=`<line x1="34" y1="${y}" x2="${44+N.length*u}" y2="${y}" stroke="#bbb" stroke-width=".8"/>`+thChu(29,y+4,v,'end')}
  V.forEach((v,i)=>{const x=50+i*u;s+=`<rect x="${x}" y="${128-v*k}" width="30" height="${v*k}" fill="#9db8d2" stroke="#222" stroke-width="1"/>`+thChu(x+15,124-v*k,v)+thChu(x+15,144,N[i])});
  return `<div class="figure"><b>${t}</b><br>${thSvg(52+N.length*u,150,`<path d="M34 6v122h${10+N.length*u}" fill="none" ${thS}/>`+s,'Biểu đồ cột')}</div>`};
/* biểu đồ hình quạt tròn: P = phần trăm, N = tên */
const thVQuat=(t,N,P)=>{let a=-Math.PI/2,s='',c='';const F=['#dfe9f3','#9db8d2','#f4e3b5','#d9d9d9','#fff'],X=v=>v.toFixed(1);P.forEach((p,i)=>{const b=a+p/50*Math.PI,m=(a+b)/2;s+=`<path d="M70 70L${X(70+62*Math.cos(a))} ${X(70+62*Math.sin(a))}A62 62 0 ${p>50?1:0} 1 ${X(70+62*Math.cos(b))} ${X(70+62*Math.sin(b))}z" fill="${F[i]}" stroke="#222" stroke-width="1.2"/>`+thChu(X(70+40*Math.cos(m)),X(75+40*Math.sin(m)),p+'%');c+=`<rect x="150" y="${22+i*24}" width="14" height="14" fill="${F[i]}" stroke="#222"/>`+thChu(170,34+i*24,N[i],'start');a=b});
  return `<div class="figure"><b>${t}</b><br>${thSvg(290,142,s+c,'Biểu đồ hình quạt tròn')}</div>`};
const thHinhV=h=>`<div class="figure">${h}</div>`;
const thEQ=(a,op,b)=>`${thE(a,op,b)} = ${thN(thV(a,op,b))}`;
const thEU=(a,op,b,u)=>`${thEQ(a,op,b)} (${u})`;
/* đọc bảng số liệu / biểu đồ: C = [[tiêu đề, tên cột đầu, đơn vị, [tên], nhỏ nhất, lớn nhất, bước]]; ve(t,N,V,c) trả hình hoặc bảng */
const TH_SL=[['Số quyển sách các bạn đã đọc trong tháng','Bạn','quyển',['Mai','Nam','Lan','Hoa'],2,15],['Số cây các lớp trồng được','Lớp','cây',['3A','3B','3C','3D'],12,48],['Số học sinh tham gia các câu lạc bộ','Câu lạc bộ','học sinh',['Cờ vua','Vẽ','Hát','Bơi'],8,35],['Số ki-lô-gam giấy vụn các tổ thu gom','Tổ','kg',['Tổ 1','Tổ 2','Tổ 3','Tổ 4'],10,40],['Số vé bán được trong bốn ngày','Ngày','vé',['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm'],20,90]];
const thDL=(ve,o={})=>{const G=r=>{const c=r.pick(o.C||TH_SL),N=c[3],V=thKhac(r,N.length,()=>r.int(Math.ceil(c[4]/(c[6]||1)),Math.floor(c[5]/(c[6]||1)))*(c[6]||1));return{c,N,V,u:c[2],h:ve(c[0],N,V,c)+'<br>',T:c[1]===''?'':c[1]}},ten=(x,i)=>({'Lớp':'lớp ','Môn':'môn ','Câu lạc bộ':'câu lạc bộ '}[x.T]||'')+x.N[i];
  return{
  doc:['NB',r=>{const x=G(r),i=r.int(0,x.N.length-1);return{q:`${x.h}Theo số liệu trên, ${ten(x,i)} có bao nhiêu ${x.u.replace(/^kg/,'ki-lô-gam')}?`,a:x.V[i],u:x.u,w:x.V.filter((_,j)=>j!==i),s:`Quan sát số liệu: ${ten(x,i)} có ${thN(x.V[i])} ${x.u}.`}}],
  max:['NB',r=>{const x=G(r),b=r.chance(.5),m=b?Math.max(...x.V):Math.min(...x.V),i=x.V.indexOf(m);return{q:`${x.h}Số liệu ${b?'lớn':'bé'} nhất là của`,a:ten(x,i),w:x.N.map((_,j)=>ten(x,j)).filter((_,j)=>j!==i),s:`So sánh ${x.V.map(thN).join('; ')}: số ${b?'lớn':'bé'} nhất là ${thN(m)}, của ${ten(x,i)}.`}},'n'],
  hon:['TH',r=>{const x=G(r),[i,j]=r.shuffle([0,1,2,3]).slice(0,2),a=Math.max(x.V[i],x.V[j]),b=Math.min(x.V[i],x.V[j]);return{q:`${x.h}${thCap(ten(x,x.V[i]>x.V[j]?i:j))} nhiều hơn ${ten(x,x.V[i]>x.V[j]?j:i)} bao nhiêu ${x.u.replace(/^kg/,'ki-lô-gam')}?`,a:a-b,u:x.u,w:[a+b,a,b],s:`${thEU(a,'−',b,x.u)}.`}}],
  tong:['TH',r=>{const x=G(r),t=x.V.reduce((s,v)=>s+v,0);return{q:`${x.h}Có tất cả bao nhiêu ${x.u.replace(/^kg/,'ki-lô-gam')}?`,a:t,u:x.u,w:[t-x.V[0],t-x.V[3],t+10],s:`${x.V.map(thN).join(' + ')} = ${thN(t)} (${x.u}).`}}],
  dem:['TH',r=>{const x=G(r),k=r.pick(x.V.slice().sort((a,b)=>a-b).slice(1,3))+r.pick([0,-1]),n=x.V.filter(v=>v>k).length;return{q:`${x.h}Có bao nhiêu số liệu lớn hơn ${thN(k)} ${x.u}?`,a:n,s:`Các số lớn hơn ${thN(k)} là: ${x.V.filter(v=>v>k).map(thN).join('; ')}. Có ${n} số liệu.`}},'t'],
  xep:['TH',r=>{const x=G(r),up=r.chance(.5),I=[0,1,2,3].sort((i,j)=>up?x.V[i]-x.V[j]:x.V[j]-x.V[i]),f=L=>L.map(i=>x.N[i]).join(', ');return{q:`${x.h}Sắp xếp theo số ${x.u.replace(/^kg/,'ki-lô-gam')} từ ${up?'ít đến nhiều':'nhiều đến ít'} là`,a:f(I),w:[f([...I].reverse()),f([I[1],I[0],I[2],I[3]]),f([I[0],I[2],I[1],I[3]])],s:`Theo thứ tự: ${I.map(i=>thN(x.V[i])).join('; ')}.`}},'n'],
  ba:['VD',r=>{const x=G(r),a=x.V[0]+x.V[1],b=x.V[2]+x.V[3];if(a===b)return;const g=Math.max(a,b),k=Math.min(a,b);return{q:`${x.h}Tổng số ${x.u.replace(/^kg/,'ki-lô-gam')} của ${ten(x,0)} và ${ten(x,1)} ${a>b?'nhiều':'ít'} hơn tổng số ${x.u.replace(/^kg/,'ki-lô-gam')} của ${ten(x,2)} và ${ten(x,3)} là bao nhiêu ${x.u.replace(/^kg/,'ki-lô-gam')}?`,a:g-k,u:x.u,w:[g,k,g+k],s:`${thEQ(x.V[0],'+',x.V[1])}; ${thEQ(x.V[2],'+',x.V[3])}; ${thEU(g,'−',k,x.u)}.`}}]}};
const thVBang=(t,N,V,c)=>`<b>${t}</b>`+thTab([c[1],...N],[[`Số ${c[2]}`,...V.map(thN)]]);
/* bài toán hai bước tính dùng cho nhiều bài: M = [số bé nhất, lớn nhất, phạm vi] */
const thHaiB=(lo,hi,mx)=>{const to=hi>999,c=to?'kho':'thùng',C=to?'Kho':'Thùng',m=to?'xe':'túi',d=to?'lên':'vào';return{   /* số lớn thì dùng kho, xe thay cho thùng, túi */
  gap:['VD',r=>{const a=r.int(lo,hi),k=r.int(2,5);if(a+a*k>mx)return;const [n1,n2,v,o,u]=r.pick([['Buổi sáng','buổi chiều','cửa hàng bán được','kg gạo','kg'],['Tháng đầu','tháng sau','nhà máy làm được','sản phẩm','sản phẩm'],['Ngày thứ nhất','ngày thứ hai','đội công nhân sửa được','m đường','m']]),H=/Buổi/.test(n1)?'buổi':/Tháng/.test(n1)?'tháng':'ngày';const O=o.replace('kg gạo','ki-lô-gam gạo').replace('m đường','mét đường');
    return{...thBT(`${n1} ${v} ${thN(a)} ${o}, ${n2} ${v} gấp ${k} lần ${thLow(n1)}. Hỏi cả hai ${H} ${v} bao nhiêu ${O}?`,[[`${thCap(n2)} ${v} số ${O} là`,thEU(a,'×',k,u)],[`Cả hai ${H} ${v} số ${O} là`,thEU(a,'+',a*k,u)]],a+a*k,u,o),w:[a*k,a*(k-1),a+a*k+10]}}],
  giam:['VD',r=>{const q=r.int(lo,hi),k=r.int(2,5),a=q*k;if(a+q>mx)return;return{...thBT(`${C} thứ nhất có ${thN(a)} quyển vở. Số vở ở ${c} thứ hai bằng số vở ở ${c} thứ nhất giảm đi ${k} lần. Hỏi cả hai ${c} có bao nhiêu quyển vở?`,[[`${C} thứ hai có số quyển vở là`,thEU(a,':',k,'quyển')],[`Cả hai ${c} có số quyển vở là`,thEU(a,'+',q,'quyển')]],a+q,'quyển','quyển vở'),w:[q,a-q,a+k]}}],
  con:['VD',r=>{const a=r.int(lo,hi),k=r.int(2,6),t=a*k;if(t>mx)return;const e=r.int(Math.ceil(t/8),Math.floor(t*3/4));return{...thBT(`Có ${k} ${c}, mỗi ${c} chứa ${thN(a)} quả cam. Người ta đã bán ${thN(e)} quả cam. Hỏi còn lại bao nhiêu quả cam?`,[[`${k} ${c} có số quả cam là`,thEU(a,'×',k,'quả')],['Còn lại số quả cam là',thEU(t,'−',e,'quả')]],t-e,'quả','quả cam'),w:[t,t+e,a-k]}}],
  chia:['VD',r=>{const q=r.int(lo,hi),k=r.int(2,6),t=q*k;if(t>mx)return;const a=r.int(Math.ceil(t/4),Math.floor(t*3/4)),b=t-a;return{...thBT(`Có ${thN(a)} quả táo và ${thN(b)} quả lê xếp đều vào ${k} ${c}. Hỏi mỗi ${c} có bao nhiêu quả táo và lê?`,[['Có tất cả số quả táo và lê là',thEU(a,'+',b,'quả')],[`Mỗi ${c} có số quả táo và lê là`,thEU(t,':',k,'quả')]],q,'quả','quả táo và lê'),w:[t,q+k,q+10]}}],
  bot:['VD',r=>{const q=r.int(lo,hi),k=r.int(2,6),e=r.int(2,Math.max(9,Math.floor(lo/2))),t=q*k+e;if(t>mx)return;return{...thBT(`Một cửa hàng có ${thN(t)} kg đường. Sau khi bán ${thN(e)} kg, số đường còn lại chia đều ${d} ${k} ${m}. Hỏi mỗi ${m} có bao nhiêu ki-lô-gam đường?`,[['Sau khi bán, cửa hàng còn lại số ki-lô-gam đường là',thEU(t,'−',e,'kg')],[`Mỗi ${m} có số ki-lô-gam đường là`,thEU(q*k,':',k,'kg')]],q,'kg','kg đường'),w:[q*k,q+e,q+1]}}]}};
/* biểu thức: M(r) trả [chuỗi, giá trị, các bước, giá trị sai] */
const thBThuc=(hi,ex)=>{const D=(r)=>r.int(2,9),A=r=>r.int(Math.max(5,Math.floor(hi/20)),hi);const F=[
  r=>{const a=A(r),b=D(r),c=r.int(5,40);return[`${thN(a)} + ${b} × ${c}`,a+b*c,`${b} × ${c} = ${b*c}; ${thEQ(a,'+',b*c)}`,(a+b)*c]},
  r=>{const b=D(r),c=r.int(5,40),a=b*c+A(r);return[`${thN(a)} − ${b} × ${c}`,a-b*c,`${b} × ${c} = ${b*c}; ${thEQ(a,'−',b*c)}`,(a-b)*c]},
  r=>{const b=D(r),q=r.int(5,30),a=A(r);return[`${thN(a)} + ${b*q} : ${b}`,a+q,`${b*q} : ${b} = ${q}; ${thEQ(a,'+',q)}`,a+b*q-b]},
  r=>{const a=r.int(5,30),b=r.int(5,30),k=D(r);return[`(${a} + ${b}) × ${k}`,(a+b)*k,`${a} + ${b} = ${a+b}; ${thEQ(a+b,'×',k)}`,a+b*k]},
  r=>{const k=D(r),q=r.int(5,40),a=r.int(2,q*k-1),b=q*k-a;return[`(${a} + ${b}) : ${k}`,q,`${a} + ${b} = ${q*k}; ${q*k} : ${k} = ${q}`,q+k]},
  r=>{const b=r.int(3,20),a=b+r.int(5,40),k=D(r);return[`(${a} − ${b}) × ${k}`,(a-b)*k,`${a} − ${b} = ${a-b}; ${thEQ(a-b,'×',k)}`,Math.abs(a-b*k)]},
  r=>{const a=A(r),b=r.int(3,Math.max(4,Math.floor(a/2))),c=r.int(3,Math.max(4,Math.floor(a/2)));return[`${thN(a)} − ${thN(b)} + ${thN(c)}`,a-b+c,`${thEQ(a,'−',b)}; ${thEQ(a-b,'+',c)}`,Math.abs(a-b-c)]}];
  const S=(r,x)=>({a:x[1],w:[x[3],x[1]+10,x[1]-1],s:`${x[2]}.`,v:x[0]});return{
  nh:['TH',r=>{const x=r.pick(F.slice(0,3))(r),o=S(r,x);return{q:`Giá trị của biểu thức ${o.v} là bao nhiêu?`,...o,d:`${o.v} = #`}}],
  ng:['TH',r=>{const x=r.pick(F.slice(3,6))(r),o=S(r,x);return{q:`Giá trị của biểu thức ${o.v} là bao nhiêu?`,...o,d:`${o.v} = #`}}],
  tr:['NB',r=>{const x=F[6](r),o=S(r,x);return{q:`Tính giá trị của biểu thức: ${o.v}`,...o,d:`${o.v} = #`}}],
  tt:['NB',r=>{const [e,k]=r.pick([['36 + 8 × 5','Phép nhân'],['90 − 24 : 6','Phép chia'],['(15 + 9) × 2','Phép cộng'],['(50 − 14) : 4','Phép trừ'],['80 : 4 + 7','Phép chia'],['45 − 5 × 6','Phép nhân']]),w=['Phép cộng','Phép trừ','Phép nhân','Phép chia'].filter(x=>x!==k);return{q:`Trong biểu thức ${e}, phép tính nào thực hiện trước?`,a:k,w,s:/\(/.test(e)?`Biểu thức có dấu ngoặc thì tính trong ngoặc trước: ${thLow(k)}.`:`Biểu thức có cộng, trừ, nhân, chia thì nhân, chia trước: ${thLow(k)}.`}},'n'],
  max:['VD',r=>{const X=r.shuffle(F.slice(0,6)).slice(0,4).map(f=>f(r));if(new Set(X.map(x=>x[1])).size<4)return;const b=r.chance(.5),v=X.map(x=>x[1]),i=v.indexOf(b?Math.max(...v):Math.min(...v));return{q:`Biểu thức nào có giá trị ${b?'lớn':'bé'} nhất?`,a:X[i][0],w:X.filter((_,j)=>j!==i).map(x=>x[0]),s:X.map(x=>`${x[0]} = ${thN(x[1])}`).join('; ')+'.'}},'n'],
  bt:['VD',r=>{const a=r.int(3,9)*5,b=r.int(12,60),k=r.int(2,6);return{...thBT(`Mỗi hộp có ${a} cái bánh. Mẹ mua ${k} hộp bánh và ${b} cái bánh lẻ. Hỏi mẹ mua tất cả bao nhiêu cái bánh?`,[[`${k} hộp có số cái bánh là`,thEU(a,'×',k,'cái')],['Mẹ mua tất cả số cái bánh là',thEU(a*k,'+',b,'cái')]],a*k+b,'cái','cái bánh'),w:[a+b+k,a*k]}}],...ex}};

/* phân số thật sự (tử bé hơn mẫu), tối giản */
const thPF=(r,m,M)=>{for(;;){const b=r.int(m||2,M||9),a=r.int(1,b-1);if(thU2(a,b)===1)return[a,b]}};
const thFQ=(p,q)=>{const d=thU2(p,q);return d>1?`${thF(p,q)} = ${thFG(p,q)}`:thF(p,q)};/* kết quả kèm bước rút gọn */
/* đọc phân số */
const thDocF=(a,b)=>`${thDoc(a)} phần ${thDoc(b)}`;
/* đọc số thập phân */
const thDocD=v=>{const [a,b]=String(thRd(v)).split('.');if(!b)return thDoc(+a);const n=+b,o=b.length===1?thDoc(n):b.length===2?(b[0]==='0'?'không '+thDoc(n):thDoc(n)):(b[0]==='0'?'không trăm '+(n<10?'linh '+thDoc(n):thDoc(n)):thDoc(n));return thDoc(+a)+' phẩy '+o};
/* số thập phân ngẫu nhiên từ lo đến hi, đúng k chữ số ở phần thập phân */
const thTP=(r,lo,hi,k)=>{for(;;){const m=10**k,n=r.int(Math.ceil(lo*m),Math.floor(hi*m));if(n%10)return thRd(n/m)}};
