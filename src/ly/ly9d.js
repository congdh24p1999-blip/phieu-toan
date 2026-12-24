/* ================================================================
   Vật lí 9 – Chương III. Điện: Bài 11 Điện trở. Định luật Ohm, Bài 12 Đoạn mạch nối tiếp, song song, Bài 13 Năng lượng của dòng điện và công suất điện
   Điện trở suất lấy theo bảng trong SGK. Công suất điện kí hiệu 𝒫 trong SGK, ở đây viết bằng chữ “công suất” hoặc 𝒫 khi cần công thức.
   ================================================================ */
{
const PP=I('𝒫'),R1=R_+sub(1),R2=R_+sub(2),U1=U_+sub(1),U2=U_+sub(2),I1=I_+sub(1),I2=I_+sub(2),RT=R_+sub('tđ'),S_=I('S'),LL=I('l');
const RHO=[['bạc',1.47],['đồng',1.7],['nhôm',2.8],['tungsten',5.5],['sắt',12],['nikelin',40],['manganin',43],['constantan',50],['nicrom',110]];
/* ---------------- Bài 11. Điện trở. Định luật Ohm ---------------- */
LT(11,'dt','NB','điện trở và định luật Ohm',[
  ['Điện trở của đoạn dây dẫn đặc trưng cho tính cản trở dòng điện của đoạn dây.','Điện trở của đoạn dây dẫn đặc trưng cho khả năng phát sáng của đoạn dây.','Điện trở càng lớn thì dòng điện đi qua càng khó.'],
  ['Đơn vị đo điện trở là ôm (Ω).','Đơn vị đo điện trở là ampe (A).','Ampe là đơn vị đo cường độ dòng điện.'],
  ['Cường độ dòng điện qua đoạn dây dẫn tỉ lệ thuận với hiệu điện thế giữa hai đầu đoạn dây.','Cường độ dòng điện qua đoạn dây dẫn tỉ lệ nghịch với hiệu điện thế giữa hai đầu đoạn dây.','Theo định luật Ohm: I = U/R.'],
  ['Với cùng hiệu điện thế, dây dẫn có điện trở càng lớn thì cường độ dòng điện qua nó càng nhỏ.','Với cùng hiệu điện thế, dây dẫn có điện trở càng lớn thì cường độ dòng điện qua nó càng lớn.','I tỉ lệ nghịch với R.'],
  ['Đồ thị biểu diễn sự phụ thuộc của cường độ dòng điện vào hiệu điện thế của một dây dẫn là đường thẳng đi qua gốc toạ độ.','Đồ thị biểu diễn sự phụ thuộc của cường độ dòng điện vào hiệu điện thế của một dây dẫn là đường tròn.','I tỉ lệ thuận với U.'],
  ['Với một dây dẫn nhất định ở nhiệt độ không đổi, tỉ số U/I không đổi.','Với một dây dẫn nhất định ở nhiệt độ không đổi, tỉ số U/I tăng khi U tăng.','Tỉ số U/I chính là điện trở R của dây dẫn.']]);
LT(11,'rs','TH','sự phụ thuộc của điện trở vào kích thước và vật liệu của dây dẫn',[
  ['Điện trở của đoạn dây dẫn tỉ lệ thuận với chiều dài của dây.','Điện trở của đoạn dây dẫn tỉ lệ nghịch với chiều dài của dây.','R = ρl/S.'],
  ['Điện trở của đoạn dây dẫn tỉ lệ nghịch với tiết diện của dây.','Điện trở của đoạn dây dẫn tỉ lệ thuận với tiết diện của dây.','Dây càng to thì điện trở càng nhỏ.'],
  ['Điện trở của đoạn dây dẫn phụ thuộc vào vật liệu làm dây.','Điện trở của đoạn dây dẫn không phụ thuộc vào vật liệu làm dây.','Mỗi vật liệu có điện trở suất ρ khác nhau.'],
  ['Vật liệu có điện trở suất càng nhỏ thì dẫn điện càng tốt.','Vật liệu có điện trở suất càng lớn thì dẫn điện càng tốt.','ρ nhỏ thì điện trở của dây nhỏ.'],
  ['Đơn vị của điện trở suất là ôm mét (Ωm).','Đơn vị của điện trở suất là ôm trên mét (Ω/m).','ρ = RS/l có đơn vị Ω·m²/m = Ωm.'],
  ['Hai dây đồng cùng tiết diện, dây dài hơn có điện trở lớn hơn.','Hai dây đồng cùng tiết diện, dây ngắn hơn có điện trở lớn hơn.','R tỉ lệ thuận với chiều dài.']]);
HD(11,{
  ohm:['NB','Biểu thức của định luật Ohm cho một đoạn dây dẫn là',`${I_} = ${fr(U_,R_)}.`,[`${I_} = ${fr(R_,U_)}.`,`${I_} = ${U_}${R_}.`,`${I_} = ${U_} + ${R_}.`],'Cường độ dòng điện tỉ lệ thuận với U, tỉ lệ nghịch với R.'],
  ctR:['NB','Công thức tính điện trở của một đoạn dây dẫn theo chiều dài l, tiết diện S và điện trở suất ρ là',`${R_} = ${RO}${fr(LL,S_)}.`,[`${R_} = ${RO}${fr(S_,LL)}.`,`${R_} = ${fr(LL+S_,RO)}.`,`${R_} = ${RO}${LL}${S_}.`],'R tỉ lệ thuận với l, tỉ lệ nghịch với S, phụ thuộc vật liệu (ρ).'],
  day:['TH','Dây dẫn điện trong gia đình thường có lõi bằng đồng vì đồng','có điện trở suất nhỏ, dẫn điện tốt.',['có điện trở suất lớn, toả nhiệt nhiều.','không cho dòng điện chạy qua.','có điện trở bằng không.'],'Trong các kim loại thông dụng, đồng có điện trở suất nhỏ và giá thành hợp lí.'],
  bep:['TH','Dây nung của bếp điện thường làm bằng nicrom vì nicrom','có điện trở suất lớn và chịu được nhiệt độ cao.',['có điện trở suất rất nhỏ.','là chất cách điện.','có khối lượng riêng nhỏ.'],'Điện trở suất lớn nên dây có điện trở lớn, toả nhiệt mạnh.'],
  do:['NB','Để xác định điện trở của một dây dẫn bằng vôn kế và ampe kế, cần mắc','vôn kế song song với dây dẫn, ampe kế nối tiếp với dây dẫn.',['vôn kế nối tiếp với dây dẫn, ampe kế song song với dây dẫn.','cả hai song song với dây dẫn.','cả hai nối tiếp với dây dẫn.'],'Vôn kế đo hiệu điện thế giữa hai đầu dây, ampe kế đo cường độ dòng điện qua dây.'],
  bt:['TH','Khi dịch chuyển con chạy của biến trở để tăng chiều dài phần dây có dòng điện chạy qua thì điện trở của biến trở','tăng.',['giảm.','không đổi.','bằng không.'],'R tỉ lệ thuận với chiều dài dây.']
});
const RUI=tich([1.5,3,4.5,6,9,12,15,18,20,24,30,36,220],[2,3,4,5,6,8,10,12,15,20,24,25,30,40,44,50,55,60,110]).map(([U,R])=>[U,R,U/R]).filter(x=>tk(x[2])&&x[2]>=.1&&x[2]<=8);
const RL=tich([.5,1,2,3,4,5,6,8,10,20,50,100],[.1,.2,.5,1,1.5,2,2.5,4],RHO.filter(x=>x[1]!==1.47)).map(([l,S,[t,p]])=>[l,S,t,p,p*l/S/100]);
const RLd=RL.filter(x=>tk(x[4])&&x[4]>=.1&&(x[3]>=40?x[0]<=10:x[0]>=5));
BT(11,{
  I:['NB',r=>{const [U,R,x]=r.pick(RUI);return{d:`Đặt hiệu điện thế ${so(U)} V vào hai đầu một điện trở ${R} Ω.`,h:'cường độ dòng điện qua điện trở',a:x,u:'A',w:[R/U,U*R,x*10],s:`I = U/R = ${so(U)}/${R} = ${so(x)} A.`}}],
  R:['NB',r=>{const [U,R,x]=r.pick(RUI);return{d:`Khi đặt hiệu điện thế ${so(U)} V vào hai đầu một dây dẫn thì cường độ dòng điện qua dây là ${so(x)} A.`,h:'điện trở của dây dẫn',a:R,u:'Ω',w:[U*x,x/U,R/10],s:`R = U/I = ${so(U)}/${so(x)} = ${R} Ω.`}}],
  U:['NB',r=>{const [U,R,x]=r.pick(RUI);return{d:`Dòng điện có cường độ ${so(x)} A chạy qua một điện trở ${R} Ω.`,h:'hiệu điện thế giữa hai đầu điện trở',a:U,u:'V',w:[R/x,x/R,U*2],s:`U = IR = ${so(x)}·${R} = ${so(U)} V.`}}],
  tl:['TH',r=>{const [U,I0,k]=r.pick(tich([3,4,6,9,12],[.2,.3,.4,.5,.6],[1.5,2,2.5,3,4]).filter(([U,I0,k])=>tk(I0*k,U*k)));return{d:`Khi hiệu điện thế giữa hai đầu một dây dẫn là ${U} V thì cường độ dòng điện qua dây là ${so(I0)} A. Tăng hiệu điện thế lên đến ${so(U*k)} V, điện trở của dây không đổi.`,h:'cường độ dòng điện qua dây khi đó',a:I0*k,u:'A',w:[I0/k,I0+U*(k-1)/10,I0],s:`I tỉ lệ thuận với U: U tăng ${so(k)} lần nên I tăng ${so(k)} lần, I = ${so(I0*k)} A.`}}],
  them:['VD',r=>{const [U,I0,V]=r.pick(tich([6,12,15,20],[.2,.3,.4,.5,.6,1],[2,3,5,6,8,10]).filter(([U,I0,V])=>tk(I0*V/U,U/I0)&&V<U));return{d:`Đặt hiệu điện thế ${U} V vào hai đầu dây dẫn thì cường độ dòng điện qua dây là ${so(I0)} A. Tăng hiệu điện thế thêm ${V} V.`,h:'độ tăng của cường độ dòng điện',a:I0*V/U,u:'A',w:[I0+I0*V/U,I0*U/V,I0*V],s:`R = ${U}/${so(I0)} = ${so(U/I0)} Ω; độ tăng = ${V}/${so(U/I0)} = ${so(I0*V/U)} A.`}}],
  doth:['TH',r=>{const [a,b]=r.pick([[4,.2],[6,.3],[6,.2],[8,.4],[10,.5],[12,.6],[9,.3],[6,.5],[12,.4],[5,.2]]);return{d:`Đồ thị biểu diễn sự phụ thuộc của cường độ dòng điện vào hiệu điện thế giữa hai đầu một điện trở như hình vẽ.${dtQT({xm:a*1.5,ym:b*1.5,nx:'U (V)',ny:'I (A)',L:[{p:[[0,0],[a*1.5,b*1.5]]}],diem:[[a,b,'']],giong:true,tx:[[a,so(a)]],ty:[[b,so(b)]],h:165})}`,h:'giá trị của điện trở',a:a/b,u:'Ω',w:[a*b,b/a,a/b/2],s:`Tại U = ${a} V có I = ${so(b)} A nên R = ${a}/${so(b)} = ${so(a/b)} Ω.`}}],
  rho:['VD',r=>{const [l,S,t,p,x]=r.pick(RLd);return{d:`Một đoạn dây ${t} dài ${so(l)} m, tiết diện ${so(S)} mm². Điện trở suất của ${t} là ${so(p)}·${mu(-8)} Ωm.`,h:'điện trở của đoạn dây',a:x,u:'Ω',w:[p*S/l/100,x*10,x/10],s:`S = ${so(S)}·10⁻⁶ m²; R = ρl/S = ${so(p)}·10⁻⁸·${so(l)}/(${so(S)}·10⁻⁶) = ${so(x)} Ω.`}}],
  dai:['VD',r=>{const [l,S,t,p,x]=r.pick(RLd);return{d:`Một cuộn dây ${t} có tiết diện ${so(S)} mm², điện trở ${so(x)} Ω. Điện trở suất của ${t} là ${so(p)}·${mu(-8)} Ωm.`,h:'chiều dài của dây',a:l,u:'m',w:[l*10,l/10,2*l],s:`l = RS/ρ = ${so(x)}·${so(S)}·10⁻⁶/(${so(p)}·10⁻⁸) = ${so(l)} m.`}}],
  tile:['VD',r=>{const [R,a,b]=r.pick(tich([2,4,5,6,8,10,12],[2,3,4,5],[2,4,5]).filter(([R,a,b])=>a!==b&&tk(R*a/b)));return{d:`Hai dây dẫn làm từ cùng một vật liệu. Dây thứ nhất có điện trở ${R} Ω. Dây thứ hai dài gấp ${a} lần và có tiết diện gấp ${b} lần dây thứ nhất.`,h:'điện trở của dây thứ hai',a:R*a/b,u:'Ω',w:[R*a*b,R*b/a,R*a],s:`R tỉ lệ thuận với l, tỉ lệ nghịch với S: ${R}·${a}/${b} = ${so(R*a/b)} Ω.`}}]
});
NX(11,{
  haidt:['TH',r=>{const g=r.chance(.5),[p,q]=g?[1,.5]:[.5,1];return{q:`Đồ thị biểu diễn sự phụ thuộc của cường độ dòng điện vào hiệu điện thế của hai điện trở ${R1} (đường 1) và ${R2} (đường 2) như hình vẽ. So sánh nào sau đây đúng?${dtQT({xm:10,ym:1,nx:'U (V)',ny:'I (A)',L:[{p:[[0,0],[10,p]],ten:'1',dy:4},{p:[[0,0],[10,q]],ten:'2',dy:4}],h:160})}`,a:g?`${R1} < ${R2}.`:`${R1} > ${R2}.`,w:[g?`${R1} > ${R2}.`:`${R1} < ${R2}.`,`${R1} = ${R2}.`,'Không so sánh được vì chưa biết U.'],s:'Với cùng một hiệu điện thế, đường nào ở cao hơn thì I lớn hơn, điện trở nhỏ hơn.'}}],
  vl:['NB',r=>{const L=r.shuffle(RHO).slice(0,4).sort((a,b)=>a[1]-b[1]),mn=r.chance(.5),x=mn?L[0]:L[3];return{q:`Điện trở suất của một số vật liệu: ${r.shuffle(L).map(v=>`${v[0]} ${so(v[1])}·${mu(-8)} Ωm`).join('; ')}. Vật liệu dẫn điện ${mn?'tốt':'kém'} nhất là`,a:x[0]+'.',w:L.filter(v=>v!==x).map(v=>v[0]+'.'),s:`Điện trở suất càng nhỏ thì dẫn điện càng tốt; ${x[0]} có điện trở suất ${mn?'nhỏ':'lớn'} nhất.`}}],
  bdoi:['TH',r=>{const a=r.pick([['chiều dài tăng 2 lần, tiết diện không đổi','tăng 2 lần',['giảm 2 lần','tăng 4 lần','không đổi']],['tiết diện tăng 3 lần, chiều dài không đổi','giảm 3 lần',['tăng 3 lần','giảm 9 lần','không đổi']],['chiều dài tăng 2 lần, tiết diện tăng 2 lần','không đổi',['tăng 4 lần','giảm 4 lần','tăng 2 lần']],['chiều dài tăng 2 lần, tiết diện giảm 2 lần','tăng 4 lần',['không đổi','giảm 4 lần','tăng 2 lần']]]);return{q:`Với các dây dẫn cùng vật liệu, khi ${a[0]} thì điện trở của dây`,a:a[1]+'.',w:a[2].map(x=>x+'.'),s:'R = ρl/S.'}}]
});
DB(11,{
  d1:['TH',r=>{const R=r.pick([10,15,20,25,30]),U=[3,6,9,12].slice(0,4).filter(u=>tk(u/R)&&gan(u/R*100,Math.round(u/R*100)));const V=U.length>=3?U:[3,6,9];return{d:`Kết quả đo cường độ dòng điện qua một dây dẫn ứng với các hiệu điện thế khác nhau được ghi trong bảng.${tableHTML(['U (V)',...V.map(so)],[['I (A)',...V.map(u=>so(lam(u/R,3)))]])}`,i:[
    ['Cường độ dòng điện tỉ lệ thuận với hiệu điện thế.','Cường độ dòng điện tỉ lệ nghịch với hiệu điện thế.','Tỉ số U/I không đổi trong mọi lần đo.'],
    [`Điện trở của dây dẫn là ${R} Ω.`,`Điện trở của dây dẫn là ${so(V[0]*V[0]/R)} Ω.`,`R = ${V[0]}/${so(V[0]/R)} = ${R} Ω.`],
    [`Khi hiệu điện thế là 15 V thì cường độ dòng điện là ${so(15/R)} A.`,`Khi hiệu điện thế là 15 V thì cường độ dòng điện là ${so(R/15>1&&R!==15?lam(30/R,2):2.5)} A.`,`I = 15/${R} = ${so(15/R)} A.`],
    ['Đồ thị biểu diễn sự phụ thuộc của I vào U là đường thẳng qua gốc toạ độ.','Khi tăng hiệu điện thế thì điện trở của dây dẫn tăng theo.','Điện trở không phụ thuộc vào U khi nhiệt độ không đổi.']]}},],
  d2:['VD',r=>{const [l,S,t,p,x]=r.pick(RLd.filter(x=>x[4]>=.5&&tk(2*x[4])));const U=r.pick([2,3,4]);return{d:`Một dây ${t} dài ${so(l)} m, tiết diện ${so(S)} mm², điện trở suất ${so(p)}·${mu(-8)} Ωm.`,i:[
    [`Điện trở của dây là ${so(x)} Ω.`,`Điện trở của dây là ${so(10*x)} Ω.`,`R = ρl/S = ${so(x)} Ω.`],
    [`Cắt đôi dây thì mỗi nửa có điện trở ${so(x/2)} Ω.`,`Cắt đôi dây thì mỗi nửa có điện trở ${so(2*x)} Ω.`,'Chiều dài giảm một nửa nên điện trở giảm một nửa.'],
    [`Dây cùng loại, cùng chiều dài nhưng có tiết diện gấp ${U} lần thì điện trở nhỏ hơn ${U} lần.`,`Dây cùng loại, cùng chiều dài nhưng có tiết diện gấp ${U} lần thì điện trở lớn hơn ${U} lần.`,'R tỉ lệ nghịch với S.'],
    ['Thay bằng dây bạc cùng kích thước thì điện trở nhỏ hơn.','Thay bằng dây bạc cùng kích thước thì điện trở lớn hơn.',`Điện trở suất của bạc (1,47·10⁻⁸ Ωm) nhỏ hơn của ${t}.`]]}}]
});
TA(11,{
  t1:['TH',r=>{const [U,R,x]=r.pick(RUI.filter(x=>x[0]<=24&&x[0]>=3&&tk(x[2]*2))),V=2*U;return{d:`Đặt hiệu điện thế ${so(U)} V vào hai đầu một dây dẫn thì cường độ dòng điện chạy qua dây là ${so(x)} A.`,p:[
    ['Tính điện trở của dây dẫn.',[['R = U/I',.25],[`R = ${so(U)}/${so(x)} = ${R} Ω`,.25]]],
    [`Tăng hiệu điện thế lên ${so(V)} V thì cường độ dòng điện qua dây bằng bao nhiêu? Coi điện trở không đổi.`,[['I′ = U′/R',.25],[`I′ = ${so(V)}/${R} = ${so(V/R)} A`,.25]]]]}}],
  t2:['VD',r=>{const [l,S,t,p,x,U]=r.pick(tich(RLd.filter(x=>x[3]>=40),[6,9,12,24]).map(([a,U])=>[...a,U]).filter(z=>tk(z[5]/z[4])&&z[5]/z[4]<=10));return{d:`Một dây ${t} dài ${so(l)} m, tiết diện ${so(S)} mm², điện trở suất ${so(p)}·${mu(-8)} Ωm.`,p:[
    ['Tính điện trở của dây.',[[`R = ρl/S, với S = ${so(S)}·10⁻⁶ m²`,.25],[`R = ${so(p)}·10⁻⁸·${so(l)}/(${so(S)}·10⁻⁶) = ${so(x)} Ω`,.25]]],
    [`Mắc dây vào hiệu điện thế ${U} V. Tính cường độ dòng điện qua dây.`,[['I = U/R',.25],[`I = ${U}/${so(x)} = ${so(U/x)} A`,.25]]]]}}]
});

/* ---------------- Bài 12. Đoạn mạch nối tiếp, song song ---------------- */
LT(12,'nt','NB','đoạn mạch nối tiếp',[
  ['Trong đoạn mạch nối tiếp, cường độ dòng điện có giá trị như nhau tại mọi điểm.','Trong đoạn mạch nối tiếp, cường độ dòng điện qua điện trở lớn thì lớn hơn.','I = I₁ = I₂.'],
  ['Điện trở tương đương của đoạn mạch nối tiếp bằng tổng các điện trở thành phần.','Điện trở tương đương của đoạn mạch nối tiếp nhỏ hơn mỗi điện trở thành phần.','Rtđ = R₁ + R₂.'],
  ['Hiệu điện thế giữa hai đầu đoạn mạch nối tiếp bằng tổng hiệu điện thế giữa hai đầu mỗi điện trở.','Hiệu điện thế giữa hai đầu mỗi điện trở mắc nối tiếp luôn bằng hiệu điện thế của đoạn mạch.','U = U₁ + U₂.'],
  ['Trong mạch gồm hai bóng đèn nối tiếp, một bóng bị đứt dây tóc thì bóng còn lại cũng tắt.','Trong mạch gồm hai bóng đèn nối tiếp, một bóng bị đứt dây tóc thì bóng còn lại vẫn sáng.','Mạch bị hở nên không còn dòng điện.'],
  ['Trong đoạn mạch nối tiếp, điện trở lớn hơn có hiệu điện thế giữa hai đầu lớn hơn.','Trong đoạn mạch nối tiếp, điện trở lớn hơn có hiệu điện thế giữa hai đầu nhỏ hơn.','U₁ = IR₁, U₂ = IR₂ với cùng I.'],
  ['Mắc nối tiếp thêm một điện trở thì điện trở tương đương của đoạn mạch tăng.','Mắc nối tiếp thêm một điện trở thì điện trở tương đương của đoạn mạch giảm.','Rtđ là tổng các điện trở.']]);
LT(12,'ss','NB','đoạn mạch song song',[
  ['Trong đoạn mạch song song, cường độ dòng điện mạch chính bằng tổng cường độ dòng điện trong các nhánh.','Trong đoạn mạch song song, cường độ dòng điện trong mỗi nhánh luôn bằng cường độ dòng điện mạch chính.','I = I₁ + I₂.'],
  ['Hiệu điện thế giữa hai đầu các nhánh song song bằng nhau.','Hiệu điện thế giữa hai đầu các nhánh song song luôn khác nhau.','U = U₁ = U₂.'],
  ['Điện trở tương đương của đoạn mạch song song nhỏ hơn mỗi điện trở thành phần.','Điện trở tương đương của đoạn mạch song song bằng tổng các điện trở thành phần.','1/Rtđ = 1/R₁ + 1/R₂.'],
  ['Các thiết bị điện trong gia đình thường được mắc song song.','Các thiết bị điện trong gia đình thường được mắc nối tiếp.','Mắc song song để mỗi thiết bị hoạt động độc lập và có cùng hiệu điện thế 220 V.'],
  ['Trong đoạn mạch song song, nhánh có điện trở nhỏ hơn thì cường độ dòng điện lớn hơn.','Trong đoạn mạch song song, nhánh có điện trở nhỏ hơn thì cường độ dòng điện nhỏ hơn.','I₁ = U/R₁, I₂ = U/R₂ với cùng U.'],
  ['Hai đèn mắc song song, một đèn bị hỏng thì đèn còn lại vẫn sáng.','Hai đèn mắc song song, một đèn bị hỏng thì đèn còn lại cũng tắt.','Dòng điện vẫn chạy qua nhánh còn lại.']]);
HD(12,{
  ctnt:['NB','Điện trở tương đương của đoạn mạch gồm hai điện trở R₁, R₂ mắc nối tiếp được tính bằng',`${RT} = ${R1} + ${R2}.`,[`${RT} = ${fr(R1+R2,`${R1} + ${R2}`)}.`,`${RT} = ${R1}${R2}.`,`${RT} = ${R1} ${MINUS} ${R2}.`],'Mắc nối tiếp thì cộng các điện trở.'],
  ctss:['NB','Điện trở tương đương của đoạn mạch gồm hai điện trở R₁, R₂ mắc song song thoả mãn hệ thức',`${fr(1,RT)} = ${fr(1,R1)} + ${fr(1,R2)}.`,[`${RT} = ${R1} + ${R2}.`,`${fr(1,RT)} = ${fr(1,`${R1} + ${R2}`)}.`,`${RT} = ${fr(1,R1)} + ${fr(1,R2)}.`],'Suy ra Rtđ = R₁R₂/(R₁ + R₂).'],
  tls:['TH','Đoạn mạch gồm hai điện trở R₁, R₂ mắc song song. Hệ thức nào sau đây đúng?',`${fr(I1,I2)} = ${fr(R2,R1)}.`,[`${fr(I1,I2)} = ${fr(R1,R2)}.`,`${I1} = ${I2} với mọi giá trị điện trở.`,`${fr(U1,U2)} = ${fr(R1,R2)}.`],'U = I₁R₁ = I₂R₂ nên I₁/I₂ = R₂/R₁.'],
  tln:['TH','Đoạn mạch gồm hai điện trở R₁, R₂ mắc nối tiếp. Hệ thức nào sau đây đúng?',`${fr(U1,U2)} = ${fr(R1,R2)}.`,[`${fr(U1,U2)} = ${fr(R2,R1)}.`,`${fr(I1,I2)} = ${fr(R2,R1)}.`,`${U1} = ${U2} với mọi giá trị điện trở.`],'I như nhau nên U₁/U₂ = R₁/R₂.'],
  nha:['TH','Vì sao các đồ dùng điện trong gia đình được mắc song song?','Để mỗi đồ dùng hoạt động đúng hiệu điện thế định mức và bật, tắt độc lập với nhau.',['Để dòng điện qua mọi đồ dùng có cường độ bằng nhau.','Để khi một đồ dùng hỏng thì tất cả cùng ngừng hoạt động.','Để điện trở tương đương của mạch lớn nhất.'],'Mắc song song: hiệu điện thế như nhau, các nhánh độc lập.'],
  den:['TH','Đèn trang trí gồm nhiều bóng nhỏ mắc nối tiếp. Khi một bóng bị đứt dây tóc (mạch hở) thì','tất cả các bóng đều tắt.',['chỉ bóng đó tắt.','các bóng còn lại sáng hơn.','một nửa số bóng tắt.'],'Trong mạch nối tiếp, hở một điểm thì cả mạch không có dòng điện.']
});
const SS=tich([3,4,5,6,8,10,12,15,20,24,30,36,40,60],[3,4,5,6,8,10,12,15,20,24,30,36,40,60]).filter(([a,b])=>a<b&&tk(a*b/(a+b))).map(([a,b])=>[a,b,a*b/(a+b)]);
const NT=tich([2,3,4,5,6,8,10,12,15,20,25,30],[2,3,4,5,6,8,10,12,15,20,25,30],[6,9,12,18,24,30,36]).filter(([a,b,U])=>a!==b&&tk(U/(a+b),U/(a+b)*a,U/(a+b)*b)&&U/(a+b)<=3);
const SU=tich(SS,[6,9,12,18,24,30]).map(([[a,b,x],U])=>[a,b,x,U]).filter(([a,b,x,U])=>tk(U/a,U/b,U/x)&&U/x<=8);
const mNT=(a,b,U)=>hinhMach([`R₁ = ${a} Ω`,`R₂ = ${b} Ω`],{ng:`U = ${U} V`}),mSS=(U)=>hinhMach([['R₁','R₂']],{ng:`U = ${U} V`});
BT(12,{
  rnt:['NB',r=>{const [a,b]=r.pick(NT),c=r.pick([5,10,15,20]);return{d:`Ba điện trở ${R1} = ${a} Ω, ${R2} = ${b} Ω và ${R_+sub(3)} = ${c} Ω mắc nối tiếp.`,h:'điện trở tương đương của đoạn mạch',a:a+b+c,u:'Ω',w:[a+b,1/(1/a+1/b+1/c),b+c],s:`Rtđ = ${a} + ${b} + ${c} = ${a+b+c} Ω.`}}],
  rss:['NB',r=>{const [a,b,x]=r.pick(SS);return{d:`Hai điện trở ${R1} = ${a} Ω và ${R2} = ${b} Ω mắc song song.`,h:'điện trở tương đương của đoạn mạch',a:x,u:'Ω',w:[a+b,(a+b)/2,b-a],s:`Rtđ = R₁R₂/(R₁ + R₂) = ${a}·${b}/${a+b} = ${so(x)} Ω.`}}],
  nR:['TH',r=>{const [R,n]=r.pick(tich([6,9,10,12,15,18,20,24,30,40,60],[2,3,4,5]).filter(([R,n])=>tk(R/n)));return{d:`Có ${n} điện trở giống nhau, mỗi điện trở ${R} Ω, mắc song song.`,h:'điện trở tương đương của đoạn mạch',a:R/n,u:'Ω',w:[R*n,R,R/n/2],s:`1/Rtđ = ${n}/${R} nên Rtđ = ${R}/${n} = ${so(R/n)} Ω.`}}],
  Int:['TH',r=>{const [a,b,U]=r.pick(NT);return{d:`Cho mạch điện như hình vẽ.${mNT(a,b,U)}`,h:'cường độ dòng điện trong mạch',a:U/(a+b),u:'A',w:[U/a,U/b,U*(a+b)/a/b],s:`Rtđ = ${a} + ${b} = ${a+b} Ω; I = ${U}/${a+b} = ${so(U/(a+b))} A.`}}],
  U1:['TH',r=>{const [a,b,U]=r.pick(NT),k=r.chance(.5);return{d:`Hai điện trở ${R1} = ${a} Ω, ${R2} = ${b} Ω mắc nối tiếp vào hiệu điện thế ${U} V.`,h:`hiệu điện thế giữa hai đầu điện trở ${k?R1:R2}`,a:U*(k?a:b)/(a+b),u:'V',w:[U*(k?b:a)/(a+b),U,U/2],s:`I = ${U}/(${a} + ${b}) = ${so(U/(a+b))} A; hiệu điện thế = ${so(U/(a+b))}·${k?a:b} = ${so(U*(k?a:b)/(a+b))} V.`}}],
  Iss:['TH',r=>{const [a,b,x,U]=r.pick(SU);return{d:`Hai điện trở ${R1} = ${a} Ω, ${R2} = ${b} Ω mắc song song vào hiệu điện thế ${U} V như hình vẽ.${mSS(U)}`,h:'cường độ dòng điện mạch chính',a:U/x,u:'A',w:[U/(a+b),U/a,U/b],s:`I = I₁ + I₂ = ${U}/${a} + ${U}/${b} = ${so(U/a)} + ${so(U/b)} = ${so(U/x)} A.`}}],
  R2:['VD',r=>{const [a,b,U]=r.pick(NT);return{d:`Điện trở ${R1} = ${a} Ω mắc nối tiếp với điện trở ${R2} vào hiệu điện thế ${U} V thì cường độ dòng điện trong mạch là ${so(U/(a+b))} A.`,h:`giá trị của điện trở ${R2}`,a:b,u:'Ω',w:[a+b,U/(a+b)*a,Math.abs(a+b-2*a)||2*b],s:`Rtđ = ${U}/${so(U/(a+b))} = ${a+b} Ω; R₂ = ${a+b} − ${a} = ${b} Ω.`}}],
  R2s:['VD',r=>{const [a,b,x,U]=r.pick(SU);return{d:`Hai điện trở ${R1} = ${a} Ω và ${R2} mắc song song vào hiệu điện thế ${U} V. Cường độ dòng điện mạch chính là ${so(U/x)} A.`,h:`giá trị của điện trở ${R2}`,a:b,u:'Ω',w:[x,Math.abs(a-x),U/(U/a+U/x)],s:`I₁ = ${U}/${a} = ${so(U/a)} A; I₂ = ${so(U/x)} − ${so(U/a)} = ${so(U/b)} A; R₂ = ${U}/${so(U/b)} = ${b} Ω.`}}],
  hh:['VDC',r=>{const [a,b,x,c,U]=r.pick(tich(SS.filter(x=>x[2]%1===0),[2,3,4,5,6,8,10],[6,9,12,18,24,30]).map(([[a,b,x],c,U])=>[a,b,x,c,U]).filter(([a,b,x,c,U])=>tk(U/(c+x))&&U/(c+x)<=6));return{d:`Cho mạch điện như hình vẽ, ${R1} = ${c} Ω, ${R2} = ${a} Ω, ${R_+sub(3)} = ${b} Ω, hiệu điện thế giữa hai đầu đoạn mạch là ${U} V.${hinhMach(['R₁',['R₂','R₃']],{ng:'U'})}`,h:`cường độ dòng điện qua ${R1}`,a:U/(c+x),u:'A',w:[U/(a+b+c),U/c,U/x],s:`R₂₃ = ${a}·${b}/${a+b} = ${so(x)} Ω; Rtđ = ${c} + ${so(x)} = ${so(c+x)} Ω; I = ${U}/${so(c+x)} = ${so(U/(c+x))} A.`}}]
});
NX(12,{
  hinh:['NB',r=>{const x=r.pick([[['R₁','R₂'],'R₁ nối tiếp R₂.'],[[['R₁','R₂']],'R₁ song song R₂.'],[['R₁',['R₂','R₃']],'R₁ nối tiếp với đoạn mạch gồm R₂ song song R₃.']]);const A=['R₁ nối tiếp R₂.','R₁ song song R₂.','R₁ nối tiếp với đoạn mạch gồm R₂ song song R₃.','R₁ song song với đoạn mạch gồm R₂ nối tiếp R₃.','Ba điện trở mắc nối tiếp.'];const ba=x[1]===A[2];return{q:`Các điện trở trong mạch điện ở hình vẽ được mắc như thế nào?${hinhMach(x[0],{ng:'U'})}`,a:x[1],w:ba?[A[3],A[4],'Ba điện trở mắc song song.']:[A[0]===x[1]?A[1]:A[0],'R₁ bị nối tắt.','R₂ bị nối tắt.'],s:'Mắc nối tiếp: các điện trở nối liên tiếp trên một đường; mắc song song: hai đầu các điện trở được nối chung với nhau.'}}],
  mot:['TH',r=>{const g=r.pick([['nối tiếp','tăng, cường độ dòng điện mạch chính giảm'],['song song','giảm, cường độ dòng điện mạch chính tăng']]);return{q:`Hiệu điện thế giữa hai đầu đoạn mạch không đổi. Khi mắc thêm một điện trở ${g[0]} với các điện trở đang có thì điện trở tương đương của đoạn mạch`,a:g[1]+'.',w:[g[0]==='nối tiếp'?'giảm, cường độ dòng điện mạch chính tăng.':'tăng, cường độ dòng điện mạch chính giảm.','tăng, cường độ dòng điện mạch chính tăng.','không đổi, cường độ dòng điện mạch chính không đổi.'],s:'Thêm điện trở nối tiếp làm Rtđ tăng, thêm điện trở song song làm Rtđ giảm; I = U/Rtđ.'}}],
  sosanh:['TH',r=>{const [a,b]=r.pick([[10,20],[6,12],[15,30],[5,15],[8,24]]),k=b/a,g=r.chance(.5);return{q:`Hai điện trở ${R1} = ${a} Ω và ${R2} = ${b} Ω mắc ${g?'nối tiếp':'song song'}. Kết luận nào sau đây đúng?`,a:g?`${U2} = ${k}${U1}.`:`${I1} = ${k}${I2}.`,w:g?[`${U1} = ${k}${U2}.`,`${I2} = ${k}${I1}.`,`${U1} = ${U2}.`]:[`${I2} = ${k}${I1}.`,`${U2} = ${k}${U1}.`,`${I1} = ${I2}.`],s:g?`Nối tiếp: I như nhau, U tỉ lệ thuận với R, U₂/U₁ = ${b}/${a} = ${k}.`:`Song song: U như nhau, I tỉ lệ nghịch với R, I₁/I₂ = ${b}/${a} = ${k}.`}}]
});
DB(12,{
  d1:['TH',r=>{const [a,b,U]=r.pick(NT);const J=U/(a+b);return{d:`Cho mạch điện như hình vẽ.${mNT(a,b,U)}`,i:[
    ['Hai điện trở được mắc nối tiếp.','Hai điện trở được mắc song song.','Hai điện trở nối liên tiếp trên cùng một đường dây.'],
    [`Điện trở tương đương của đoạn mạch là ${a+b} Ω.`,`Điện trở tương đương của đoạn mạch là ${so(lam(a*b/(a+b),2))} Ω.`,`Rtđ = ${a} + ${b} = ${a+b} Ω.`],
    [`Cường độ dòng điện qua ${R2} là ${so(J)} A.`,`Cường độ dòng điện qua ${R2} là ${so(2*J)} A.`,`I = ${U}/${a+b} = ${so(J)} A, như nhau tại mọi điểm.`],
    [`Hiệu điện thế giữa hai đầu ${R1} là ${so(J*a)} V.`,`Hiệu điện thế giữa hai đầu ${R1} là ${U} V.`,`U₁ = ${so(J)}·${a} = ${so(J*a)} V.`]]}}],
  d2:['TH',r=>{const [a,b,x,U]=r.pick(SU);return{d:`Hai điện trở ${R1} = ${a} Ω và ${R2} = ${b} Ω mắc như hình vẽ, hiệu điện thế ${U} V.${mSS(U)}`,i:[
    [`Hiệu điện thế giữa hai đầu mỗi điện trở là ${U} V.`,`Hiệu điện thế giữa hai đầu mỗi điện trở là ${so(U/2)} V.`,'Mắc song song: U = U₁ = U₂.'],
    [`Điện trở tương đương của đoạn mạch là ${so(x)} Ω.`,`Điện trở tương đương của đoạn mạch là ${a+b} Ω.`,`Rtđ = ${a}·${b}/${a+b} = ${so(x)} Ω.`],
    [`Cường độ dòng điện qua ${R1} lớn hơn qua ${R2}.`,`Cường độ dòng điện qua ${R1} nhỏ hơn qua ${R2}.`,`I₁ = ${so(U/a)} A, I₂ = ${so(U/b)} A.`],
    [`Cường độ dòng điện mạch chính là ${so(U/x)} A.`,`Cường độ dòng điện mạch chính là ${so(U/a)} A.`,`I = ${so(U/a)} + ${so(U/b)} = ${so(U/x)} A.`]]}}]
});
TA(12,{
  t1:['VD',r=>{const [a,b,U]=r.pick(NT);const J=U/(a+b);return{d:`Hai điện trở ${R1} = ${a} Ω và ${R2} = ${b} Ω được mắc nối tiếp vào hai điểm có hiệu điện thế ${U} V.`,p:[
    ['Tính điện trở tương đương của đoạn mạch và cường độ dòng điện trong mạch.',[[`Rtđ = ${a} + ${b} = ${a+b} Ω`,.25],[`I = ${U}/${a+b} = ${so(J)} A`,.25]]],
    ['Tính hiệu điện thế giữa hai đầu mỗi điện trở.',[[`U₁ = ${so(J)}·${a} = ${so(J*a)} V`,.25],[`U₂ = ${so(J)}·${b} = ${so(J*b)} V`,.25]]]]}}],
  t2:['VD',r=>{const [a,b,x,U]=r.pick(SU);return{d:`Hai điện trở ${R1} = ${a} Ω và ${R2} = ${b} Ω được mắc song song vào hai điểm có hiệu điện thế ${U} V.`,p:[
    ['Vẽ sơ đồ mạch điện và tính điện trở tương đương của đoạn mạch.',[[`Vẽ đúng sơ đồ hai điện trở mắc song song${mSS(U)}`,.25],[`Rtđ = ${a}·${b}/(${a} + ${b}) = ${so(x)} Ω`,.25]]],
    ['Tính cường độ dòng điện qua mỗi điện trở và qua mạch chính.',[[`I₁ = ${U}/${a} = ${so(U/a)} A; I₂ = ${U}/${b} = ${so(U/b)} A`,.25],[`I = I₁ + I₂ = ${so(U/x)} A`,.25]]]]}}]
});

/* ---------------- Bài 13. Năng lượng của dòng điện và công suất điện ---------------- */
LT(13,'nl','NB','năng lượng của dòng điện và công suất điện',[
  ['Dòng điện có năng lượng vì nó có thể thực hiện công hoặc toả nhiệt.','Dòng điện không mang năng lượng.','Dòng điện làm quay động cơ, làm nóng bàn là, làm sáng đèn.'],
  ['Năng lượng điện mà đoạn mạch tiêu thụ được tính bằng W = UIt.','Năng lượng điện mà đoạn mạch tiêu thụ được tính bằng W = UI/t.','W tỉ lệ thuận với hiệu điện thế, cường độ dòng điện và thời gian.'],
  ['Công suất điện của đoạn mạch là năng lượng điện mà đoạn mạch tiêu thụ trong một đơn vị thời gian.','Công suất điện của đoạn mạch là năng lượng điện mà đoạn mạch tiêu thụ trong suốt thời gian dùng.','Công suất bằng năng lượng chia cho thời gian.'],
  ['Kilôoát giờ (kWh) là đơn vị đo năng lượng điện.','Kilôoát giờ (kWh) là đơn vị đo công suất điện.','Đơn vị đo công suất điện là oát (W), kilôoát (kW).'],
  ['1 kWh = 3 600 000 J.'.replace('3 600 000','3&nbsp;600&nbsp;000'),'1 kWh = 3 600 J.'.replace('3 600','3&nbsp;600'),'1 kWh = 1 000 W · 3 600 s = 3,6·10⁶ J.'],
  ['Công tơ điện dùng để đo năng lượng điện tiêu thụ.','Công tơ điện dùng để đo cường độ dòng điện.','Mỗi số trên công tơ ứng với 1 kWh.']]);
LT(13,'dm','TH','số vôn và số oát ghi trên dụng cụ điện',[
  ['Số vôn ghi trên dụng cụ điện là hiệu điện thế định mức của dụng cụ đó.','Số vôn ghi trên dụng cụ điện là cường độ dòng điện định mức của dụng cụ đó.','Hiệu điện thế định mức là hiệu điện thế cần đặt vào để dụng cụ hoạt động bình thường.'],
  ['Số oát ghi trên dụng cụ điện là công suất định mức của dụng cụ đó.','Số oát ghi trên dụng cụ điện là năng lượng dụng cụ tiêu thụ trong một ngày.','Công suất định mức là công suất khi dụng cụ hoạt động bình thường.'],
  ['Dụng cụ dùng đúng hiệu điện thế định mức thì công suất tiêu thụ bằng công suất định mức.','Dụng cụ dùng ở hiệu điện thế nào thì công suất cũng bằng công suất định mức.','Công suất thay đổi khi hiệu điện thế thay đổi.'],
  ['Đặt vào bóng đèn hiệu điện thế nhỏ hơn hiệu điện thế định mức thì đèn sáng yếu hơn bình thường.','Đặt vào bóng đèn hiệu điện thế nhỏ hơn hiệu điện thế định mức thì đèn sáng mạnh hơn bình thường.','Công suất tiêu thụ nhỏ hơn công suất định mức.'],
  ['Dùng bóng đèn ở hiệu điện thế vượt quá định mức có thể làm hỏng đèn.','Dùng bóng đèn ở hiệu điện thế vượt quá định mức giúp đèn bền hơn.','Công suất vượt quá định mức, dây tóc quá nóng có thể bị đứt.'],
  ['Hai đèn cùng loại, cùng hoạt động bình thường, đèn có công suất định mức lớn hơn sáng hơn.','Hai đèn cùng loại, cùng hoạt động bình thường, đèn có công suất định mức lớn hơn sáng yếu hơn.','Công suất càng lớn đèn càng sáng.']]);
HD(13,{
  ctP:['NB','Công thức nào sau đây dùng để tính công suất điện của một đoạn mạch?',`${PP} = ${U_}${I_}.`,[`${PP} = ${fr(U_,I_)}.`,`${PP} = ${U_}${I_}${t_}.`,`${PP} = ${U_} + ${I_}.`],'Công suất điện bằng tích của hiệu điện thế và cường độ dòng điện.'],
  ctP2:['TH','Đoạn mạch chỉ có điện trở R, hiệu điện thế U, cường độ dòng điện I. Công thức nào sau đây <b>không</b> dùng để tính công suất điện của đoạn mạch?',`${PP} = ${U_}${sup(2)}${R_}.`,[`${PP} = ${U_}${I_}.`,`${PP} = ${I_}${sup(2)}${R_}.`,`${PP} = ${fr(U_+sup(2),R_)}.`],'Thay I = U/R vào UI được U²/R.'],
  dv:['NB','Đơn vị nào sau đây là đơn vị của năng lượng điện?','Kilôoát giờ (kWh).',['Kilôoát (kW).','Oát (W).','Vôn (V).'],'kW, W là đơn vị công suất; V là đơn vị hiệu điện thế.'],
  so1:['NB','Mỗi “số” trên công tơ điện ứng với lượng điện năng tiêu thụ là','1 kWh.',['1 Wh.','1 kW.','1 J.'],'Một số điện là 1 kilôoát giờ.'],
  chuy:['TH','Khi quạt điện hoạt động, năng lượng điện chủ yếu chuyển hoá thành','cơ năng và một phần nhiệt năng.',['quang năng và hoá năng.','hoá năng và một phần cơ năng.','toàn bộ thành nhiệt năng.'],'Cánh quạt quay (cơ năng), động cơ nóng lên (nhiệt năng).'],
  tkiem:['TH','Biện pháp nào sau đây giúp tiết kiệm điện năng?','Thay bóng đèn sợi đốt bằng bóng đèn LED có cùng độ sáng.',['Bật đèn cả ngày trong phòng không có người.','Để điều hoà ở nhiệt độ thấp nhất.','Mở cửa tủ lạnh thật lâu khi lấy đồ.'],'Đèn LED có công suất nhỏ hơn nhiều với cùng độ sáng.']
});
const TB=[['nồi cơm điện',700],['bàn là',1000],['ấm điện',1500],['tủ lạnh',120],['ti vi',100],['quạt điện',50],['máy tính',200],['bếp điện',1200],['máy giặt',500],['điều hoà',900],['bóng đèn LED',20]];
BT(13,{
  P:['NB',r=>{const [U,J]=r.pick(tich([6,12,24,110,220],[.2,.25,.4,.5,.8,1,1.5,2,3,4,5]).filter(([U,J])=>tk(U*J)));return{d:`Hiệu điện thế giữa hai đầu một thiết bị điện là ${U} V, cường độ dòng điện qua nó là ${so(J)} A.`,h:'công suất điện của thiết bị',a:U*J,u:'W',w:[U/J,J/U,U+J],s:`Công suất = UI = ${U}·${so(J)} = ${so(U*J)} W.`}}],
  I:['TH',r=>{const [U,P]=r.pick([[220,44],[220,55],[220,110],[220,22],[220,1100],[220,440],[220,880],[12,6],[12,3],[6,3],[6,9],[24,12],[110,55]]);return{d:`Một dụng cụ điện có ghi ${U} V – ${so(P)} W hoạt động đúng hiệu điện thế định mức.`,h:'cường độ dòng điện qua dụng cụ',a:P/U,u:'A',w:[U/P,P*U>9999?P/U*2:P*U,P/U*10],s:`I = công suất/U = ${so(P)}/${U} = ${so(P/U)} A.`}}],
  Rd:['VD',r=>{const [U,P]=r.pick([[220,100],[220,40],[220,1000],[220,1210],[220,484],[220,55],[220,110],[220,880],[12,6],[12,3],[6,3],[6,2],[24,12],[110,55]].filter(([U,P])=>tk(U*U/P)));return{d:`${P>=400?'Một bếp điện':'Một bóng đèn sợi đốt'} có ghi ${U} V – ${so(P)} W đang hoạt động bình thường.`,h:P>=400?'điện trở của bếp':'điện trở của đèn khi sáng bình thường',a:U*U/P,u:'Ω',w:[U/P,P/U,U*U/P/2],s:`Công suất = U²/R nên R = ${U}²/${so(P)} = ${so(U*U/P)} Ω.`}}],
  Wj:['TH',r=>{const [U,J,p]=r.pick(tich([6,12,24,220],[.5,1,1.5,2,5],[1,2,5,10,20]).filter(([U,J,p])=>tk(U*J*p*60/1000)));return{d:`Đoạn mạch có hiệu điện thế ${U} V, dòng điện có cường độ ${so(J)} A chạy qua trong ${p} phút.`,h:'năng lượng điện mà đoạn mạch tiêu thụ',a:U*J*p*60/1000,u:'kJ',w:[U*J*p/1000,U*J/p,U*J*p*60/1e4],s:`W = UIt = ${U}·${so(J)}·${so(p*60)} = ${so(U*J*p*60)} J = ${so(U*J*p*60/1000)} kJ.`}}],
  kwh:['TH',r=>{const [[t,P],h,n]=r.pick(tich(TB.filter(x=>x[0]!=='tủ lạnh'),[1,2,3,4,5,8,10],[1,10,20,30]).filter(([[t,P],h,n])=>tk(P*h*n/1000)&&P*h*n/1000>=.2));return{d:`Một ${t} có công suất ${so(P)} W, mỗi ngày dùng ${h} giờ.`,h:`năng lượng điện tiêu thụ trong ${n} ngày`,a:P*h*n/1000,u:'kWh',w:[P*h*n/1000*3.6,P*n/1000||1,P*h/1000*(n===1?2:1)],s:`W = ${so(P/1000)} kW · ${h*n} h = ${so(P*h*n/1000)} kWh.`}}],
  tien:['VD',r=>{const [[t,P],h,g]=r.pick(tich(TB.filter(x=>x[1]>=100&&x[0]!=='tủ lạnh'),[1,2,3,4,5],[2000,2500,3000]).filter(([[t,P],h,g])=>tk(P*h*30*g/1e6)));return{d:`Một ${t} có công suất ${so(P)} W, mỗi ngày dùng ${h} giờ. Giả sử giá điện trung bình là ${so(g)} đồng/kWh.`,h:'tiền điện phải trả cho thiết bị này trong 30 ngày (đơn vị: nghìn đồng)',nq:'Tiền điện phải trả cho thiết bị này trong 30 ngày (đơn vị: nghìn đồng) là',a:P*h*30*g/1e6,u:'',w:[P*h*g/1e6,P*30*g/1e6,P*h*30/1000],s:`W = ${so(P/1000)}·${h}·30 = ${so(P*h*30/1000)} kWh; tiền = ${so(P*h*30/1000)}·${so(g)} = ${so(P*h*30*g/1000)} đồng.`}}],
  doi:['NB',r=>{const x=r.pick([.5,1,1.5,2,2.5,5,10,.2]);return{d:`Một thiết bị tiêu thụ ${so(x)} kWh năng lượng điện. Biết 1 kWh = 3,6·${mu(6)} J.`,h:'năng lượng này tính theo megajun',a:3.6*x,u:'MJ',w:[x/3.6,36*x,1000*x>9999?x:.36*x],s:`${so(x)}·3,6·10⁶ J = ${so(3.6*x)}·10⁶ J = ${so(3.6*x)} MJ.`}}],
  Pdm:['VDC',r=>{const [U,P,V]=r.pick([[220,100,110],[220,60,110],[220,40,110],[220,1000,110],[12,6,6],[12,24,6],[24,12,12],[12,9,4],[6,9,4],[220,200,110]]),a=P*V*V/U/U;return{d:`${P>=1000?'Một bếp điện':'Một bóng đèn sợi đốt'} có ghi ${U} V – ${so(P)} W được mắc vào hiệu điện thế ${V} V. Coi điện trở của dụng cụ không đổi.`,h:'công suất tiêu thụ của dụng cụ khi đó',a,u:'W',w:[P/2===a?P*2:P/2,P,P*V/U===a?P/3:P*V/U],s:`Công suất = U²/R: hiệu điện thế giảm ${so(U/V)} lần nên công suất giảm ${so(U*U/V/V)} lần, còn ${so(a)} W.`}}]
});
NX(13,{
  nha:['TH',r=>{const L=r.shuffle(TB).slice(0,4).sort((a,b)=>b[1]-a[1]);return{q:`Các thiết bị sau dùng cùng thời gian và hoạt động đúng định mức: ${r.shuffle(L).map(x=>`${x[0]} ${so(x[1])} W`).join('; ')}. Thiết bị tiêu thụ nhiều năng lượng điện nhất là`,a:L[0][0]+'.',w:L.slice(1).map(x=>x[0]+'.'),s:`W = công suất · t; cùng thời gian thì thiết bị có công suất lớn nhất (${so(L[0][1])} W) tiêu thụ nhiều nhất.`}}],
  ghi:['NB',r=>{const [U,P,t]=r.pick([[220,60,'bóng đèn'],[220,1000,'bàn là'],[220,75,'quạt điện'],[12,24,'bóng đèn xe máy'],[220,1500,'ấm điện']]);return{q:`Trên một ${t} có ghi ${U} V – ${so(P)} W. Ý nghĩa của các số này là: khi hiệu điện thế đặt vào ${t} bằng`,a:`${U} V thì công suất tiêu thụ là ${so(P)} W.`,w:[`${U} V thì năng lượng tiêu thụ mỗi ngày là ${so(P)} J.`,`${so(P)} V thì công suất tiêu thụ là ${U} W.`,`bất kì thì công suất tiêu thụ luôn là ${so(P)} W.`],s:'Số vôn: hiệu điện thế định mức; số oát: công suất định mức.'}}],
  cto:['TH',r=>{const a=r.int(1200,4800),b=r.pick([85,120,150,180,210,95,135]);return{q:`Số chỉ công tơ điện của một gia đình đầu tháng là ${so(a)}, cuối tháng là ${so(a+b)}. Năng lượng điện gia đình đó tiêu thụ trong tháng là`,a:`${b} kWh.`,w:[`${so(a+b)} kWh.`,`${b} kW.`,`${b} J.`],s:`${so(a+b)} − ${so(a)} = ${b} số, mỗi số là 1 kWh.`}}]
});
DB(13,{
  d1:['TH',r=>{const [P,h]=r.pick([[1100,1],[880,2],[1100,2],[440,3],[660,2],[55,4]].filter(([P,h])=>tk(P/220)));const t=P>=400?'bếp điện':'quạt điện';return{d:`Một ${t} có ghi 220 V – ${so(P)} W, được dùng ở hiệu điện thế 220 V, mỗi ngày ${h} giờ.`,i:[
    [`Hiệu điện thế định mức của ${t} là 220 V.`,`Cường độ dòng điện định mức của ${t} là 220 A.`,'Số vôn ghi trên dụng cụ là hiệu điện thế định mức.'],
    [`Cường độ dòng điện qua ${t} là ${so(P/220)} A.`,`Cường độ dòng điện qua ${t} là ${so(lam(P/110,2))} A.`,`I = ${so(P)}/220 = ${so(P/220)} A.`],
    [`Mỗi ngày ${t} tiêu thụ ${so(P*h/1000)} kWh.`,`Mỗi ngày ${t} tiêu thụ ${so(P*h)} kWh.`,`${so(P/1000)} kW · ${h} h = ${so(P*h/1000)} kWh.`],
    [`Trong 30 ngày ${t} tiêu thụ ${so(P*h*30/1000)} số điện.`,`Trong 30 ngày ${t} tiêu thụ ${so(P*h*3/1000)} số điện.`,`${so(P*h/1000)}·30 = ${so(P*h*30/1000)} kWh, mỗi số là 1 kWh.`]]}}],
  d2:['VD',r=>{const [a,b,g,h]=r.pick([[60,9,3000,5],[75,11,2500,4],[100,15,2000,5],[60,10,3000,5]]);return{d:`Một gia đình thay bóng đèn sợi đốt ${a} W bằng bóng đèn LED ${b} W có cùng độ sáng, mỗi ngày dùng ${h} giờ. Giả sử giá điện là ${so(g)} đồng/kWh.`,i:[
    ['Đèn LED chuyển hoá năng lượng điện thành quang năng hiệu quả hơn đèn sợi đốt.','Đèn LED chuyển hoá phần lớn năng lượng điện thành nhiệt năng, nhiều hơn đèn sợi đốt.','Đèn sợi đốt toả nhiệt nhiều nên cần công suất lớn hơn để có cùng độ sáng.'],
    [`Trong 30 ngày, bóng đèn sợi đốt tiêu thụ ${so(a*h*30/1000)} kWh.`,`Trong 30 ngày, bóng đèn sợi đốt tiêu thụ ${so(a*h/1000)} kWh.`,`${so(a/1000)}·${h}·30 = ${so(a*h*30/1000)} kWh.`],
    [`Trong 30 ngày, dùng đèn LED tiết kiệm được ${so((a-b)*h*30/1000)} kWh.`,`Trong 30 ngày, dùng đèn LED tiết kiệm được ${so((a+b)*h*30/1000)} kWh.`,`(${a} − ${b})/1&nbsp;000·${h}·30 = ${so((a-b)*h*30/1000)} kWh.`],
    [`Số tiền tiết kiệm được trong 30 ngày là ${so((a-b)*h*30*g/1000)} đồng.`,`Số tiền tiết kiệm được trong 30 ngày là ${so((a-b)*h*g/1000)} đồng.`,`${so((a-b)*h*30/1000)}·${so(g)} = ${so((a-b)*h*30*g/1000)} đồng.`]]}}]
});
DEM(13,'dem','TH','năng lượng điện và công suất điện',[
  ['Công suất điện tính bằng tích của hiệu điện thế và cường độ dòng điện.','Công suất điện tính bằng thương của hiệu điện thế và cường độ dòng điện.','U/I là điện trở.'],
  ['Thời gian sử dụng càng dài thì năng lượng điện tiêu thụ càng nhiều.','Năng lượng điện tiêu thụ không phụ thuộc thời gian sử dụng.','W = UIt.'],
  ['Bàn là điện chuyển hoá năng lượng điện chủ yếu thành nhiệt năng.','Bàn là điện chuyển hoá năng lượng điện chủ yếu thành cơ năng.','Bàn là hoạt động nhờ tác dụng nhiệt.'],
  ['Thiết bị ghi 220 V – 1&nbsp;000 W dùng đúng định mức trong 1 giờ tiêu thụ 1 kWh.','Thiết bị ghi 220 V – 1&nbsp;000 W dùng đúng định mức trong 1 giờ tiêu thụ 220 kWh.','1 kW · 1 h = 1 kWh.'],
  ['Tắt các thiết bị khi không sử dụng giúp giảm tiền điện.','Để thiết bị ở chế độ chờ không tiêu tốn năng lượng điện.','Ở chế độ chờ thiết bị vẫn tiêu thụ điện.'],
  ['Kilôoát giờ lớn hơn jun rất nhiều lần.','Kilôoát giờ nhỏ hơn jun.','1 kWh = 3,6 triệu jun.']]);
TA(13,{
  t1:['VD',r=>{const [P,h,g]=r.pick([[1100,2,2000],[880,1,2500],[1100,1,3000],[440,5,2000],[1320,1,2500],[660,2,2500]]);return{d:`Một bếp điện có ghi 220 V – ${so(P)} W được sử dụng ở hiệu điện thế 220 V.`,p:[
    ['Tính cường độ dòng điện qua bếp và điện trở của bếp.',[[`I = ${so(P)}/220 = ${so(P/220)} A`,.25],[`R = 220/${so(P/220)} ${gan(48400/P,lam(48400/P,1))?'=':'≈'} ${so(lam(48400/P,1))} Ω`,.25]]],
    [`Mỗi ngày dùng bếp ${h} giờ. Tính tiền điện phải trả cho bếp trong 30 ngày, giả sử giá điện là ${so(g)} đồng/kWh.`,[[`W = ${so(P/1000)}·${h}·30 = ${so(P*h*30/1000)} kWh`,.25],[`Tiền điện: ${so(P*h*30/1000)}·${so(g)} = ${so(P*h*30*g/1000)} đồng`,.25]]]]}}],
  t2:['VD',r=>{const [U,P,V]=r.pick([[220,100,110],[220,40,110],[12,6,6],[12,24,6],[24,12,12]]);return{d:`Một bóng đèn sợi đốt có ghi ${U} V – ${P} W.`,p:[
    ['Nêu ý nghĩa các số ghi trên đèn và tính cường độ dòng điện qua đèn khi đèn sáng bình thường.',[[`${U} V là hiệu điện thế định mức, ${P} W là công suất định mức`,.25],[`I = ${P}/${U} ${gan(P/U,lam(P/U,2))?'=':'≈'} ${so(lam(P/U,2))} A`,.25]]],
    [`Mắc đèn vào hiệu điện thế ${V} V. Tính công suất tiêu thụ của đèn, coi điện trở của đèn không đổi.`,[[`R = ${U}²/${P} = ${so(U*U/P)} Ω`,.25],[`Công suất = ${V}²/${so(U*U/P)} = ${so(P*V*V/U/U)} W (đèn sáng yếu hơn bình thường)`,.25]]]]}}]
});
}
