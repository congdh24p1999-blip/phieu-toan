/* Xuất đề đánh giá năng lực, tư duy ra dgnl/<kì>-<số>.json (đề cố định, soát được từng câu, mọi học sinh làm cùng một đề).
   Hạt giống cố định nên chạy lại cho đúng đề cũ nếu ngân hàng và khung không đổi. KHÔNG nằm trong build.sh: ngân hàng đổi thì đề đã đăng vẫn giữ nguyên.
   Chạy: node tools/xuat-dgnl.js            (xuất lại tất cả)
         node tools/xuat-dgnl.js --doc hsa-1 [toan|khoahoc]   (in một đề đã xuất ra dạng chữ để đọc soát) */
const fs=require('fs'),path=require('path'),GOC=path.resolve(__dirname,'..'),RA=path.join(GOC,'dgnl'),SRC=path.join(GOC,'src/dgnl');
const {kho}=require('./hoc-kho.js'),{soat,tho}=require('./kiem-tra-dgnl.js'),{DS}=require(path.join(SRC,'nen.js'));
const {CD,TOAN,HSA_TOAN,VACT_TOAN,TSA_TOAN,HSA_KH,KY,SO_DE}=require(path.join(SRC,'khung.js'));
/* câu của ngân hàng không hợp với đề này: {mã: lí do} */
const BO=fs.existsSync(path.join(SRC,'bo-cau.json'))?JSON.parse(fs.readFileSync(path.join(SRC,'bo-cau.json'),'utf8')):{};

const LV={NB:.25,TH:2,VD:5,VDC:3},LOAI={mot:'nlc',dien:'tln',ds:'ds',nhieu:'ds'};
const bai=(mon,g,les)=>{const n=les&&les[les.length-1],h=`${mon}-${g}/bai-${n}`;return n&&fs.existsSync(path.join(GOC,'hoc',h+'.html'))?h:''};
const hoc=h=>{const m=h&&h.match(/^(\w+-\d+)\/(\d+)$/);return m?`${m[1]}/bai-${m[2]}`:''};
const XET=/\s*(Xét tính đúng[^.:]*[.:]?|Trong các (khẳng định|phát biểu)[^.:]*[.:]?)\s*$/;
/* một câu của ngân hàng -> câu của đề; null nếu không dùng được */
function doi(t,k,r){
  const q=t.gen(r);
  if(k==='mot'){if(q.opts.length!==4||new Set(q.opts).size<4)return null;return{k,d:q.stem,p:q.opts,a:q.ans,g:q.sol}}
  if(k==='dien')return{k,d:q.stem,a:q.ans,g:q.sol,...(q.unit?{dv:q.unit}:{})};
  const v=q.items.map(x=>x.truth),n=v.filter(Boolean).length;
  if(k==='ds')return{k,d:q.stem,p:q.items.map(x=>x.text),a:v,g:q.items.map(x=>x.why)};
  if(n<1||n>3||!XET.test(q.stem))return null;
  return{k,d:q.stem.replace(XET,' Chọn tất cả phát biểu đúng.').trim(),p:q.items.map(x=>x.text),a:v.flatMap((x,i)=>x?[i]:[]),g:q.items.map(x=>x.why)}}
/* lấy một câu của ngân hàng: ít dùng ở các đề trước, không lặp nhóm dạng, không dồn vào một bài */
function rut(mon,g,ch,k,D){
  const K=kho(mon),L=Object.values(K.T[LOAI[k]]).filter(t=>t.g===g&&(ch==null||t.ch===ch)&&!t.ext&&!t.mxo&&!t.hoc&&t.role!=='geo3'&&!BO[t.id]&&(!t.lt||mon!=='toan')&&!D.ids.has(t.id)&&!D.grp.has(mon+t.grp)&&(D.les[mon+g+'-'+(t.les||[]).slice(-1)]||0)<D.toiDa);
  const sap=L.map(t=>({t,w:(D.dung[t.id]||0)*100-Math.pow(D.r.f(),1/((LV[t.lv]||1)*(t.lt?.35:1)))})).sort((a,b)=>a.w-b.w);
  for(const {t} of sap)for(let z=0;z<12;z++){
    const q=doi(t,k,new K.RNG(`${D.ma}-${t.id}-${z}`));if(!q)continue;
    if(k==='dien'&&(String(Math.abs(q.a)).length>7||!Number.isFinite(q.a)))continue;
    D.ids.add(t.id);D.grp.add(mon+t.grp);const l=mon+g+'-'+(t.les||[]).slice(-1);D.les[l]=(D.les[l]||0)+1;D.dung[t.id]=(D.dung[t.id]||0)+1;
    return{...q,c:mon==='toan'?TOAN[g][t.ch]:mon,l:g,h:bai(mon,g,t.les),id:t.id}}
  throw new Error(`${D.ma}: hết dạng ${mon} ${g} chương ${ch} ${k}`)}
/* chùm soạn riêng: ít dùng trước */
function layChum(nhom,D,so,loc){
  const L=DS.filter(c=>c.nhom===nhom&&!D.ids.has(c.ma)).map(c=>({c,w:(D.dung[c.ma]||0)*100+(D.chung[c.ma]||0)*10+D.r.f()})).sort((a,b)=>a.w-b.w);
  for(const {c} of L){const o=c.gen(new D.RNG(`${D.ma}-${c.ma}`));let q=o.q.map((x,i)=>({...x,id:c.ma+'#'+(i+1)})).filter(loc||(()=>true));if(q.length<so)continue;
    /* lần thứ hai dùng cùng một chùm trong một kì thi: ưu tiên câu chưa hỏi, giữ thứ tự */
    q=q.map((x,i)=>({x,i,w:(D.dung[x.id]||0)*10+D.r.f()})).sort((a,b)=>a.w-b.w).slice(0,so).sort((a,b)=>a.i-b.i).map(z=>z.x);
    q.forEach(x=>{D.dung[x.id]=(D.dung[x.id]||0)+1});D.ids.add(c.ma);D.dung[c.ma]=(D.dung[c.ma]||0)+1;D.chung[c.ma]=(D.chung[c.ma]||0)+1;
    return{c,nl:o.nl,q:q.map(x=>({...x,h:hoc(c.hoc)}))}}
  throw new Error(D.ma+': hết chùm '+nhom)}
const mot=q=>q.k==='mot';
/* đáp án dồn vào một chữ cái thì đổi chỗ phương án ở vài câu (không đụng câu có phương án là số xếp tăng dần) */
function deu(cau,r){const M=cau.filter(mot);for(let z=0;z<40;z++){const n=[0,1,2,3].map(i=>M.filter(q=>q.a===i).length),x=n.indexOf(Math.max(...n)),y=n.indexOf(Math.min(...n));if(n[x]-n[y]<=Math.max(2,M.length*.12))break;
  const L=M.filter(q=>q.a===x&&!q.p.every(t=>/^[−\d]/.test(tho(t))));if(!L.length)break;const q=r.pick(L);[q.p[x],q.p[y]]=[q.p[y],q.p[x]];q.a=y}}
function phan(ky,id,cau,r){const f=KY[ky].phan[id];if(cau.length!==f.so)throw new Error(`${ky} ${id}: ${cau.length}/${f.so} câu`);deu(cau,r);return{id,ten:f.ten,phut:f.phut,cau}}
function themChum(P,C,c,D){const n=D.nl.push({ten:C.c.ten,nl:C.nl})-1;P.push(...C.q.map(q=>({...q,c,n})))}
const CHUM_CD={mu:'ml',bacba:'hs',qhtt:'ds',luong:'ml',xacsuat:'tk',tragop:'ml',chop:'kg',oxyz:'td'},
  KEO_CD={'k-dothi':'hs','k-tiemcan':'hs','k-capso':'ml','k-log':'ml','k-oxyz':'td','k-tichphan':'tp','k-tohop':'tk','k-luonggiac':'lg','k-xacsuat':'tk','k-chop':'kg','k-daoham':'hs','k-parabol':'hs'};
function dung(ky,so,nho){
  const RNG=kho('toan').RNG,ma=`${ky}-${so}`,D={ma,r:new RNG(ma),RNG,ids:new Set,grp:new Set,les:{},toiDa:4,nl:[],...nho},ra=[];
  /* ---- Toán ---- */
  let T=[];
  if(ky==='tsa'){for(const s of TSA_TOAN){if(s.length===1){const C=layChum(s[0],D,1);T.push({...C.q[0],c:s[0]==='keo'?KEO_CD[C.c.ma]:'ds'})}else T.push(rut('toan',s[0],s[1],s[2],D))}
    T=D.r.shuffle(T)}
  else{
    const K=ky==='hsa'?HSA_TOAN:VACT_TOAN,M=[],N=[];for(const [g,ch,a,b] of K){for(let i=0;i<a;i++)M.push(rut('toan',g,ch,'mot',D));for(let i=0;i<b;i++)N.push(rut('toan',g,ch,'dien',D))}
    if(ky==='vact')M.push({...layChum('so-mot',D,1).q[0],c:'ds'});
    T=D.r.shuffle(M);for(let i=0;i<(ky==='hsa'?1:2);i++){const C=layChum('toan',D,3,mot);themChum(T,C,CHUM_CD[C.c.ma],D)}
    T.push(...D.r.shuffle(N))}
  ra.push(phan(ky,'toan',T,D.r));
  /* ---- Khoa học ---- */
  const S=[];D.toiDa=1;
  if(ky==='hsa')for(const [mon,n,lop] of HSA_KH){const M=[],N=[];for(const g of [10,11,12]){for(let i=0;i<lop[g][0];i++)M.push(rut(mon,g,null,'mot',D));for(let i=0;i<lop[g][1];i++)N.push(rut(mon,g,null,'dien',D))}
    const P=D.r.shuffle(M);themChum(P,layChum(mon,D,3,mot),mon,D);P.push(...N);if(P.length!==n)throw new Error(mon+' '+P.length);S.push(...P)}
  else if(ky==='vact'){for(const g of ['logic','logic','solieu','solieu','hoa','ly','sinh','xh','xh','xh'])themChum(S,layChum(g,D,3,mot),g,D)}
  else for(const g of ['ly','hoa','sinh','ly','hoa','sinh','ly','hoa'])themChum(S,layChum(g,D,5),g,D);
  ra.push(phan(ky,'khoahoc',S,D.r));
  const ten={};for(const {h} of ra.flatMap(p=>p.cau))if(h){const [,m,g,n]=h.match(/^(\w+)-(\d+)\/bai-(\d+)$/);ten[h]=`${kho(m).ten} ${g}, Bài ${n}: ${kho(m).LESSON_TITLES[g][n]}`}
  return{ma,ky,so,ten:KY[ky].ten,ngan:KY[ky].ngan,nl:D.nl,bai:ten,phan:ra}}

if(require.main===module){
  const a=process.argv.slice(2);
  if(a[0]==='--doc'){const E=JSON.parse(fs.readFileSync(path.join(RA,a[1]+'.json'),'utf8'));
    for(const p of E.phan)if(!a[2]||p.id===a[2]){console.log(`\n===== ${E.ma} ${p.ten} (${p.cau.length} câu, ${p.phut} phút)`);let n=-1;p.cau.forEach((q,i)=>{if(q.n!=null&&q.n!==n){n=q.n;console.log(`\n[${E.nl[n].ten}] ${tho(E.nl[n].nl)}`)}
      const P=(q.p||[]).map((x,j)=>(q.k==='mot'?(j===q.a?'*':''):q.k==='nhieu'?(q.a.includes(j)?'*':''):q.k==='ds'?(q.a[j]?'Đ ':'S '):'')+tho(x)+(Array.isArray(q.g)?' {'+tho(q.g[j])+'}':'')).join(' | ');
      console.log(`${i+1}. [${q.k} ${q.c} ${q.l||''} ${q.id}] ${tho(q.d)}\n   ${P}${q.k==='dien'?'= '+q.a+' '+(q.dv||''):q.k==='keo'?' => '+q.a.map(x=>tho(q.p[x])).join(' ; '):''}${Array.isArray(q.g)?'':'\n   → '+tho(q.g)}`)})}
    process.exit()}
  for(const x of fs.readdirSync(SRC))if(/^(chum|cau)-.*\.js$/.test(x))require(path.join(SRC,x));
  fs.mkdirSync(RA,{recursive:true});const chung={};
  for(const ky of Object.keys(KY)){const nho={dung:{},chung};for(let so=1;so<=SO_DE;so++){const E=dung(ky,so,nho);fs.writeFileSync(path.join(RA,E.ma+'.json'),JSON.stringify(E)+'\n');console.log(E.ma,E.phan.map(p=>p.cau.length+' câu').join(', '),(JSON.stringify(E).length/1024).toFixed(0)+' KB')}
    const L=Object.entries(nho.dung).filter(([k,v])=>!k.includes('#')&&v>2);console.log('  dạng dùng quá 2 lần:',L.map(x=>x.join('×')).join(', ')||'không')}
}
