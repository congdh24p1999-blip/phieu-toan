/* ================================================================
   Đề theo phạm vi bài tự chọn (trang Vật lí, Hoá học). Ghép ngay sau core3.js, xem tools/ghep-mon.js.
   Mỗi trường dạy nhanh chậm khác nhau, KHTN lại có nơi dạy song song, có nơi dạy nối tiếp, nên thầy cô chọn được “từ Bài a đến Bài b”.
   Phạm vi tự chọn là một mã kì riêng, ví dụ 11gk1@1-6: giữ tên kì, số câu, điểm, độ khó của kì gốc,
   chỉ lấy dạng câu có bài chính (les[0]) nằm trong phạm vi và chia câu theo số bài của từng nhóm bài.
   ================================================================ */
const PV_BAI={};
/* các bài có dạng câu riêng (bài ôn tập chương dùng dạng của các bài trong chương nên không có ở đây) */
function pvBai(g){return PV_BAI[g]||(PV_BAI[g]=[...new Set(['nlc','ds','tln','tl'].flatMap(k=>Object.values(T[k])).filter(t=>t.g===g).map(t=>t.les[0]))].sort((a,b)=>a-b))}
/* phạm vi mặc định của kì: [bài đầu, bài cuối] */
function pvMac(term){const b=BLUEPRINT[term],L=[...new Set(['nlc','ds','tln','tl'].flatMap(k=>Object.values(T[k])).filter(t=>t.g===b.grade&&t.hk===b.hk&&b.chapters.includes(t.ch)).map(t=>t.les[0]))];return[Math.min(...L),Math.max(...L)]}
/* mã kì theo phạm vi; phạm vi sai hoặc trùng mặc định thì trả về đúng kì gốc */
function pvTerm(term,a,b){
  a=+a;b=+b;
  const o=BLUEPRINT[term];if(!o||o.pv||o.tn)return term;
  const L=pvBai(o.grade),[x,y]=pvMac(term);if(!L.includes(a)||!L.includes(b)||a>b||(a===x&&b===y))return term;
  const k=`${term}@${a}-${b}`;if(BLUEPRINT[k])return k;
  const trong=L.filter(l=>l>=a&&l<=b),nhom={};LY_G=o.grade;trong.forEach(l=>(nhom[lNhom(l)]=nhom[lNhom(l)]||[]).push(l));
  const chapters=Object.keys(nhom).map(Number).sort((p,q)=>p-q),chName={...o.chName};
  /* tên nhóm bài ghi đúng những bài có trong đề */
  for(const c of chapters){const n=nhom[c];chName[c]=chName[c].replace(/ \(Bài [^)]*\)$/,'')+` (Bài ${n[0]}${n.length>1?' – '+n[n.length-1]:''})`}
  BLUEPRINT[k]={...o,hk:0,pv:[a,b],scope:a===b?`Bài ${a}`:`Bài ${a} – ${b}`,chapters,chName,pvW:Object.fromEntries(chapters.map(c=>[c,nhom[c].length]))};
  return k;
}
/* phạm vi ghi ở link (bk=1-6) */
const pvDoc=s=>{const m=/^(\d+)-(\d+)$/.exec(s||'');return m?[+m[1],+m[2]]:null};
const pvCo=(bp,t)=>t.les[0]>=bp.pv[0]&&t.les[0]<=bp.pv[1];
/* n câu chia cho các nhóm bài: đủ câu thì mỗi câu một nhóm, thiếu câu thì gộp các nhóm liền nhau */
function pvChia(C,w,cap,n){
  const A=C.filter(c=>cap[c]>0);if(!n)return{L:[],over:0};if(!A.length)throw new Error('phạm vi chưa có dạng câu');
  if(n>=A.length){const r=apportion(n,w,Object.fromEntries(A.map(c=>[c,cap[c]])));return{L:A.flatMap(c=>Array(r.out[c]).fill(c)),over:r.over}}
  const L=[];let i=0,W=A.reduce((s,c)=>s+w[c],0);
  for(let g=0;g<n;g++){const muc=W/(n-g),o=[A[i]];let s=w[A[i++]];
    while(A.length-i>n-g-1&&(g===n-1||s+w[A[i]]/2<=muc)){s+=w[A[i]];o.push(A[i++])}
    W-=s;L.push(o.length>1?o:o[0])}
  return{L,over:0};
}
function pvBp(base,s){
  const sk=structKey(s),ck=`${base.grade}${base.short}@${base.pv}|${sk}|${extOK()}`;if(BP_CACHE[ck])return BP_CACHE[ck];
  const C=base.chapters,w=base.pvW,warn=[],o={};
  for(const [k,n] of [['nlc',s.n1],['ds',s.n2],['tln',s.n3],['tl',s.n4]]){
    const P=poolOf(base,k),cap={};C.forEach(c=>cap[c]=new Set(P.filter(t=>t.ch===c).map(t=>t.grp)).size);
    /* câu nhiều lựa chọn luôn gắn một nhóm bài */
    const r=k==='nlc'&&n?(x=>({L:C.flatMap(c=>Array(x.out[c]||0).fill(c)),over:x.over}))(apportion(n,w,cap)):pvChia(C,w,cap,n);
    o[k]=r.L;if(r.over>0)warn.push(`${r.over} ${KIND_VI[k]} sẽ lặp lại dạng đã dùng trong cùng đề vì phạm vi hẹp (số liệu vẫn khác)`);
  }
  return BP_CACHE[ck]={...base,nlc:o.nlc,ds:o.ds,tln:o.tln,tl:o.tl.map(c=>({role:'a',chs:[].concat(c)})),tlQ:Array(s.n4).fill(1),pn:s.p1,pt:s.p3,sk:sk===DEF_SK?'':sk,struct:s,warn,note:sk===DEF_SK&&base.note?base.note:structNote(s)};
}
