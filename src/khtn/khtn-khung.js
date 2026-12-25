/* ================================================================
   Khung đề Khoa học tự nhiên 6 – 9 (ghép sau core3.js, thay cho mon-pham-vi.js của trang Lí, Hoá).
   Phạm vi đề là ba khoảng bài, viết gọn thành mã, ví dụ L1-6.H18-19.S36-38 (Lí Bài 1 – 6, Hoá Bài 18 – 19, Sinh Bài 36 – 38).
   Trường dạy song song ba phân môn (ss) là mặc định, trường dạy nối tiếp theo thứ tự sách chọn “nt”; thầy cô sửa được từng khoảng.
   Phạm vi khác mặc định là một mã kì riêng, ví dụ 9gk1@L1-10.H18-20.
   Điểm chia cho ba phân môn theo số bài trong phạm vi (bài thực hành tính nửa; đề cuối kì tính nửa các bài đã kiểm tra giữa kì).
   ================================================================ */
for(const k of ['pbnt','ql1']){delete STRUCTS[k];delete SCHOOL_MX[k]}
for(const k of Object.keys(BLUEPRINT))delete BLUEPRINT[k];
delete STRUCTS.tn;STRUCT_ORDER.splice(STRUCT_ORDER.indexOf('tn'),1);
STRUCTS.ds3={name:'16 nhiều lựa chọn + 3 đúng/sai + 3 tự luận',n1:16,p1:.25,n2:3,n3:0,p3:.5,n4:3};STRUCT_ORDER.splice(1,0,'ds3');
const DE_TEN={gk1:['Giữa học kì I','ĐỀ KIỂM TRA GIỮA HỌC KÌ I'],ck1:['Cuối học kì I','ĐỀ KIỂM TRA CUỐI HỌC KÌ I'],gk2:['Giữa học kì II','ĐỀ KIỂM TRA GIỮA HỌC KÌ II'],ck2:['Cuối học kì II','ĐỀ KIỂM TRA CUỐI HỌC KÌ II']};
/* Ranh giới các kì: tổng hợp từ đề cương, đề kiểm tra các trường đăng trên mạng (năm học 2024 – 2026), mỗi trường có thể khác vài bài */
const KH_KI={
 ss:{6:{gk1:'L1-8.H9-10.S18-24',ck1:'L1-41.H9-15.S18-30',gk2:'L42-47.H16-17.S31-35',ck2:'L42-55.H16-17.S31-39'},
  7:{gk1:'L8-11.H1-2.S21-26',ck1:'L8-14.H1-4.S21-33',gk2:'L15-17.H5-6.S34-39',ck2:'L15-20.H5-7.S34-42'},
  8:{gk1:'L13-15.H1-5.S30-33',ck1:'L13-19.H1-8.S30-37',gk2:'L20-22.H9-10.S38-43',ck2:'L20-29.H9-12.S38-47'},
  9:{gk1:'L1-6.H18-19.S36-38',ck1:'L1-10.H18-21.S36-41',gk2:'L11-12.H22-28.S42-45',ck2:'L11-17.H22-35.S42-51'}},
 nt:{6:{gk1:'L1-8.H9-10',ck1:'L1-8.H9-17.S18-29',gk2:'L40-41.S30-39',ck2:'L40-55.S30-39'},
  7:{gk1:'H1-7',ck1:'L8-17.H1-7',gk2:'L18-20.S21-31',ck2:'L18-20.S21-42'},
  8:{gk1:'H1-7',ck1:'L13-19.H1-12',gk2:'L20-29.S30-33',ck2:'L20-29.S30-47'},
  9:{gk1:'L1-10',ck1:'L1-17.H18-25',gk2:'H26-35.S36-38',ck2:'H26-35.S36-51'}}};
const KH_BAI={};
/* các bài có dạng câu; khBaiPM: các bài của một phân môn */
function pvBai(g){return KH_BAI[g]||(KH_BAI[g]=[...new Set(['nlc','ds','tln','tl'].flatMap(k=>Object.values(T[k])).filter(t=>t.g===g).map(t=>t.les[0]))].sort((a,b)=>a-b))}
const khBaiPM=(g,p)=>pvBai(g).filter(l=>khPM(g,l)===p);
/* mã phạm vi → {L:[a,b], H:…, S:…}, chỉ giữ khoảng có bài; sai thì null */
function khDoc(g,s){
  const o={};for(const x of String(s||'').split('.')){const m=/^([LHS])(\d{1,2})-(\d{1,2})$/.exec(x);if(!m||o[m[1]])return null;
    const L=khBaiPM(g,m[1]).filter(l=>l>=+m[2]&&l<=+m[3]);if(!L.length)return null;o[m[1]]=[L[0],L[L.length-1]]}
  return o;
}
const khViet=o=>['L','H','S'].filter(p=>o[p]).map(p=>`${p}${o[p][0]}-${o[p][1]}`).join('.');
const khTrong=(g,o,l)=>{const v=o[khPM(g,l)];return!!v&&l>=v[0]&&l<=v[1]};
/* “Lí Bài 1 – 8, 40 – 41; Hoá Bài 9 – 15”: sách xếp xen các phân môn nên một khoảng có thể gồm vài đoạn bài */
const khTen=(g,o)=>['L','H','S'].filter(p=>o[p]).map(p=>{const D=[];for(const l of khBaiPM(g,p).filter(l=>l>=o[p][0]&&l<=o[p][1])){const d=D[D.length-1];if(d&&d[1]===l-1)d[1]=l;else D.push([l,l])}
  return`${KH_TEN[p]} Bài ${D.map(([a,b])=>b>a?`${a} – ${b}`:a).join(', ')}`}).join('; ');
/* phạm vi ghi ở link: trả về [mã] nếu đúng dạng */
const pvDoc=s=>/^(nt|ss|[LHS]\d{1,2}-\d{1,2}(\.[LHS]\d{1,2}-\d{1,2}){0,2})$/.test(s||'')?[s]:null;
/* khung của một kì với phạm vi đã đọc; ngay: phạm vi giữa kì tương ứng (các bài đã kiểm tra) */
function khKhung(g,ki,o,rieng){
  const L=pvBai(g).filter(l=>khTrong(g,o,l)),nhom={},W={},pmW={};
  const nt=khViet(o)===khViet(khDoc(g,KH_KI.nt[g][ki])),cu=ki[0]==='c'?khDoc(g,KH_KI[nt?'nt':'ss'][g]['g'+ki.slice(1)]):null;
  for(const l of L){const c=khNhom(g,l),w=(/^Thực hành/.test(LESSON_TITLES[g][l])?.5:1)*(cu&&khTrong(g,cu,l)?.5:1);(nhom[c]=nhom[c]||[]).push(l);W[c]=(W[c]||0)+w;pmW[khPM(g,l)]=(pmW[khPM(g,l)]||0)+w}
  const chapters=Object.keys(nhom).map(Number).sort((a,b)=>a-b),chName={};
  for(const c of chapters){const n=nhom[c];chName[c]=`${KH_NHOM[g][c-1][1]} (Bài ${n[0]}${n.length>1?' – '+n[n.length-1]:''})`}
  return{grade:g,d11:true,chia:true,school:'THCS',mon:'Khoa học tự nhiên '+g,hk:0,short:DE_TEN[ki][0],title:DE_TEN[ki][1],scope:khTen(g,o),pvO:o,...(rieng?{pv:[khViet(o)]}:{}),
    chapters,chName,pvW:W,pmW,nlc:[],ds:[],tln:[],tl:[],tlQ:[1,1,1],pn:PTS.nlc,pt:PTS.tln,sk:'',
    note:'Cấu trúc tham khảo theo mẫu của Công văn 7991: 12 câu nhiều lựa chọn (3 đ), 2 câu đúng/sai (2 đ), 4 câu trả lời ngắn (2 đ), 3 câu tự luận (3 đ).'};
}
/* Mã kì của lớp 8 không có số lớp ở đầu, như các trang khác */
const khKi=(g,ki)=>g===8?ki:g+ki;
for(const g of [6,7,8,9])for(const ki of Object.keys(DE_TEN))BLUEPRINT[khKi(g,ki)]=khKhung(g,ki,khDoc(g,KH_KI.ss[g][ki]));
function pvTerm(term,s){
  const b=BLUEPRINT[term];if(!b||b.pv)return term;const g=b.grade,ki=term.slice(-3);
  const o=khDoc(g,KH_KI[s]?KH_KI[s][g][ki]:s);if(!o)return term;const ma=khViet(o);if(ma===khViet(b.pvO))return term;
  const k=`${term}@${ma}`;if(!BLUEPRINT[k])BLUEPRINT[k]=khKhung(g,ki,o,true);return k;
}
const pvCo=(bp,t)=>khTrong(bp.grade,bp.pvO,t.les[0]);
/* n câu chia cho các nhóm bài: đủ câu thì mỗi nhóm có câu, thiếu câu thì gộp các nhóm liền nhau */
function pvChia(C,w,cap,n){
  const A=C.filter(c=>cap[c]>0);if(!n)return{L:[],over:0};
  if(n>=A.length){const r=apportion(n,w,Object.fromEntries(A.map(c=>[c,cap[c]])));return{L:A.flatMap(c=>Array(r.out[c]).fill(c)),over:r.over}}
  const L=[];let i=0,W=A.reduce((s,c)=>s+w[c],0);
  for(let g=0;g<n;g++){const muc=W/(n-g),o=[A[i]];let s=w[A[i++]];
    while(A.length-i>n-g-1&&(g===n-1||s+w[A[i]]/2<=muc)){s+=w[A[i]];o.push(A[i++])}
    W-=s;L.push(o.length>1?o:o[0])}
  return{L,over:0};
}
function pvBp(base,s){
  const sk=structKey(s),ck=`khtn|${base.grade}${base.title}@${khViet(base.pvO)}|${sk}|${extOK()}`;if(BP_CACHE[ck])return BP_CACHE[ck];
  const g=base.grade,C=base.chapters,pmC=c=>khPM(g,KH_NHOM[g][c-1][0]),PM=Object.keys(base.pmW),TW=PM.reduce((a,p)=>a+base.pmW[p],0),tong=structTotal(s);
  const muc=Object.fromEntries(PM.map(p=>[p,tong*base.pmW[p]/TW])),con={...muc},warn=[],o={};
  for(const [k,n,d] of [['tl',s.n4,1],['ds',s.n2,1],['tln',s.n3,s.p3],['nlc',s.n1,s.p1]]){
    const P=poolOf(base,k),cap={},pmCap={},dem={};C.forEach(c=>cap[c]=new Set(P.filter(t=>t.ch===c).map(t=>t.grp)).size);
    const Q=PM.filter(p=>(pmCap[p]=C.reduce((a,c)=>a+(pmC(c)===p?cap[c]:0),0))>0);Q.forEach(p=>dem[p]=0);
    if(n&&!Q.length)throw new Error(`phạm vi này chưa có dạng ${KIND_VI[k]}`);
    /* từng câu giao cho phân môn đang thiếu điểm nhất; tự luận đủ câu thì phân môn nào cũng có; câu cùng loại ưu tiên rải ra các phân môn */
    for(let i=0;i<n;i++){
      let R=Q.filter(p=>dem[p]<pmCap[p]);if(!R.length)R=Q;if(k==='tl'&&n>=Q.length){const r0=R.filter(p=>!dem[p]);if(r0.length)R=r0}
      const diem=p=>con[p]-({nlc:0,tl:.3}[k]??1.5)*d*dem[p];R=[...R].sort((a,b)=>diem(b)-diem(a)||PM.indexOf(a)-PM.indexOf(b));dem[R[0]]++;con[R[0]]-=d;
    }
    let over=0;o[k]=[];
    for(const p of Q){const c=C.filter(x=>pmC(x)===p),kc=Object.fromEntries(c.map(x=>[x,cap[x]]));
      const r=k==='nlc'&&dem[p]?(x=>({L:c.flatMap(y=>Array(x.out[y]||0).fill(y)),over:x.over}))(apportion(dem[p],base.pvW,kc)):pvChia(c,base.pvW,kc,dem[p]);
      o[k].push(...r.L);over+=r.over}
    o[k].sort((a,b)=>[].concat(a)[0]-[].concat(b)[0]);
    if(over>0)warn.push(`${over} ${KIND_VI[k]} sẽ lặp lại dạng đã dùng trong cùng đề vì phạm vi hẹp (số liệu vẫn khác)`);
  }
  /* tự luận: câu khó hơn thuộc phân môn chiếm nhiều điểm hơn */
  const tl=o.tl.map(c=>({role:'a',chs:[].concat(c),lv:{}})),thu=tl.map((x,i)=>i).sort((a,b)=>muc[pmC(tl[a].chs[0])]-muc[pmC(tl[b].chs[0])]||a-b);
  for(const d of Object.keys(DIFFS11)){const L=lvTL(DIFFS11[d].tl,tl.length);thu.forEach((i,j)=>tl[i].lv[d]=L[j])}
  const pmD={};PM.forEach(p=>pmD[p]=Math.round((muc[p]-con[p])*100)/100);
  return BP_CACHE[ck]={...base,nlc:o.nlc,ds:o.ds,tln:o.tln,tl,tlQ:Array(s.n4).fill(1),pn:s.p1,pt:s.p3,pmD,sk:sk===DEF_SK?'':sk,struct:s,warn,note:sk===DEF_SK&&base.note?base.note:structNote(s)};
}
/* “Lí 5 đ, Hoá 2,25 đ, Sinh 2,75 đ” */
const khDiem=bp=>['L','H','S'].filter(p=>bp.pmD&&bp.pmD[p]!=null).map(p=>`${KH_TEN[p]} ${fmtP(bp.pmD[p])} đ`).join(', ');
