/* ================================================================
   Vật lí 8 – Chương III (tiếp): Bài 15 Áp suất trên một bề mặt, Bài 16 Áp suất chất lỏng. Áp suất khí quyển, Bài 17 Lực đẩy Archimedes
   Công thức p = dh không có trong SGK Khoa học tự nhiên 8 nên câu nào dùng đều cho sẵn trong đề.
   ================================================================ */
{
const p_=I('p'),S_=I('S'),FA=LF+sub('A'),M2=`m${sup(2)}`,CM2=`cm${sup(2)}`,CM3=`cm${sup(3)}`,M3=`m${sup(3)}`,NM3=`N/m${sup(3)}`,KGM=`kg/m${sup(3)}`;
/* ---------------- Bài 15. Áp suất trên một bề mặt ---------------- */
LT(15,'al','NB','áp lực và áp suất',[
  ['Áp lực là lực ép có phương vuông góc với mặt bị ép.','Áp lực là lực ép có phương song song với mặt bị ép.','Theo định nghĩa, áp lực vuông góc với mặt bị ép.'],
  ['Áp suất được tính bằng độ lớn của áp lực trên một đơn vị diện tích bị ép.','Áp suất được tính bằng tích của áp lực và diện tích bị ép.','p = F/S.'],
  [`1 Pa = 1 N/${M2}.`,`1 Pa = 1 N·${M2}.`,'Áp suất bằng lực chia cho diện tích.'],
  ['Cùng một áp lực, diện tích bị ép càng nhỏ thì áp suất càng lớn.','Cùng một áp lực, diện tích bị ép càng nhỏ thì áp suất càng nhỏ.','p tỉ lệ nghịch với S.'],
  ['Cùng một diện tích bị ép, áp lực càng lớn thì áp suất càng lớn.','Cùng một diện tích bị ép, áp lực càng lớn thì áp suất càng nhỏ.','p tỉ lệ thuận với F.'],
  ['Milimét thuỷ ngân (mmHg) là một đơn vị đo áp suất.','Niutơn (N) là một đơn vị đo áp suất.','Niutơn là đơn vị đo lực.']]);
LT(15,'td','TH','cách làm tăng, giảm áp suất',[
  ['Mũi đinh được làm nhọn để tăng áp suất lên mặt bị ép.','Mũi đinh được làm nhọn để giảm áp suất lên mặt bị ép.','Diện tích bị ép nhỏ nên áp suất lớn, đinh dễ xuyên vào gỗ.'],
  ['Lưỡi dao được mài mỏng để tăng áp suất khi cắt.','Lưỡi dao được mài mỏng để tăng diện tích bị ép.','Mài mỏng làm diện tích bị ép giảm, áp suất tăng.'],
  ['Xe tăng có bản xích rộng để giảm áp suất lên mặt đất.','Xe tăng có bản xích rộng để tăng áp suất lên mặt đất.','Diện tích tiếp xúc lớn làm áp suất nhỏ, xe không bị lún.'],
  ['Lót ván lên chỗ đất mềm giúp xe không bị lún vì áp suất lên mặt đất giảm.','Lót ván lên chỗ đất mềm giúp xe không bị lún vì trọng lượng của xe giảm.','Ván làm tăng diện tích bị ép; trọng lượng xe không đổi.'],
  ['Móng nhà được xây rộng hơn tường để giảm áp suất lên nền đất.','Móng nhà được xây rộng hơn tường để tăng áp suất lên nền đất.','Diện tích bị ép lớn thì áp suất nhỏ, nhà ít bị lún.'],
  ['Quai cặp sách bản rộng giúp vai đỡ đau vì áp suất lên vai nhỏ hơn.','Quai cặp sách bản rộng giúp vai đỡ đau vì áp lực lên vai bằng 0.','Áp lực vẫn như cũ nhưng diện tích bị ép lớn hơn.']]);
HD(15,{
  ct:['NB','Công thức tính áp suất là',`${p_} = ${fr(LF,S_)}.`,[`${p_} = ${fr(S_,LF)}.`,`${p_} = ${LF}${S_}.`,`${p_} = ${LF} + ${S_}.`],'Áp suất bằng áp lực chia cho diện tích bị ép.'],
  dv:['NB','Đơn vị nào sau đây <b>không</b> phải là đơn vị đo áp suất?','N·m.',['Pa.','atm.','mmHg.'],'Pa, atm, mmHg, bar đều là đơn vị đo áp suất.'],
  luc:['TH','Lực nào sau đây là áp lực?','Lực của thùng hàng tác dụng lên mặt sàn nằm ngang.',['Lực của người kéo sợi dây.','Lực ma sát giữa thùng hàng và mặt sàn khi kéo.','Lực của sợi dây kéo thùng hàng theo phương ngang.'],'Áp lực có phương vuông góc với mặt bị ép.'],
  dem:['TH','Một em bé đứng trên đệm lại làm đệm lún sâu hơn một người lớn nằm trên đệm đó vì','diện tích tiếp xúc nhỏ nên áp suất của em bé lên đệm lớn hơn.',['trọng lượng của em bé lớn hơn của người lớn.','áp lực của em bé lên đệm lớn hơn.','diện tích tiếp xúc của em bé với đệm lớn hơn.'],'Độ lún phụ thuộc vào áp suất, không chỉ phụ thuộc vào trọng lượng.'],
  mot:['TH','Tư thế nào sau đây của cùng một người gây ra áp suất lớn nhất lên mặt sàn?','Đứng co một chân.',['Đứng cả hai chân.','Nằm trên sàn.','Ngồi bệt trên sàn.'],'Áp lực như nhau, đứng một chân có diện tích bị ép nhỏ nhất.'],
  tang:['TH','Muốn tăng áp suất lên mặt bị ép, có thể','tăng áp lực và giảm diện tích bị ép.',['giảm áp lực và tăng diện tích bị ép.','giảm áp lực, giữ nguyên diện tích bị ép.','giữ nguyên áp lực, tăng diện tích bị ép.'],'p = F/S: F tăng hoặc S giảm thì p tăng.'],
  ong:['TH','Ống hút cắm vào hộp sữa có một đầu vát nhọn để','tăng áp suất, dễ chọc thủng lớp màng trên hộp.',['giảm áp suất, tránh làm vỡ hộp.','sữa chảy ra nhanh hơn.','giảm lực ma sát với tay người cầm.'],'Đầu nhọn có diện tích bị ép nhỏ nên áp suất lớn.'],
  tuyet:['TH','Người đi trên tuyết thường dùng ván trượt hoặc giày có đế rộng để','giảm áp suất lên mặt tuyết, tránh bị lún.',['tăng áp suất lên mặt tuyết.','giảm trọng lượng của cơ thể.','tăng áp lực lên mặt tuyết.'],'Diện tích tiếp xúc tăng nên áp suất giảm.']
});
const AP=tich([10,20,50,100,200,300,400,500,600,800],[.01,.02,.04,.05,.1,.2,.25,.4,.5]).map(([F,S])=>[F,S,F/S]).filter(x=>tk(x[2])&&x[2]>=50);
const APc=tich([5,10,20,30,40,50,60,100],[2,4,5,10,20,25,50,100]).map(([F,s])=>[F,s,F*10000/s]).filter(x=>x[2]<=9999&&tk(x[2]));
BT(15,{
  p:['NB',r=>{const [F,S,p]=r.pick(AP);return{d:`Một vật tác dụng áp lực ${F} N lên mặt bị ép có diện tích ${so(S)} ${M2}.`,h:'áp suất tác dụng lên mặt bị ép',a:p,u:'Pa',w:[F*S,p/10,p*2],s:`p = F/S = ${F}/${so(S)} = ${so(p)} Pa.`}}],
  F:['NB',r=>{const [F,S,p]=r.pick(AP);return{d:`Áp suất tác dụng lên một mặt bị ép là ${so(p)} Pa, diện tích bị ép là ${so(S)} ${M2}.`,h:'độ lớn của áp lực',a:F,u:'N',w:[F*10,F/10,F*2],s:`F = pS = ${so(p)}·${so(S)} = ${F} N.`}}],
  S:['TH',r=>{const [F,S,p]=r.pick(AP);return{d:`Một áp lực ${F} N gây ra áp suất ${so(p)} Pa.`,h:'diện tích bị ép',a:S,u:M2,w:[p/F,S*10,S*2],s:`S = F/p = ${F}/${so(p)} = ${so(S)} m².`}}],
  cm:['TH',r=>{const [F,s,p]=r.pick(APc);return{d:`Một vật tác dụng áp lực ${F} N lên diện tích ${s} ${CM2}.`,h:'áp suất tác dụng lên mặt bị ép',a:p,u:'Pa',w:[F/s,p/100,p/10],s:`S = ${s} cm² = ${so(s/1e4)} m²; p = ${F}/${so(s/1e4)} = ${so(p)} Pa.`}}],
  xe:['TH',r=>{const [P,S]=r.pick(tich([200,250,300,350,400,450],[1,1.25,1.5,2,2.5]).filter(([P,S])=>tk(P/S)));return{d:`Một xe tăng có trọng lượng ${P} kN đứng yên trên mặt đường nằm ngang. Diện tích tiếp xúc của các bản xích với mặt đường là ${so(S)} ${M2}.`,h:'áp suất của xe tác dụng lên mặt đường',a:P/S,u:'kPa',w:[P*S,P/S/10,2*P/S],s:`Áp lực bằng trọng lượng của xe: p = ${P} 000/${so(S)} = ${so(P/S*1000)} Pa = ${so(P/S)} kPa.`}}],
  nguoi:['VD',r=>{const [m,s,ch]=r.pick(tich([40,45,48,50,54,60],[100,120,125,150,160,180,200],[1,2]).filter(([m,s,c])=>tk(m*10/(s*c)*10)));const p=m*10/(s*ch)*10;return{d:`Một người có khối lượng ${m} kg đứng yên trên sàn bằng ${ch===1?'một chân':'cả hai chân'}. Diện tích tiếp xúc của mỗi bàn chân với sàn là ${s} ${CM2}. Trọng lượng P = 10m.`,h:'áp suất của người lên mặt sàn',a:p,u:'kPa',w:[p/10,ch===2?p*2:p/2,p*1.5],s:`F = P = ${m*10} N; S = ${s*ch} cm² = ${so(s*ch/1e4)} m²; p = ${m*10}/${so(s*ch/1e4)} = ${so(p*1000)} Pa = ${so(p)} kPa.`}}],
  ban:['VD',r=>{const [m,s]=r.pick(tich([4,8,10,12,16,20],[4,5,8,10,16,20,25]).filter(([m,s])=>tk(m*10/(4*s)*10)));const p=m*100/(4*s);return{d:`Một cái bàn có khối lượng ${m} kg, bốn chân, đặt trên sàn nằm ngang. Diện tích tiếp xúc của mỗi chân bàn với sàn là ${s} ${CM2}. Trọng lượng P = 10m.`,h:'áp suất của bàn lên mặt sàn',a:p,u:'kPa',w:[4*p,p/10,p/4],s:`P = ${m*10} N; S = 4·${s} = ${4*s} cm² = ${so(4*s/1e4)} m²; p = ${so(p*1000)} Pa = ${so(p)} kPa.`}}],
  hop:['VD',r=>{const [a,b,c]=r.pick([[20,10,5],[25,20,10],[40,20,10],[30,20,10],[50,20,10],[20,10,4]]),D=r.pick([800,2000,2500,2600]),p=D*10*a/100;return{d:`Một viên gạch đặc hình hộp chữ nhật kích thước ${a} cm × ${b} cm × ${c} cm, khối lượng riêng ${so(D)} ${KGM}, đặt trên mặt bàn nằm ngang sao cho áp suất lên bàn lớn nhất. Trọng lượng P = 10m.`,h:'áp suất lớn nhất đó',a:p/1000,u:'kPa',w:[D*10*c/1e5,D*10*b/1e5,p/100],s:`P = 10·${so(D)}·${so(a*b*c/1e6)} = ${so(D*a*b*c/1e5)} N; áp suất lớn nhất khi mặt bị ép nhỏ nhất: S = ${b}·${c} = ${b*c} cm² = ${so(b*c/1e4)} m²; p = ${so(p)} Pa = ${so(p/1000)} kPa.`}}],
  them:['VDC',r=>{const [P,S,k]=r.pick(tich([200,300,400,600],[.02,.04,.05],[2,4,5]).filter(([P,S,k])=>tk(S*k-S)&&tk(P/S/1000,P/S/k/1000)));return{d:`Một thùng hàng có trọng lượng ${P} N, diện tích đáy ${so(S)} ${M2}, đặt trên nền đất mềm. Nền đất chỉ chịu được áp suất tối đa ${so(P/S/k/1000)} kPa nên phải lót một tấm ván cứng (bỏ qua trọng lượng ván) dưới thùng.`,h:'diện tích nhỏ nhất của tấm ván',a:S*k,u:M2,w:[S*k-S,S,S*k*2],s:`S = F/p = ${P}/${so(P/S/k)} = ${so(S*k)} m².`}}]
});
NX(15,{
  ss:['TH',r=>{const L=r.shuffle([[30,60],[60,30],[90,20]]),n=['A','B','C'],k=r.chance(.5),S=L.map((x,i)=>[x[0],n[i]]).sort((a,b)=>a[0]-b[0]),x=k?S[0]:S[2];return{q:`Ba khối sắt giống hệt nhau được đặt trên mặt bàn theo ba cách như hình vẽ. Khối nào gây ra áp suất ${k?'lớn':'nhỏ'} nhất lên mặt bàn?${hinhHop(L.map((y,i)=>[y[0],y[1],n[i]]))}`,a:`Khối ${x[1]}.`,w:[...n.filter(y=>y!==x[1]).map(y=>`Khối ${y}.`),'Áp suất do ba khối gây ra bằng nhau.'],s:`Áp lực như nhau (bằng trọng lượng), khối ${x[1]} có diện tích tiếp xúc ${k?'nhỏ':'lớn'} nhất nên áp suất ${k?'lớn':'nhỏ'} nhất.`}}],
  tl:['TH',r=>{const a=r.pick([2,3,4]),b=r.pick([2,3,4]),k=r.pick([0,1,2]);return k===0?{q:`Giữ nguyên áp lực, tăng diện tích bị ép lên ${a} lần thì áp suất`,a:`giảm ${a} lần.`,w:[`tăng ${a} lần.`,`giảm ${a*a} lần.`,'không đổi.'],s:'p = F/S: p tỉ lệ nghịch với S.'}:k===1?{q:`Tăng áp lực lên ${a} lần và giảm diện tích bị ép đi ${b} lần thì áp suất`,a:`tăng ${a*b} lần.`,w:[`giảm ${a*b} lần.`,`tăng ${a+b===a*b?a*b*2:a+b} lần.`,'không đổi.'],s:`p = F/S: F tăng ${a} lần, S giảm ${b} lần nên p tăng ${a}·${b} = ${a*b} lần.`}:{q:`Tăng cả áp lực và diện tích bị ép lên ${a} lần thì áp suất`,a:'không đổi.',w:[`tăng ${a} lần.`,`giảm ${a} lần.`,`tăng ${a*a} lần.`],s:'p = F/S: tử số và mẫu số cùng tăng như nhau.'}}],
  doi:['TH',r=>{const k=r.pick([[`${so(r.pick([2,3,5,8]))} bar`,0]]),n=+k[0].split(' ')[0];return{q:`Biết 1 bar = ${mu(5)} Pa. Áp suất ${n} bar bằng`,a:`${n}·${mu(5)} Pa.`,w:[`${n}·${mu(3)} Pa.`,`${n}·${mu(4)} Pa.`,`${n}·${mu(6)} Pa.`],s:`${n} bar = ${n}·10⁵ Pa.`}}]
});
DB(15,{
  d1:['TH',r=>{const [P,S]=r.pick([[350000,1.75],[300000,1.5],[250000,1.25],[400000,2],[360000,1.8]]),Q=r.pick([20000,24000,30000]);return{d:`Một xe tăng trọng lượng ${so(P)} N có diện tích tiếp xúc của bản xích với mặt đường là ${so(S)} ${M2}. Một ô tô trọng lượng ${so(Q)} N có tổng diện tích tiếp xúc của các bánh xe với mặt đường là 0,025 ${M2}. Mặt đường nằm ngang.`,i:[
    ['Áp lực của xe tăng lên mặt đường bằng trọng lượng của xe tăng.','Áp lực của xe tăng lên mặt đường nhỏ hơn trọng lượng của xe tăng.','Mặt đường nằm ngang nên áp lực có độ lớn bằng trọng lượng.'],
    [`Áp suất của xe tăng lên mặt đường là ${so(P/S)} Pa.`,`Áp suất của xe tăng lên mặt đường là ${so(P*S)} Pa.`,`p = ${so(P)}/${so(S)} = ${so(P/S)} Pa.`],
    [`Áp suất của ô tô lên mặt đường là ${so(Q/.025)} Pa.`,`Áp suất của ô tô lên mặt đường là ${so(Q*.025)} Pa.`,`p = ${so(Q)}/0,025 = ${so(Q/.025)} Pa.`],
    ['Trên đất mềm, ô tô dễ bị lún hơn xe tăng.','Trên đất mềm, xe tăng dễ bị lún hơn ô tô vì xe tăng nặng hơn.','Áp suất của ô tô lớn hơn nên dễ lún hơn.']]}}],
  d2:['VD',r=>{const m=r.pick([40,45,50,60]),s=r.pick([125,150,200]),p2=m*10/(2*s)*1e4;return{d:`Một học sinh khối lượng ${m} kg đứng trên sàn bằng hai chân, diện tích tiếp xúc của mỗi bàn chân với sàn là ${s} ${CM2}. Trọng lượng P = 10m.`,i:[
    [`Áp lực của học sinh lên sàn là ${m*10} N.`,`Áp lực của học sinh lên sàn là ${m} N.`,`F = P = 10·${m} = ${m*10} N.`],
    [`Tổng diện tích bị ép là ${so(2*s/1e4)} ${M2}.`,`Tổng diện tích bị ép là ${so(2*s/100)} ${M2}.`,`2·${s} = ${2*s} cm² = ${so(2*s/1e4)} m².`],
    ['Khi co một chân, áp suất lên sàn tăng gấp đôi.','Khi co một chân, áp suất lên sàn giảm một nửa.','Áp lực không đổi, diện tích bị ép giảm một nửa.'],
    ['Khi đeo thêm cặp sách, áp suất lên sàn tăng.','Khi đeo thêm cặp sách, áp suất lên sàn không đổi.','Áp lực tăng, diện tích không đổi.']]}}],
  d3:['TH',()=>({d:'Đặt lần lượt một khối sắt, hai khối sắt chồng lên nhau, một khối sắt dựng đứng (mặt nhỏ ở dưới) lên khay bột mịn rồi quan sát độ lún.',i:[
    ['Hai khối sắt chồng lên nhau (cùng mặt tiếp xúc) làm bột lún sâu hơn một khối.','Hai khối sắt chồng lên nhau (cùng mặt tiếp xúc) làm bột lún ít hơn một khối.','Áp lực lớn hơn, diện tích như nhau nên áp suất lớn hơn.'],
    ['Khối sắt dựng đứng làm bột lún sâu hơn khi đặt nằm.','Khối sắt dựng đứng làm bột lún ít hơn khi đặt nằm.','Áp lực như nhau, diện tích nhỏ hơn nên áp suất lớn hơn.'],
    ['Tác dụng của áp lực phụ thuộc cả độ lớn áp lực và diện tích bị ép.','Tác dụng của áp lực chỉ phụ thuộc độ lớn của áp lực.','Cả hai yếu tố đều ảnh hưởng đến độ lún.'],
    ['Khi dựng đứng khối sắt, trọng lượng của nó không thay đổi.','Khi dựng đứng khối sắt, trọng lượng của nó tăng lên.','Trọng lượng không phụ thuộc vào cách đặt.']]})]
});
DEM(15,'dem','TH','áp lực, áp suất',[
  ['Áp suất phụ thuộc vào độ lớn của áp lực và diện tích bị ép.','Áp suất chỉ phụ thuộc vào diện tích bị ép.','p = F/S.'],
  ['Kim tiêm nhọn để dễ xuyên qua da.','Kim tiêm nhọn để giảm áp suất lên da.','Đầu nhọn làm tăng áp suất.'],
  ['Lạc đà đi trên cát ít bị lún nhờ bàn chân rộng.','Lạc đà đi trên cát ít bị lún vì trọng lượng rất nhỏ.','Bàn chân rộng làm giảm áp suất.'],
  ['Bánh xe máy kéo thường rất rộng để giảm áp suất lên ruộng.','Bánh xe máy kéo thường rất rộng để tăng áp suất lên ruộng.','Diện tích tiếp xúc lớn, áp suất nhỏ, xe không lún.'],
  ['Khi đóng cọc, người ta vót nhọn đầu cọc và đập búa mạnh để tăng áp suất.','Khi đóng cọc, người ta để đầu cọc bằng để tăng áp suất.','Vót nhọn làm giảm diện tích bị ép.'],
  ['1 atm lớn hơn 1 Pa rất nhiều.','1 atm nhỏ hơn 1 Pa.','1 atm ≈ 101 300 Pa.']]);
TA(15,{
  t1:['TH',r=>{const [P,S]=r.pick([[500,.04],[600,.03],[450,.03],[400,.02],[550,.05]]);return{d:`Một người có trọng lượng ${P} N đứng yên trên mặt sàn nằm ngang, tổng diện tích tiếp xúc của hai bàn chân với sàn là ${so(S)} ${M2}.`,p:[
    ['Tính áp suất của người đó lên mặt sàn.',[['Áp lực F = P; công thức p = F/S',.25],[`p = ${P}/${so(S)} = ${so(P/S)} Pa`,.25]]],
    ['Khi người đó co một chân lên thì áp suất lên sàn thay đổi thế nào? Vì sao?',[['Áp lực không đổi, diện tích bị ép giảm một nửa',.25],[`Áp suất tăng gấp đôi, bằng ${so(2*P/S)} Pa`,.25]]]]}}],
  t2:['VD',()=>({d:'Một ô tô tải cần đi qua đoạn đường đất mềm, dễ bị sụt lún.',p:[
    ['Người ta thường làm thế nào để xe đi qua được? Giải thích.',[['Lót ván, tấm thép hoặc rải sỏi đá, cành cây lên mặt đường',.25],['Diện tích bị ép tăng nên áp suất lên mặt đất giảm, đường ít bị lún',.25]]],
    ['Nêu một ví dụ trong đời sống cần làm tăng áp suất và cách làm.',[['Ví dụ: cắt rau bằng dao, đóng đinh, khâu vải…',.25],['Cách làm: mài sắc lưỡi dao, làm nhọn mũi đinh, mũi kim để giảm diện tích bị ép',.25]]]]})],
  t3:['VDC',r=>{const [a,b,c]=r.pick([[20,10,5],[25,20,10],[40,20,10],[50,20,10]]),D=r.pick([2000,2500]),V=a*b*c/1e6,P=D*V*10;return{d:`Một viên đá đặc hình hộp chữ nhật kích thước ${a} cm × ${b} cm × ${c} cm có khối lượng riêng ${so(D)} ${KGM}, đặt trên mặt bàn nằm ngang. Trọng lượng P = 10m.`,p:[
    ['Tính trọng lượng của viên đá.',[[`V = ${so(V)} m³; m = DV = ${so(D*V)} kg`,.25],[`P = ${so(P)} N`,.25]]],
    ['Tính áp suất lớn nhất và nhỏ nhất mà viên đá có thể gây ra lên mặt bàn.',[[`Lớn nhất khi đặt mặt ${b} cm × ${c} cm: p = ${so(P)}/${so(b*c/1e4)} = ${so(P/(b*c/1e4))} Pa`,.25],[`Nhỏ nhất khi đặt mặt ${a} cm × ${b} cm: p = ${so(P)}/${so(a*b/1e4)} = ${so(P/(a*b/1e4))} Pa`,.25]]]]}}]
});

/* ---------------- Bài 16. Áp suất chất lỏng. Áp suất khí quyển ---------------- */
const CTL=`Áp suất do cột chất lỏng gây ra được tính bằng công thức ${p_} = ${d_}${h_}, trong đó d là trọng lượng riêng của chất lỏng, h là độ sâu tính từ mặt thoáng.`;
LT(16,'cl','NB','áp suất chất lỏng',[
  ['Chất lỏng gây áp suất theo mọi phương lên các vật ở trong lòng nó.','Chất lỏng chỉ gây áp suất lên đáy bình.','Chất lỏng gây áp suất lên đáy bình, thành bình và vật trong lòng nó.'],
  ['Vật càng ở sâu trong lòng chất lỏng thì chịu áp suất chất lỏng càng lớn.','Vật càng ở sâu trong lòng chất lỏng thì chịu áp suất chất lỏng càng nhỏ.','Áp suất chất lỏng tăng theo độ sâu.'],
  ['Tại các vị trí có cùng độ sâu trong một chất lỏng đứng yên, áp suất chất lỏng như nhau.','Tại các vị trí có cùng độ sâu trong một chất lỏng đứng yên, áp suất ở gần thành bình lớn hơn.','Áp suất chỉ phụ thuộc vào độ sâu và loại chất lỏng.'],
  ['Áp suất tác dụng vào chất lỏng được chất lỏng truyền đi nguyên vẹn theo mọi hướng.','Áp suất tác dụng vào chất lỏng chỉ được truyền theo hướng của lực tác dụng.','Đây là tính chất truyền áp suất của chất lỏng (Pascal).'],
  ['Máy nén thuỷ lực hoạt động dựa trên sự truyền áp suất của chất lỏng.','Máy nén thuỷ lực hoạt động dựa trên sự nở vì nhiệt của chất lỏng.','Áp suất truyền nguyên vẹn từ pit-tông nhỏ sang pit-tông lớn.'],
  ['Đập nước thường được xây chân đập dày hơn mặt đập vì càng xuống sâu áp suất nước càng lớn.','Đập nước thường được xây chân đập dày hơn mặt đập vì càng xuống sâu áp suất nước càng nhỏ.','Chân đập ở sâu nên chịu áp suất lớn.']]);
LT(16,'kq','NB','áp suất khí quyển',[
  ['Trái Đất và mọi vật trên Trái Đất đều chịu tác dụng của áp suất khí quyển theo mọi phương.','Áp suất khí quyển chỉ tác dụng theo phương thẳng đứng từ trên xuống.','Thí nghiệm úp ngược cốc nước cho thấy áp suất khí quyển còn tác dụng từ dưới lên.'],
  ['Áp suất khí quyển do lớp không khí bao quanh Trái Đất gây ra.','Áp suất khí quyển do nước trong các đại dương gây ra.','Không khí có trọng lượng nên gây ra áp suất.'],
  ['Khi ấn giác mút sát vào tường kính, áp suất không khí bên trong nhỏ hơn áp suất khí quyển bên ngoài.','Khi ấn giác mút sát vào tường kính, áp suất không khí bên trong lớn hơn áp suất khí quyển bên ngoài.','Nhờ áp suất bên ngoài lớn hơn mà giác mút bám chặt.'],
  ['Khi áp suất thay đổi đột ngột, có thể nghe tiếng động trong tai.','Áp suất không khí thay đổi không ảnh hưởng gì đến tai.','Màng nhĩ bị đẩy về phía có áp suất nhỏ hơn, gây tiếng động hoặc ù tai.'],
  ['Hút bớt không khí trong hộp sữa giấy thì vỏ hộp bị bẹp vì áp suất khí quyển bên ngoài lớn hơn bên trong.','Hút bớt không khí trong hộp sữa giấy thì vỏ hộp bị bẹp vì áp suất bên trong lớn hơn bên ngoài.','Khí trong hộp ít đi nên áp suất giảm.'],
  ['Tàu đệm khí được nâng lên nhờ lớp không khí có áp suất cao ở dưới tàu.','Tàu đệm khí được nâng lên nhờ hút hết không khí ở dưới tàu.','Quạt bơm khí tạo áp suất cao nâng tàu khỏi mặt đất, mặt nước.']]);
HD(16,{
  binh:['TH','Nắp bình nước uống có vòi thường có một lỗ nhỏ để','không khí lọt vào, nước chảy ra vòi dễ dàng.',['nước bay hơi nhanh hơn.','giảm trọng lượng của bình.','làm nguội nước trong bình.'],'Có lỗ thông khí, áp suất trên mặt nước bằng áp suất khí quyển nên nước chảy ra được.'],
  ong:['TH','Nhúng ống thuỷ tinh hở hai đầu vào nước, dùng ngón tay bịt kín đầu trên rồi nhấc ống lên thì nước không chảy ra vì','áp suất khí quyển tác dụng vào nước từ đầu dưới của ống đẩy nước lên.',['nước dính chặt vào ngón tay.','trọng lượng của nước trong ống bằng 0.','thuỷ tinh hút nước.'],'Bịt đầu trên nên khí quyển không đẩy nước xuống được, còn ở đầu dưới khí quyển đỡ cột nước.'],
  tai:['TH','Khi máy bay cất cánh hoặc hạ cánh, để đỡ ù tai nên','nuốt nước bọt hoặc ngáp để vòi tai mở ra, cân bằng áp suất hai bên màng nhĩ.',['bịt chặt mũi và nín thở suốt chuyến bay.','nghe nhạc thật to.','nhắm mắt lại.'],'Cử động nuốt, ngáp giúp không khí vào tai giữa nhiều hơn.'],
  lan:['TH','Người thợ lặn càng lặn sâu càng cảm thấy tức ngực vì','áp suất của nước tác dụng lên cơ thể càng lớn.',['áp suất của nước tác dụng lên cơ thể càng nhỏ.','nước ở dưới sâu có nhiệt độ cao.','trọng lượng của người tăng lên.'],'Áp suất chất lỏng tăng theo độ sâu.'],
  xit:['TH','Bơm không khí vào bình xịt nước để','tăng áp suất không khí trong bình, đẩy nước phun ra khi mở van.',['giảm áp suất không khí trong bình.','làm nước trong bình nóng lên.','giảm khối lượng nước trong bình.'],'Khí bị nén có áp suất lớn, ép lên mặt nước đẩy nước ra vòi.'],
  day:['TH','Áp suất tác dụng lên đáy một hồ nước gồm','áp suất khí quyển và áp suất do nước gây ra.',['chỉ có áp suất do nước gây ra.','chỉ có áp suất khí quyển.','không có áp suất nào vì nước đứng yên.'],'Khí quyển tác dụng lên mặt hồ và được nước truyền nguyên vẹn xuống đáy.'],
  gm:['NB','Dụng cụ nào sau đây hoạt động nhờ áp suất khí quyển?','Móc treo tường kiểu giác mút.',['Kìm cắt dây thép.','Bóng đèn LED.','Cân điện tử.'],'Giác mút bám vào tường do áp suất khí quyển bên ngoài lớn hơn áp suất bên trong.'],
  hv:['TH',`Ba điểm M, N, Q ở trong một bình nước đứng yên như hình vẽ.${hinhBinh([[.2,.3,'M'],[.75,.3,'N'],[.45,.8,'Q']])}So sánh nào về áp suất do nước gây ra tại ba điểm là đúng?`,'Tại M bằng tại N và nhỏ hơn tại Q.',['Tại M lớn hơn tại N và lớn hơn tại Q.','Tại M, N, Q bằng nhau.','Tại Q nhỏ hơn tại M và tại N.'],'M và N ở cùng độ sâu; Q ở sâu hơn.']
});
const CLd=[['nước',10000],['dầu',8000],['nước biển',10300],['rượu',7900]];
BT(16,{
  p:['TH',r=>{const [[n,d],h]=r.pick(tich(CLd,[.2,.5,.8,1,1.5,2,3,5,10]).filter(([[n,d],h])=>tk(d*h/1000)));return{d:`${CTL} Trọng lượng riêng của ${n} là ${so(d)} ${NM3}.`,h:`áp suất do ${n} gây ra ở độ sâu ${so(h)} m`,a:d*h/1000,u:'kPa',w:[d/h/1000,d*h/100,d*h/500],s:`p = dh = ${so(d)}·${so(h)} = ${so(d*h)} Pa = ${so(d*h/1000)} kPa.`}}],
  h:['VD',r=>{const [[n,d],h]=r.pick(tich(CLd.slice(0,2),[.5,1,2,3,4,5,8,10,15,20]));return{d:`${CTL} Trọng lượng riêng của ${n} là ${so(d)} ${NM3}. Tại một điểm trong bể ${n}, áp suất do ${n} gây ra là ${so(d*h)} Pa.`,h:'độ sâu của điểm đó',a:h,u:'m',w:[h*10,h/10,2*h],s:`h = p/d = ${so(d*h)}/${so(d)} = ${so(h)} m.`}}],
  thung:['VD',r=>{const [H,a]=r.pick([[1.2,.4],[1.5,.5],[1.2,.2],[2,.5],[1,.4],[.8,.3],[1.6,.4]]);return{d:`${CTL} Một thùng cao ${so(H)} m đựng đầy nước, trọng lượng riêng của nước là 10 000 ${NM3}.`,h:`áp suất do nước gây ra tại một điểm cách đáy thùng ${so(a)} m`,a:(H-a)*10,u:'kPa',w:[H*10,a*10,(H+a)*10],s:`Độ sâu: ${so(H)} − ${so(a)} = ${so(H-a)} m; p = 10 000·${so(H-a)} = ${so((H-a)*1e4)} Pa = ${so((H-a)*10)} kPa.`}}],
  tl:['VD',r=>{const [F,s,k]=r.pick(tich([50,100,150,200,300],[5,10,20],[20,25,40,50]).filter(([F,s,k])=>tk(F*k)));return{d:`Máy nén thuỷ lực có pit-tông nhỏ diện tích ${s} ${CM2}, pit-tông lớn diện tích ${so(s*k)} ${CM2}. Tác dụng lực ${F} N lên pit-tông nhỏ. Áp suất được chất lỏng truyền đi nguyên vẹn.${hinhTL()}`,h:'lực nâng ở pit-tông lớn',a:F*k,u:'N',w:[F/k,F,F*k/10],s:`F₂/S₂ = F₁/S₁ nên F₂ = ${F}·${so(s*k)}/${s} = ${so(F*k)} N.`}}],
  tl2:['VDC',r=>{const [P,k]=r.pick(tich([10000,12000,15000,16000,20000],[40,50,80,100]).filter(([P,k])=>tk(P/k)));return{d:`Dùng máy nén thuỷ lực để nâng một ô tô có trọng lượng ${so(P)} N đặt trên pit-tông lớn. Diện tích pit-tông lớn gấp ${k} lần diện tích pit-tông nhỏ. Áp suất được chất lỏng truyền đi nguyên vẹn.`,h:'lực tối thiểu cần tác dụng lên pit-tông nhỏ',a:P/k,u:'N',w:[P/k*10,P/k/10,2*P/k],s:`F₁/S₁ = F₂/S₂ nên F₁ = ${so(P)}/${k} = ${so(P/k)} N.`}}],
  qn:['TH',r=>{const [k,n]=r.pick(tich([2,3,4],[1,2,3,4,5]));return{d:`Hai pit-tông nối thông với nhau bằng chất lỏng và đang cân bằng. Tiết diện pit-tông (1) gấp ${k} lần tiết diện pit-tông (2). Đặt ${k*n} quả nặng giống nhau lên pit-tông (1).`,h:'số quả nặng cùng loại cần đặt lên pit-tông (2) để hai pit-tông trở về vị trí ban đầu',a:n,u:'quả',w:[k*n,k*k*n,k*n+k],s:`Để áp suất tăng thêm như nhau: ${k*n}/${k} = ${n} quả.`}}]
});
NX(16,{
  chon:['TH',r=>{const L=r.shuffle([['A',.2],['B',.45],['C',.7],['D',.92]]),xs=[.15,.4,.63,.85],nm=['A','B','C','D'],hs=L.map(x=>x[1]),to=r.chance(.5),i=hs.indexOf(to?.92:.2);return{q:`Bốn điểm A, B, C, D ở trong một bình nước đứng yên như hình vẽ. Áp suất do nước gây ra ${to?'lớn':'nhỏ'} nhất tại điểm nào?${hinhBinh(nm.map((n,k)=>[xs[k],hs[k],n]))}`,a:`Điểm ${nm[i]}.`,w:nm.filter((_,k)=>k!==i).map(n=>`Điểm ${n}.`),s:`Điểm ${nm[i]} ở ${to?'sâu':'nông'} nhất.`}}],
  hai:['TH',r=>{const [a,b]=r.shuffle([['nước',10000],['dầu',8000],['thuỷ ngân',136000]]);const lon=a[1]>b[1]?a:b;return{q:`Hai bình giống nhau, một bình đựng ${a[0]}, một bình đựng ${b[0]} với cùng độ cao. Biết trọng lượng riêng của ${a[0]} là ${so(a[1])} ${NM3}, của ${b[0]} là ${so(b[1])} ${NM3}, áp suất chất lỏng ở cùng độ sâu tỉ lệ thuận với trọng lượng riêng. Áp suất do chất lỏng gây ra lên đáy bình nào lớn hơn?`,a:`Bình đựng ${lon[0]}.`,w:[`Bình đựng ${(lon===a?b:a)[0]}.`,'Hai bình bằng nhau.','Không so sánh được vì chưa biết diện tích đáy.'],s:`Cùng độ sâu, ${lon[0]} có trọng lượng riêng lớn hơn nên gây áp suất lớn hơn.`}}]
});
DEM(16,'dem1','TH','áp suất chất lỏng và áp suất khí quyển',[
  ['Áp suất nước ở đáy hồ sâu lớn hơn ở gần mặt hồ.','Áp suất nước ở đáy hồ sâu nhỏ hơn ở gần mặt hồ.','Áp suất tăng theo độ sâu.'],
  ['Trong máy nén thuỷ lực, áp suất ở hai pit-tông bằng nhau khi cân bằng (cùng độ cao).','Trong máy nén thuỷ lực, lực ở hai pit-tông luôn bằng nhau.','Áp suất như nhau, lực tỉ lệ với diện tích.'],
  ['Uống nước bằng ống hút được là nhờ áp suất khí quyển đẩy nước lên.','Uống nước bằng ống hút được là vì nước tự dâng lên khi có ống.','Hút bớt khí trong ống làm áp suất trong ống giảm.'],
  ['Bên trong phòng cũng có áp suất khí quyển.','Áp suất khí quyển chỉ có ở ngoài trời.','Không khí trong phòng thông với bên ngoài.'],
  ['Thùng dầu bị hút hết không khí bên trong có thể bị móp lại.','Thùng dầu bị hút hết không khí bên trong sẽ phồng lên.','Áp suất khí quyển bên ngoài lớn hơn bên trong nên ép móp thùng.'],
  ['Bộ đồ lặn sâu phải chịu được áp suất lớn.','Bộ đồ lặn sâu không cần chịu áp suất vì nước nâng người lên.','Càng xuống sâu áp suất nước càng lớn.']]);
DEM(16,'dem2','NB','ứng dụng của áp suất không khí',[
  ['Giác mút bám vào kính nhờ áp suất khí quyển.','Giác mút bám vào kính nhờ có keo dán.','Áp suất bên ngoài lớn hơn bên trong giác mút.'],
  ['Bình xịt nước hoạt động nhờ không khí nén trong bình.','Bình xịt nước hoạt động nhờ hút hết không khí trong bình.','Khí nén đẩy nước ra vòi.'],
  ['Tàu đệm khí giảm được ma sát với mặt đường, mặt nước.','Tàu đệm khí làm tăng ma sát với mặt đường, mặt nước.','Lớp khí áp suất cao nâng tàu lên.'],
  ['Vòi tai giúp cân bằng áp suất hai bên màng nhĩ.','Vòi tai giúp truyền máu lên não.','Vòi tai nối tai giữa với vòm mũi, họng.'],
  ['Không khí có trọng lượng nên gây ra áp suất.','Không khí không có trọng lượng nên không gây ra áp suất.','Lớp khí quyển đè lên mọi vật.']]);
DB(16,{
  d1:['VD',r=>{const [H,a]=r.pick([[1.5,.5],[2,.5],[1.2,.2],[2.5,1],[1.8,.8]]);return{d:`${CTL} Một bể cao ${so(H)} m chứa đầy nước, trọng lượng riêng của nước là 10 000 ${NM3}. Điểm A cách đáy bể ${so(a)} m.`,i:[
    [`Áp suất do nước gây ra lên đáy bể là ${so(H*1e4)} Pa.`,`Áp suất do nước gây ra lên đáy bể là ${so(H*1e3)} Pa.`,`p = 10 000·${so(H)} = ${so(H*1e4)} Pa.`],
    [`Điểm A ở độ sâu ${so(H-a)} m so với mặt nước.`,`Điểm A ở độ sâu ${so(a)} m so với mặt nước.`,`${so(H)} − ${so(a)} = ${so(H-a)} m.`],
    [`Áp suất do nước gây ra tại A là ${so((H-a)*1e4)} Pa.`,`Áp suất do nước gây ra tại A là ${so(a*1e4===(H-a)*1e4?H*1e4:a*1e4)} Pa.`,`p = 10 000·${so(H-a)} = ${so((H-a)*1e4)} Pa.`],
    ['Thay nước bằng dầu có trọng lượng riêng nhỏ hơn thì áp suất tại A giảm.','Thay nước bằng dầu có trọng lượng riêng nhỏ hơn thì áp suất tại A tăng.','p tỉ lệ thuận với trọng lượng riêng.']]}}],
  d2:['TH',()=>({d:'Rót đầy nước vào cốc thuỷ tinh, đậy kín miệng cốc bằng một tấm nylon cứng rồi từ từ úp ngược cốc xuống và bỏ tay ra. Tấm nylon không rơi, nước không chảy ra.',i:[
    ['Áp suất khí quyển đã đẩy tấm nylon từ dưới lên.','Nước đã hút tấm nylon nên nylon không rơi.','Áp lực do khí quyển gây ra từ dưới lên lớn hơn trọng lượng nước và tấm nylon.'],
    ['Thí nghiệm chứng tỏ có áp suất khí quyển.','Thí nghiệm chứng tỏ nước không có trọng lượng.','Nếu không có áp suất khí quyển thì nước sẽ đẩy tấm nylon rơi xuống.'],
    ['Nếu nghiêng cốc sang ngang nhẹ nhàng thì tấm nylon vẫn không rơi.','Nếu nghiêng cốc sang ngang thì áp suất khí quyển không còn tác dụng lên tấm nylon.','Áp suất khí quyển tác dụng theo mọi phương.'],
    ['Nếu có nhiều không khí lọt vào cốc thì tấm nylon dễ bị rơi.','Nếu có nhiều không khí lọt vào cốc thì tấm nylon càng dính chặt.','Khí bên trong cũng gây áp suất đẩy nước và tấm nylon xuống.']]})],
  d3:['VD',r=>{const [F,s,k]=r.pick([[100,10,20],[200,10,50],[150,5,40],[300,20,25]]);return{d:`Một máy nén thuỷ lực có pit-tông nhỏ diện tích ${s} ${CM2}, pit-tông lớn diện tích ${so(s*k)} ${CM2}. Người ta tác dụng lực ${F} N lên pit-tông nhỏ.`,i:[
    [`Áp suất tác dụng lên chất lỏng ở pit-tông nhỏ là ${so(F/s*1e4)} Pa.`,`Áp suất tác dụng lên chất lỏng ở pit-tông nhỏ là ${so(F/s)} Pa.`,`S = ${so(s/1e4)} m²; p = ${F}/${so(s/1e4)} = ${so(F/s*1e4)} Pa.`],
    ['Áp suất này được chất lỏng truyền nguyên vẹn đến pit-tông lớn.',`Áp suất này giảm đi ${k} lần khi truyền đến pit-tông lớn.`,'Chất lỏng truyền áp suất nguyên vẹn theo mọi hướng.'],
    [`Lực nâng ở pit-tông lớn là ${so(F*k)} N.`,`Lực nâng ở pit-tông lớn là ${so(F/k)} N.`,`F₂ = ${F}·${k} = ${so(F*k)} N.`],
    ['Muốn lực nâng lớn hơn nữa có thể dùng pit-tông lớn có diện tích lớn hơn.','Muốn lực nâng lớn hơn nữa phải dùng pit-tông lớn có diện tích nhỏ hơn.','F₂ = pS₂ tăng khi S₂ tăng.']]}}]
});
TA(16,{
  t1:['TH',()=>({d:'Móc treo tường kiểu giác mút có thể bám chắc vào mặt kính phẳng.',p:[
    ['Giải thích vì sao giác mút bám được vào mặt kính.',[['Khi ấn rồi thả tay, thể tích phần bên trong giác mút tăng, áp suất không khí bên trong giảm',.25],['Áp suất khí quyển bên ngoài lớn hơn nên ép chặt giác mút vào kính',.25]]],
    ['Vì sao giác mút không bám được vào tường gồ ghề?',[['Không khí lọt được vào bên trong giác mút qua các khe hở',.25],['Áp suất bên trong bằng áp suất bên ngoài nên không còn lực ép giữ giác mút',.25]]]]})],
  t2:['VD',r=>{const [F,s,k]=r.pick([[200,10,50],[150,5,60],[250,8,50],[300,10,40]]);return{d:`Một máy nén thuỷ lực có pit-tông nhỏ diện tích ${s} ${CM2}, pit-tông lớn diện tích ${so(s*k)} ${CM2}. Tác dụng lên pit-tông nhỏ một lực ${F} N.${hinhTL()}`,p:[
    ['Phát biểu tính chất truyền áp suất của chất lỏng và viết hệ thức liên hệ giữa F₁, S₁, F₂, S₂.',[['Áp suất tác dụng vào chất lỏng được chất lỏng truyền đi nguyên vẹn theo mọi hướng',.25],['F₁/S₁ = F₂/S₂',.25]]],
    ['Tính lực nâng ở pit-tông lớn.',[[`F₂ = F₁·S₂/S₁ = ${F}·${so(s*k)}/${s}`,.25],[`F₂ = ${so(F*k)} N`,.25]]]]}}],
  t3:['VDC',r=>{const [h,s]=r.pick([[20,2],[30,1.5],[15,2],[40,1],[25,2]]);return{d:`${CTL} Một thợ lặn ở độ sâu ${h} m dưới mặt biển. Trọng lượng riêng của nước biển là 10 300 ${NM3}, áp suất khí quyển ở mặt biển là 101 300 Pa.`,p:[
    ['Tính áp suất do nước biển gây ra ở độ sâu đó và áp suất tổng cộng tác dụng lên thợ lặn.',[[`p nước = 10 300·${h} = ${so(10300*h)} Pa`,.25],[`p = ${so(10300*h)} + 101 300 = ${so(10300*h+101300)} Pa`,.25]]],
    ['Vì sao người thợ lặn không được ngoi lên mặt nước quá nhanh?',[['Khi ngoi lên nhanh, áp suất tác dụng lên cơ thể giảm đột ngột',.25],['Cơ thể không kịp thích nghi, có thể bị đau tai, tổn thương phổi, mạch máu',.25]]]]}}]
});

/* ---------------- Bài 17. Lực đẩy Archimedes ---------------- */
LT(17,'fa','NB','lực đẩy Archimedes',[
  ['Lực đẩy Archimedes có phương thẳng đứng, chiều từ dưới lên trên.','Lực đẩy Archimedes có phương thẳng đứng, chiều từ trên xuống dưới.','Lực đẩy ngược chiều với trọng lực.'],
  ['Độ lớn của lực đẩy Archimedes bằng trọng lượng của phần chất lỏng bị vật chiếm chỗ.','Độ lớn của lực đẩy Archimedes luôn bằng trọng lượng của vật.',`${FA} = dV, d là trọng lượng riêng của chất lỏng.`],
  ['Lực đẩy Archimedes phụ thuộc vào trọng lượng riêng của chất lỏng.','Lực đẩy Archimedes không phụ thuộc vào chất lỏng.',`${FA} = dV.`],
  ['Vật chìm hoàn toàn thì phần chất lỏng bị chiếm chỗ có thể tích bằng thể tích của vật.','Vật chìm hoàn toàn thì phần chất lỏng bị chiếm chỗ có thể tích nhỏ hơn thể tích của vật.','Toàn bộ vật nằm trong chất lỏng.'],
  ['Mọi vật đặt trong chất lỏng đều chịu lực đẩy Archimedes.','Chỉ những vật nổi mới chịu lực đẩy Archimedes.','Vật chìm cũng chịu lực đẩy, nhưng lực đẩy nhỏ hơn trọng lượng.'],
  ['Khi nhấn quả bóng chìm dần vào nước, lực đẩy của nước lên bóng tăng dần.','Khi nhấn quả bóng chìm dần vào nước, lực đẩy của nước lên bóng giảm dần.','Phần nước bị chiếm chỗ tăng dần.']]);
LT(17,'nc','TH','điều kiện vật nổi, vật chìm',[
  ['Vật chìm xuống khi lực đẩy Archimedes nhỏ hơn trọng lượng của vật.','Vật chìm xuống khi lực đẩy Archimedes lớn hơn trọng lượng của vật.','Lực đẩy nhỏ hơn trọng lượng thì vật đi xuống.'],
  ['Vật nổi lên khi lực đẩy Archimedes lớn hơn trọng lượng của vật.','Vật nổi lên khi lực đẩy Archimedes nhỏ hơn trọng lượng của vật.','Lực đẩy lớn hơn trọng lượng thì vật đi lên.'],
  ['Vật đặc có trọng lượng riêng lớn hơn trọng lượng riêng của chất lỏng thì chìm.','Vật đặc có trọng lượng riêng lớn hơn trọng lượng riêng của chất lỏng thì nổi.','Khi chìm hẳn, P = d vật·V lớn hơn lực đẩy d lỏng·V.'],
  ['Khi vật nổi đứng yên trên mặt chất lỏng, lực đẩy Archimedes bằng trọng lượng của vật.','Khi vật nổi đứng yên trên mặt chất lỏng, lực đẩy Archimedes lớn hơn trọng lượng của vật.','Vật đứng yên nên hai lực cân bằng.'],
  ['Con tàu bằng thép nổi được vì phần rỗng làm thể tích nước bị chiếm chỗ rất lớn.','Con tàu bằng thép nổi được vì trọng lượng riêng của thép nhỏ hơn của nước.','Thép nặng hơn nước, nhưng tàu rỗng nên trọng lượng riêng trung bình nhỏ.'],
  ['Cùng một cục đất nặn, nặn thành hình cái thuyền thì có thể nổi trên nước.','Cùng một cục đất nặn, dù nặn thành hình gì cũng chìm trong nước.','Hình cái thuyền làm tăng thể tích nước bị chiếm chỗ nên lực đẩy tăng.']]);
HD(17,{
  ct:['NB','Công thức tính độ lớn của lực đẩy Archimedes là (d là trọng lượng riêng của chất lỏng, V là thể tích phần chất lỏng bị vật chiếm chỗ)',`${FA} = ${d_}${Vt_}.`,[`${FA} = ${fr(d_,Vt_)}.`,`${FA} = ${fr(Vt_,d_)}.`,`${FA} = ${d_} + ${Vt_}.`],'Lực đẩy bằng trọng lượng phần chất lỏng bị chiếm chỗ.'],
  huong:['NB','Lực đẩy Archimedes tác dụng lên một viên bi đang chìm dần trong nước có chiều','từ dưới lên trên.',['từ trên xuống dưới.','từ trái sang phải.','cùng chiều với trọng lực.'],'Lực đẩy luôn hướng thẳng đứng lên trên.'],
  gau:['TH','Kéo một gàu nước từ giếng lên, khi gàu còn ngập trong nước ta thấy nhẹ hơn khi gàu đã lên khỏi mặt nước vì','nước tác dụng lực đẩy hướng lên vào gàu.',['trọng lượng của gàu giảm khi ở trong nước.','khối lượng của gàu tăng khi lên khỏi mặt nước.','không khí ép gàu xuống.'],'Khi ngập trong nước, lực đẩy Archimedes đỡ bớt một phần trọng lượng.'],
  ca:['TH','Cá có thể nổi lên hoặc chìm xuống nhờ thay đổi thể tích bong bóng khí. Khi bong bóng khí to ra thì','lực đẩy Archimedes tăng, cá nổi lên.',['lực đẩy Archimedes giảm, cá nổi lên.','trọng lượng của cá tăng, cá chìm xuống.','lực đẩy Archimedes tăng, cá chìm xuống.'],'Thể tích cơ thể tăng nên phần nước bị chiếm chỗ tăng.'],
  trung:['TH','Quả trứng chìm trong nước ngọt nhưng nổi lên khi hoà nhiều muối vào nước vì','trọng lượng riêng của nước muối lớn hơn nên lực đẩy tăng.',['muối làm quả trứng nhẹ đi.','muối làm thể tích quả trứng tăng.','trọng lượng riêng của nước muối nhỏ hơn nước ngọt.'],`${FA} = dV, d tăng thì lực đẩy tăng.`],
  bien:['TH','Bơi ở biển dễ nổi hơn bơi ở sông vì','trọng lượng riêng của nước biển lớn hơn của nước sông.',['nước biển ấm hơn nước sông.','trọng lượng của người giảm khi ở biển.','nước biển sâu hơn nước sông.'],'Cùng thể tích bị chiếm chỗ, nước biển đẩy mạnh hơn.'],
  sat:['VD','Thả một viên bi sắt vào thuỷ ngân. Biết trọng lượng riêng của sắt là 78 000 N/m³, của thuỷ ngân là 136 000 N/m³. Hiện tượng xảy ra là','viên bi nổi vì trọng lượng riêng của sắt nhỏ hơn của thuỷ ngân.',['viên bi chìm vì sắt là kim loại nặng.','viên bi chìm vì trọng lượng riêng của sắt lớn hơn của thuỷ ngân.','viên bi lơ lửng ở giữa.'],'So sánh trọng lượng riêng của vật với chất lỏng.']
});
const dLONG=[['nước',10000],['dầu',8000],['nước biển',10300],['rượu',7900]];
const FAL=tich(dLONG.slice(0,3),[20,50,100,200,250,400,500,1000,2000]).map(([[n,d],V])=>[n,d,V,d*V/1e6]).filter(x=>tk(x[3]));
BT(17,{
  F:['NB',r=>{const [[n,d],V]=r.pick(tich(dLONG,[.001,.002,.005,.01,.02,.05,.1]).filter(([[n,d],V])=>tk(d*V)));return{d:`Một vật nhúng chìm hoàn toàn trong ${n}, thể tích của vật là ${so(V)} ${M3}. Trọng lượng riêng của ${n} là ${so(d)} ${NM3}.`,h:'độ lớn lực đẩy Archimedes tác dụng lên vật',a:d*V,u:'N',w:[d*V/10,d*V*10>9999?d*V/4:d*V*10,d*V*2],s:`F_A = dV = ${so(d)}·${so(V)} = ${so(d*V)} N.`.replace('F_A',FA)}}],
  Fcm:['TH',r=>{const [n,d,V,F]=r.pick(FAL);return{d:`Nhúng chìm hoàn toàn một vật có thể tích ${so(V)} ${CM3} vào ${n}. Trọng lượng riêng của ${n} là ${so(d)} ${NM3}.`,h:'độ lớn lực đẩy Archimedes tác dụng lên vật',a:F,u:'N',w:[F*10,F/10,F*2],s:`V = ${so(V/1e6)} m³; ${FA} = dV = ${so(d)}·${so(V/1e6)} = ${so(F)} N.`}}],
  lk:['TH',r=>{const [P,P1]=r.pick(tich([2,3,4,5,7.8,8,10],[1,1.5,2,2.8,3.2,4,6.8,7]).filter(([P,Q])=>Q<P&&P-Q<=3&&P-Q>=.4&&tk(P-Q)));return{d:`Treo một vật vào lực kế, trong không khí lực kế chỉ ${so(P)} N. Nhúng chìm vật trong nước, lực kế chỉ ${so(P1)} N.`,h:'độ lớn lực đẩy Archimedes của nước tác dụng lên vật',a:P-P1,u:'N',w:[P+P1,P1,P],s:`${FA} = ${so(P)} − ${so(P1)} = ${so(P-P1)} N.`}}],
  V:['VD',r=>{const [n,d,V,F]=r.pick(FAL);return{d:`Một vật chìm hoàn toàn trong ${n} chịu lực đẩy Archimedes ${so(F)} N. Trọng lượng riêng của ${n} là ${so(d)} ${NM3}.`,h:'thể tích của vật',a:V,u:CM3,w:[V/10,V*10>9999?V/4:V*10,V*2],s:`V = ${FA}/d = ${so(F)}/${so(d)} = ${so(V/1e6)} m³ = ${so(V)} cm³.`}}],
  mot:['VD',r=>{const [V,k]=r.pick(tich([200,400,500,800,1000,2000],[[1,2],[1,4],[3,4],[2,5],[3,5]]).filter(([V,[a,b]])=>tk(V*a/b/100)));const [a,b]=k;return{d:`Một khối gỗ có thể tích ${so(V)} ${CM3} nổi trên mặt nước, phần chìm bằng ${a}/${b} thể tích khối gỗ. Trọng lượng riêng của nước là 10 000 ${NM3}.`,h:'độ lớn lực đẩy Archimedes tác dụng lên khối gỗ',a:V*a/b/100,u:'N',w:[V/100,V*a/b/10,V*(b-a)/b/100],s:`Thể tích phần chìm: ${so(V*a/b)} cm³ = ${so(V*a/b/1e6)} m³; ${FA} = 10 000·${so(V*a/b/1e6)} = ${so(V*a/b/100)} N.`}}],
  noi:['VD',r=>{const [P,V]=r.pick(tich([2,3,4,5,6,8],[400,500,600,800,1000]).filter(([P,V])=>P*100<V));return{d:`Một vật có trọng lượng ${P} N, thể tích ${so(V)} ${CM3} nổi, đứng yên trên mặt nước. Trọng lượng riêng của nước là 10 000 ${NM3}.`,h:'thể tích phần vật chìm trong nước',a:P*100,u:CM3,w:[V,V-P*100,P*10],s:`Vật nổi đứng yên: ${FA} = P = ${P} N; V chìm = ${P}/10 000 = ${so(P/1e4)} m³ = ${P*100} cm³.`}}],
  Dv:['VDC',r=>{const [V,D]=r.pick(tich([50,100,200,500],[2.5,2.6,2.7,7.8,8.9,11.3]).filter(([V,D])=>V*(D-1)/100>=.5));const P=V*D/100,P1=V*(D-1)/100;return{d:`Một vật đặc treo vào lực kế, trong không khí lực kế chỉ ${so(P)} N, khi nhúng chìm trong nước lực kế chỉ ${so(P1)} N. Khối lượng riêng của nước là 1 g/${CM3}, trọng lượng riêng của nước là 10 000 ${NM3}, trọng lượng P = 10m.`,h:'khối lượng riêng của vật',a:D,u:`g/${CM3}`,w:[D-1,lam(P1/(P-P1)+3,1),D+1],s:`${FA} = ${so(P-P1)} N nên V = ${so((P-P1)/1e4)} m³ = ${V} cm³; m = ${so(P*100)} g; D = ${so(P*100)}/${V} = ${so(D)} g/cm³.`}}],
  tau:['VDC',r=>{const [a,b,h]=r.pick([[10,4,.5],[20,5,.5],[8,3,.5],[12,5,.4],[10,3,.6],[20,6,.4],[15,4,.5]]);return{d:`Một sà lan dạng hình hộp chữ nhật dài ${a} m, rộng ${b} m nổi trên sông, phần ngập trong nước sâu ${so(h)} m. Trọng lượng riêng của nước là 10 000 ${NM3}, trọng lượng P = 10m, 1 tấn = 1 000 kg.`,h:'khối lượng của sà lan (cả hàng)',a:a*b*h,u:'tấn',w:[a*b*h*10,a*b,a*b*h/10],s:`V chìm = ${so(a*b*h)} m³; P = ${FA} = ${so(a*b*h*1e4)} N; m = ${so(a*b*h*1e3)} kg = ${so(a*b*h)} tấn.`}}]
});
const VNC=[['gỗ',8000],['sắt',78000],['nhôm',27000],['nước đá',9200],['chì',113000],['đá',26000]],LNC=[['nước',10000],['thuỷ ngân',136000],['dầu',8500]];
NX(17,{
  nc:['TH',r=>{const [vn,vd]=r.pick(VNC),[ln,ld]=r.pick(LNC),n=vd<ld;return{q:`Thả một vật đặc bằng ${vn} (trọng lượng riêng ${so(vd)} ${NM3}) vào bình đựng ${ln} (trọng lượng riêng ${so(ld)} ${NM3}). Kết luận nào sau đây đúng?`,a:n?'Vật nổi vì trọng lượng riêng của vật nhỏ hơn của chất lỏng.':'Vật chìm vì trọng lượng riêng của vật lớn hơn của chất lỏng.',w:[n?'Vật chìm vì trọng lượng riêng của vật nhỏ hơn của chất lỏng.':'Vật nổi vì trọng lượng riêng của vật lớn hơn của chất lỏng.','Vật lơ lửng vì hai trọng lượng riêng bằng nhau.','Không kết luận được vì chưa biết khối lượng của vật.'],s:`${so(vd)} ${n?'&lt;':'>'} ${so(ld)} nên vật ${n?'nổi':'chìm'}.`}}],
  ss:['TH',r=>{const L=r.shuffle([['nước',10000],['dầu',8000],['rượu',7900],['nước biển',10300]]),to=r.chance(.5),S=L.slice().sort((a,b)=>b[1]-a[1]),x=to?S[0]:S[3];return{q:`Nhúng chìm hoàn toàn cùng một vật bằng sắt lần lượt vào ${L.map(y=>`${y[0]} (${so(y[1])} ${NM3})`).join(', ')}. Lực đẩy Archimedes tác dụng lên vật ${to?'lớn':'nhỏ'} nhất khi vật ở trong`,a:x[0]+'.',w:L.filter(y=>y!==x).map(y=>y[0]+'.'),s:`${FA} = dV, V như nhau nên chất lỏng có trọng lượng riêng ${to?'lớn':'nhỏ'} nhất đẩy ${to?'mạnh':'yếu'} nhất.`}}],
  bongs:['TH',r=>{const m=r.shuffle([['sắt'],['nhôm'],['đồng']]).map(x=>x[0]),V=r.pick([50,100,200]);return{q:`Ba quả cầu đặc bằng ${m.join(', ')} có cùng thể tích ${V} ${CM3} được nhúng chìm hoàn toàn trong nước. Lực đẩy Archimedes tác dụng lên`,a:'ba quả cầu bằng nhau.',w:m.map(x=>`quả cầu ${x} lớn nhất.`),s:'Lực đẩy chỉ phụ thuộc trọng lượng riêng của nước và thể tích phần chìm, không phụ thuộc chất làm vật.'}}]
});
DB(17,{
  d1:['VD',r=>{const [V,D,n]=r.pick(tich([50,100,200,500],[[2.7,'nhôm'],[7.8,'sắt'],[2.6,'đá']]).map(([V,[D,n]])=>[V,D,n]));const P=V*D/100,F=V/100;return{d:`Một vật đặc bằng ${n} có thể tích ${V} ${CM3} được treo vào lực kế, lực kế chỉ ${so(P)} N. Sau đó nhúng chìm vật trong nước. Trọng lượng riêng của nước là 10 000 ${NM3}.`,i:[
    [`Lực đẩy Archimedes tác dụng lên vật là ${so(F)} N.`,`Lực đẩy Archimedes tác dụng lên vật là ${so(F*10)} N.`,`${FA} = 10 000·${so(V/1e6)} = ${so(F)} N.`],
    [`Khi vật chìm trong nước, lực kế chỉ ${so(P-F)} N.`,`Khi vật chìm trong nước, lực kế chỉ ${so(P+F)} N.`,`${so(P)} − ${so(F)} = ${so(P-F)} N.`],
    ['Nếu tháo vật khỏi lực kế thì vật chìm xuống đáy.','Nếu tháo vật khỏi lực kế thì vật nổi lên mặt nước.','Trọng lượng của vật lớn hơn lực đẩy Archimedes.'],
    ['Nếu thay nước bằng nước muối đặc thì số chỉ của lực kế giảm.','Nếu thay nước bằng nước muối đặc thì số chỉ của lực kế tăng.','Nước muối có trọng lượng riêng lớn hơn nên lực đẩy tăng.']]}}],
  d2:['TH',()=>({d:`Thả ba vật vào một bình nước. Khi đứng yên, vị trí của ba vật như hình vẽ.${hinhNoi([[.2,0,'1'],[.5,.5,'2'],[.8,.85,'3']])}`,i:[
    ['Vật 1 có trọng lượng riêng nhỏ hơn trọng lượng riêng của nước.','Vật 1 có trọng lượng riêng lớn hơn trọng lượng riêng của nước.','Vật 1 nổi trên mặt nước.'],
    ['Với vật 2, lực đẩy Archimedes bằng trọng lượng của vật.','Với vật 2, lực đẩy Archimedes lớn hơn trọng lượng của vật.','Vật lơ lửng, đứng yên trong nước nên hai lực cân bằng.'],
    ['Với vật 3, lực đẩy Archimedes nhỏ hơn trọng lượng của vật.','Vật 3 không chịu lực đẩy Archimedes vì đã chìm xuống đáy.','Vật chìm vẫn chịu lực đẩy, nhưng lực đẩy nhỏ hơn trọng lượng.'],
    ['Với vật 1, lực đẩy Archimedes bằng trọng lượng của vật.','Với vật 1, lực đẩy Archimedes lớn hơn trọng lượng của vật.','Vật nổi đứng yên trên mặt nước nên hai lực cân bằng.']]})],
  d3:['VD',r=>{const [V,k]=r.pick([[500,.6],[1000,.8],[800,.5],[1000,.6],[500,.8],[2000,.7]]);return{d:`Một khối gỗ có thể tích ${so(V)} ${CM3}, khối lượng riêng ${so(k)} g/${CM3} được thả vào nước. Khối lượng riêng của nước là 1 g/${CM3}, trọng lượng riêng của nước là 10 000 ${NM3}, trọng lượng P = 10m.`,i:[
    ['Khối gỗ nổi trên mặt nước.','Khối gỗ chìm xuống đáy.','Khối lượng riêng của gỗ nhỏ hơn của nước.'],
    [`Trọng lượng của khối gỗ là ${so(V*k/100)} N.`,`Trọng lượng của khối gỗ là ${so(V*k/10)} N.`,`m = ${so(V*k)} g = ${so(V*k/1000)} kg; P = ${so(V*k/100)} N.`],
    [`Khi nổi đứng yên, lực đẩy Archimedes là ${so(V*k/100)} N.`,`Khi nổi đứng yên, lực đẩy Archimedes là ${so(V/100)} N.`,`Hai lực cân bằng: ${FA} = P.`],
    [`Phần chìm trong nước có thể tích ${so(V*k)} ${CM3}.`,`Phần chìm trong nước có thể tích ${so(V===V*k*2?V:V*(1-k))} ${CM3}.`,`V chìm = ${so(V*k/100)}/10 000 = ${so(V*k/1e6)} m³ = ${so(V*k)} cm³.`]]}}]
});
DEM(17,'dem','TH','lực đẩy Archimedes và sự nổi',[
  ['Khi nâng một vật ở dưới nước ta thấy nhẹ hơn khi nâng vật đó trong không khí.','Khi nâng một vật ở dưới nước ta thấy nặng hơn khi nâng vật đó trong không khí.','Có lực đẩy Archimedes hướng lên.'],
  ['Hai vật cùng thể tích nhúng chìm trong nước chịu lực đẩy Archimedes như nhau.','Hai vật cùng khối lượng nhúng chìm trong nước luôn chịu lực đẩy Archimedes như nhau.','Lực đẩy phụ thuộc thể tích phần chìm.'],
  ['Tàu ngầm lặn xuống bằng cách bơm nước vào các khoang chứa để tăng trọng lượng.','Tàu ngầm lặn xuống bằng cách bơm nước ra khỏi các khoang chứa.','Trọng lượng lớn hơn lực đẩy thì tàu chìm xuống.'],
  ['Áo phao giúp người nổi vì làm tăng thể tích nước bị chiếm chỗ.','Áo phao giúp người nổi vì làm giảm trọng lượng của người.','Thể tích tăng nên lực đẩy tăng.'],
  ['Dầu tràn ra biển nổi trên mặt nước.','Dầu tràn ra biển chìm xuống đáy.','Dầu có trọng lượng riêng nhỏ hơn nước biển.'],
  ['Lực đẩy Archimedes có đơn vị là niutơn.','Lực đẩy Archimedes có đơn vị là paxcan.','Paxcan là đơn vị của áp suất.']]);
TA(17,{
  t1:['TH',r=>{const [V,D]=r.pick([[100,7.8],[200,2.7],[500,2.6],[200,7.8]]);return{d:`Một vật đặc có thể tích ${V} ${CM3} và trọng lượng ${so(V*D/100)} N được thả vào nước. Trọng lượng riêng của nước là 10 000 ${NM3}.`,p:[
    ['Tính lực đẩy Archimedes tác dụng lên vật khi vật chìm hoàn toàn.',[[`V = ${so(V/1e6)} m³; ${FA} = dV`,.25],[`${FA} = 10 000·${so(V/1e6)} = ${so(V/100)} N`,.25]]],
    ['Vật nổi hay chìm? Vì sao?',[[`So sánh: P = ${so(V*D/100)} N > ${FA} = ${so(V/100)} N`,.25],['Vật chìm xuống đáy',.25]]]]}}],
  t2:['VD',r=>{const [P,V]=r.pick([[6,800],[4,500],[8,1000],[5,1000],[3,500]]);return{d:`Một khối gỗ có trọng lượng ${P} N, thể tích ${so(V)} ${CM3} được thả vào bể nước. Trọng lượng riêng của nước là 10 000 ${NM3}.`,p:[
    ['Chứng tỏ khối gỗ nổi trên mặt nước.',[[`Khi chìm hoàn toàn, ${FA} = 10 000·${so(V/1e6)} = ${so(V/100)} N`,.25],[`${FA} > P nên khối gỗ nổi lên`,.25]]],
    ['Tính thể tích phần gỗ chìm trong nước khi khối gỗ nổi đứng yên.',[[`Khi đứng yên ${FA} = P = ${P} N`,.25],[`V chìm = ${P}/10 000 = ${so(P/1e4)} m³ = ${P*100} cm³`,.25]]]]}}],
  t3:['VDC',r=>{const [a,b,h,h2]=r.pick([[10,4,.5,.6],[20,5,.4,.5],[12,5,.5,.7],[15,4,.4,.6]]);return{d:`Một sà lan hình hộp chữ nhật dài ${a} m, rộng ${b} m. Khi chưa chở hàng, sà lan ngập trong nước ${so(h)} m; khi chở hàng thì ngập ${so(h2)} m. Trọng lượng riêng của nước là 10 000 ${NM3}, trọng lượng P = 10m.`,p:[
    ['Tính trọng lượng của sà lan khi chưa chở hàng.',[[`V chìm = ${a}·${b}·${so(h)} = ${so(a*b*h)} m³`,.25],[`P = ${FA} = 10 000·${so(a*b*h)} = ${so(a*b*h*1e4)} N`,.25]]],
    ['Tính khối lượng hàng trên sà lan.',[[`Lực đẩy tăng thêm: 10 000·${a}·${b}·(${so(h2)} − ${so(h)}) = ${so(a*b*(h2-h)*1e4)} N, bằng trọng lượng của hàng`,.25],[`m = ${so(a*b*(h2-h)*1e3)} kg`,.25]]]]}}],
  t4:['TH',()=>({d:'Một viên bi thép nhỏ thả vào nước thì chìm, nhưng con tàu bằng thép rất nặng lại nổi trên mặt nước.',p:[
    ['Nêu điều kiện để một vật thả trong nước nổi lên, chìm xuống.',[['Nổi lên khi lực đẩy Archimedes lớn hơn trọng lượng của vật',.25],['Chìm xuống khi lực đẩy Archimedes nhỏ hơn trọng lượng của vật',.25]]],
    ['Giải thích vì sao tàu nổi được.',[['Tàu có nhiều khoang rỗng nên thể tích nước bị chiếm chỗ rất lớn',.25],['Lực đẩy Archimedes đủ lớn để cân bằng với trọng lượng của tàu',.25]]]]})]
});
}
