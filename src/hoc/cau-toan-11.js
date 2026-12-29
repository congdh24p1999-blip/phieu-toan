/* Dạng câu chỉ dùng ở trang bài học Toán 11: bù dạng SGK có mà ngân hàng chưa có câu chấm máy, và lời giải có số liệu cho vài dạng của ngân hàng.
   Không đăng kí vào ngân hàng chung (core.js) để đề, phiếu theo mã cũ không đổi. Chạy sau khi tải mon/toan.js, lop/11.js.
   Kiểm tra: node tools/kiem-tra-hoc.js */
{
const them=(kind,id,l,lv,gen)=>{T[kind][id]={id,g:11,hk:l<18?1:2,ch:[4,7,9,14,17,21,27,30,33].findIndex(n=>l<=n)+1,les:[l],lv,hoc:true,gen}};
const themGiai=(kind,id,f)=>{const t=T[kind][id],g=t.gen;t.themGiai=true;t.gen=r=>{const q=g(r);q.giai=f(q);return q}};
const bo=s=>String(s).replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').trim();
const Ab=Math.abs,al='α',am=MINUS,dau=n=>n<0?am:'+',ng=n=>n<0?`(${sg(n)})`:sg(n),he1=(n,s)=>(n<0?am:'')+(Ab(n)===1?'':Ab(n))+s;

/* ---- Bài 1: biết sin (cos) và khoảng của góc, tính giá trị còn lại ---- */
them('tln','h11-1-val',1,'TH',r=>{const [a,b,h]=r.pick([[3,4,5],[4,3,5],[7,24,25],[24,7,25]]),p=r.pick([1,2,3,4]),cho=r.pick(['sin','cos']),kia=cho==='sin'?'cos':'sin',s=p<3?a:-a,c=p===1||p===4?b:-b,V={sin:Q(s,h),cos:Q(c,h)},
    kh=['',`0 < ${al} < ${fr('π',2)}`,`${fr('π',2)} < ${al} < π`,`π < ${al} < ${fr('3π',2)}`,`${fr('3π',2)} < ${al} < 2π`][p],g2=Q(V[cho][0]**2,h*h>0?V[cho][1]**2:1),k2=qsub(Q(1),g2),m=r.pick([2,3,4,5]),n=r.pick([-2,-1,1,2,3]),
    tan=Q(s,c),hoiTan=r.chance(.4)&&Number.isInteger(+(100*qv(tan)).toFixed(6)),hoiT=!hoiTan&&r.chance(.5),v=hoiTan?qv(tan):hoiT?m*s/h+n*c/h:qv(V[kia]);
  const hoi=hoiTan?`tan ${al}`:hoiT?`${I('P')} = ${he1(m,`sin ${al}`)} ${dau(n)} ${he1(Ab(n),`cos ${al}`)}`:`${kia} ${al}`,am_=qv(V[kia])<0;
  return{kind:'tln',stem:`Cho ${cho} ${al} = ${qh(V[cho])} và ${kh}. Tính ${hoi} (viết kết quả dưới dạng số thập phân).`,ans:+v.toFixed(6),unit:'',sol:`${kia} α = ${qh(V[kia])}, kết quả ${fmtAns(+v.toFixed(6))}.`,
    giai:[`${kia}²α = 1 − ${cho}²α = 1 − ${qh(g2)} = ${qh(k2)}.`,`${kh} nên điểm biểu diễn của α thuộc góc phần tư ${['','I','II','III','IV'][p]}, ${kia} α ${am_?'<':'>'} 0. Do đó ${kia} α = ${qh(V[kia])}.`,
      hoiTan?`tan α = ${fr('sin α','cos α')} = ${qh(tan)} = ${fmtAns(+v.toFixed(6))}.`:hoiT?`P = ${m} · ${qv(V.sin)<0?`(${qh(V.sin)})`:qh(V.sin)} ${dau(n)} ${Ab(n)===1?'':Ab(n)+' · '}${qv(V.cos)<0?`(${qh(V.cos)})`:qh(V.cos)} = ${fmtAns(+v.toFixed(6))}.`:`Viết dưới dạng số thập phân: ${fmtAns(+v.toFixed(6))}.`],
    chk:()=>Ab(qv(V.sin)**2+qv(V.cos)**2-1)<1e-12}});

/* ---- Bài 3: a sin x + b cos x ---- */
themGiai('tln','k1-t-maxsin',q=>{const s=bo(q.stem),m=s.match(/(−?)(\d+) sin x \+ (\d+) cos x ([−+]) (\d+)/),a=(m[1]?-1:1)*m[2],b=+m[3],c=(m[4]==='−'?-1:1)*m[5],h=Math.hypot(a,b),l=/lớn nhất/.test(s);
  return[`${ng(a)}² + ${b}² = ${h*h} = ${h}². Viết ${sg(a)} sin x + ${b} cos x = ${h}(${qh(Q(a,h))} sin x + ${qh(Q(b,h))} cos x).`,`Vì (${qh(Q(a,h))})² + (${qh(Q(b,h))})² = 1 nên có góc φ với cos φ = ${qh(Q(a,h))}, sin φ = ${qh(Q(b,h))}. Theo công thức cộng, biểu thức bằng ${h} sin(x + φ).`,
    `−1 ≤ sin(x + φ) ≤ 1 nên ${h} sin(x + φ) nằm trong đoạn [−${h}; ${h}].`,`Giá trị ${l?'lớn nhất':'nhỏ nhất'} của y là ${l?h:'−'+h} ${dau(c)} ${Ab(c)} = ${sg(q.ans)}.`]});

/* ---- Bài 4: đếm nghiệm trên một đoạn ---- */
const gocCo={sin:[[-1,2],[-1,6],[0,1],[1,6],[1,2]],cos:[[1,1],[2,3],[1,2],[1,3],[0,1]]};
const ho=(fn,i,u)=>{const [n,d]=gocCo[fn][i],k2=`${I('k')}2π`,a=radH(Q(n,d)),b=radH(Q(d-n,d));
  if(i===2)return fn==='sin'?`${u} = ${I('k')}π`:`${u} = ${fr('π',2)} + ${I('k')}π`;
  if(i===0||i===4)return n===0?`${u} = ${k2}`:`${u} = ${a} + ${k2}`;
  return fn==='sin'?`${u} = ${a} + ${k2} hoặc ${u} = ${b} + ${k2}`:`${u} = ±${a} + ${k2}`};
const doc=q=>{const s=q.stem,fn=/phương trình sin/.test(s)?'sin':'cos',i=[1,3,0,4,2].find(i=>s.includes(` = ${MVALS[i][1]} trên`));return{s,fn,i,m:qv(MVALS[i][0])}};
themGiai('nlc','k1-nsol',q=>{const {s,fn,i,m}=doc(q),iv=INTERVALS.find(v=>s.includes(v.t)),L=solveTrig(fn,m,iv.lo,iv.hi).map(v=>radH(Q(Math.round(v*6/Math.PI),6)));
  return[`${fn} x = ${MVALS[i][1]} ⟺ ${ho(fn,i,'x')} (${I('k')} ∈ ℤ).`,`Cho ${I('k')} lần lượt bằng 0, ±1, … và chỉ giữ nghiệm thuộc ${iv.t}: ${L.length?`x ∈ {${L.join('; ')}}`:'không có giá trị nào'}.`,`Vậy có ${L.length} nghiệm.`]});
themGiai('tln','k1-t-nsol',q=>{const {s,fn,i,m}=doc(q),k=+bo(s).match(/(?:sin|cos) (\d)x/)[1],H=/\[0; 2π\]/.test(s)?2:1,U=solveTrig(fn,m,0,k*H*Math.PI).map(v=>Math.round(v*6/Math.PI));
  return[`Đặt ${I('u')} = ${k}x. Khi x thuộc đoạn [0; ${H===2?'2π':'π'}] thì ${I('u')} thuộc đoạn [0; ${k*H}π].`,`${fn} ${I('u')} = ${MVALS[i][1]} ⟺ ${ho(fn,i,I('u'))} (${I('k')} ∈ ℤ).`,
    U.length?`Các giá trị ${I('u')} thuộc đoạn đó: ${U.map(n=>radH(Q(n,6))).join('; ')}. Tương ứng x = ${U.map(n=>radH(Q(n,6*k))).join('; ')}.`:'Không có giá trị nào thuộc đoạn đó.',`Vậy phương trình có ${U.length} nghiệm.`]});

/* ---- Bài 5: số hạng thứ mấy ---- */
themGiai('tln','t2-which',q=>{const n0=q.ans,m=q.sol.replace(/<sup>2<\/sup>/g,'²'),t=[...q.stem.matchAll(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g)].map(z=>[bo(z[1]),bo(z[2])]),p=/[−+]/.test(t[0][0])?(t[0][0].includes('−')?-1:1)*t[0][0].match(/\d+/)[0]:0,qq=+t[0][1].match(/\+ (\d+)$/)[1],[a,b]=t[1].map(Number),c=a*qq-b*p,x2=Q(b-a*n0,a),N=I('n');
  return[`Cho ${fr(p?`${N} ${dau(p)} ${Ab(p)}`:N,`${N}² + ${qq}`)} = ${fr(a,b)}. Nhân chéo: ${b===1?'':b}${p?`(${N} ${dau(p)} ${Ab(p)})`:N} = ${a===1?`${N}² + ${qq}`:`${a}(${N}² + ${qq})`}.`,
    `Chuyển vế: ${a===1?'':a}${N}² − ${b===1?'':b}${N}${c?` ${dau(c)} ${Ab(c)}`:''} = 0.`,
    qeq(x2,Q(n0))?`Phương trình có nghiệm kép ${N} = ${n0}.`:`Phương trình có hai nghiệm ${N} = ${n0} và ${N} = ${qh(x2)}. Vì ${N} nguyên dương nên chọn ${N} = ${n0}.`,`Đó là số hạng thứ ${n0}.`]});

/* ---- Bài 7: số hạng tổng quát của cấp số nhân ---- */
themGiai('nlc','k11z-7-un',q=>[`Số hạng tổng quát của cấp số nhân: ${I('u')}${sub(I('n'))} = ${I('u')}₁·${I('q')}${sup(I('n')+' − 1')}.`,`Thay ${bo(q.stem).match(/u₁ = −?\d+/)[0]}, ${bo(q.stem).match(/q = −?\d+/)[0]}: ${q.opts?q.opts[q.ans]:q.correct}. Chú ý số mũ là n − 1 và q âm phải đặt trong ngoặc.`]);

/* ---- Bài 16: giới hạn của đa thức ---- */
themGiai('nlc','k5-x-poly',q=>{const s=q.stem.replace(/<sup>2<\/sup>/g,'²'),t=bo(s),x0=+t.match(/x\s*→\s*(−?\d+)/)[1].replace('−','-'),bt=t.match(/\((.*)\) bằng/)[1],X=ng(x0),th=bt.replace(/(\d)x²/g,`$1 · ${X}²`).replace(/x²/g,X+'²').replace(/(\d)x/g,`$1 · ${X}`).replace(/x/g,X);
  return['Đa thức là tổng của các tích nên dùng được quy tắc giới hạn của tổng, hiệu, tích.',`Thay x = ${sg(x0)} vào biểu thức: ${th} = ${bo(q.opts?q.opts[q.ans]:q.correct)}.`]});

/* ---- Bài 19: tính chất cơ bản của lôgarit ---- */
themGiai('nlc','m11-6-log-basic',q=>{const v=bo(q.opts?q.opts[q.ans]:q.correct),s=q.stem;
  if(/của ln/.test(s))return[`ln là lôgarit cơ số ${I('e')}. ln ${I('e')}<sup>${v}</sup> là số mũ phải đặt lên ${I('e')} để được ${I('e')}<sup>${v}</sup>.`,`Số mũ đó chính là ${v}.`];
  const a=s.match(/của (\d+)/)[1];return[`log<sub>${a}</sub> ${v} là số mũ phải đặt lên ${a} để được ${v}.`,`Vậy đặt đúng số mũ đó lên ${a} thì được ${v}: ${s.match(/của (.*?) bằng$/)[1]} = ${v}.`]});

/* ---- Bài 32: đạo hàm hàm hợp ---- */
themGiai('nlc','m11-9-trig',q=>{const s=q.stem,U=I('u'),fn=(s.match(/= (sin|cos|tan|ln)\(/)||[0,'exp'])[1],a=q.sol.match(/′ = (−?\d+)\. Do đó/)[1],arg=fn==='exp'?s.match(/<sup>(.*)<\/sup>/)[1]:s.match(/= (?:sin|cos|tan|ln)\((.*)\) là/)[1],
    c2=`cos²${U}`,ct={sin:`(sin ${U})′ = ${U}′ cos ${U}`,cos:`(cos ${U})′ = −${U}′ sin ${U}`,tan:`(tan ${U})′ = ${fr(`${U}′`,c2)}`,ln:`(ln ${U})′ = ${fr(`${U}′`,U)}`,exp:`(${I('e')}${sup(U)})′ = ${U}′${I('e')}${sup(U)}`}[fn];
  return[`Đặt ${U} = ${arg} thì ${U}′ = ${a}.`,`Công thức đạo hàm hàm hợp: ${ct}.`,`Thay vào: ${(q.opts?q.opts[q.ans]:q.correct)}`]});
}
