/* ================================================================
   Vật lí 10 – Chương II. Động học (Bài 8 – 12, SGK Kết nối tri thức)
   ================================================================ */
/* ---------------- Bài 8. Chuyển động biến đổi. Gia tốc ---------------- */
LT(8,'gt','NB','gia tốc',[
  ['Gia tốc cho biết sự thay đổi nhanh hay chậm của vận tốc.','Gia tốc cho biết sự thay đổi nhanh hay chậm của độ dịch chuyển.','Sự thay đổi nhanh chậm của độ dịch chuyển là vận tốc.'],
  ['Gia tốc là đại lượng vectơ.','Gia tốc là đại lượng vô hướng.','Gia tốc có cùng hướng với độ biến thiên vận tốc.'],
  ['Đơn vị của gia tốc trong hệ SI là m/s².','Đơn vị của gia tốc trong hệ SI là m/s.','a = Δv/Δt nên đơn vị là (m/s)/s = m/s².'],
  ['Khi vật chuyển động nhanh dần, gia tốc cùng chiều với vận tốc.','Khi vật chuyển động nhanh dần, gia tốc ngược chiều với vận tốc.','Nhanh dần: a·v > 0.'],
  ['Khi vật chuyển động chậm dần, gia tốc ngược chiều với vận tốc.','Khi vật chuyển động chậm dần, gia tốc luôn có giá trị dương.','Chậm dần: a·v &lt; 0, dấu của a tuỳ chiều dương đã chọn.'],
  ['Vật chuyển động thẳng với vận tốc không đổi có gia tốc bằng 0.','Vật chuyển động thẳng với vận tốc không đổi có gia tốc khác 0 và không đổi.','Vận tốc không đổi nên Δv = 0, a = 0.']]);
LT(8,'bd','TH','chuyển động biến đổi',[
  ['Chuyển động có vận tốc thay đổi theo thời gian là chuyển động biến đổi.','Chuyển động có độ dịch chuyển thay đổi theo thời gian luôn là chuyển động biến đổi.','Trong chuyển động thẳng đều, độ dịch chuyển thay đổi nhưng vận tốc không đổi.'],
  ['Vật có vận tốc âm và gia tốc âm thì chuyển động nhanh dần.','Vật có gia tốc âm thì luôn chuyển động chậm dần.','a·v > 0 thì nhanh dần, a·v &lt; 0 thì chậm dần.'],
  ['Xe đang phanh để dừng lại có gia tốc ngược chiều chuyển động.','Xe đang phanh để dừng lại có gia tốc cùng chiều chuyển động.','Phanh làm vận tốc giảm nên a ngược chiều v.'],
  ['Một vật có thể có gia tốc khác 0 tại thời điểm vận tốc bằng 0.','Một vật có vận tốc bằng 0 thì gia tốc chắc chắn bằng 0.','Ví dụ vật ném lên thẳng đứng: tại điểm cao nhất v = 0 nhưng gia tốc vẫn bằng g.'],
  ['Vận tốc rất lớn nhưng không đổi thì gia tốc bằng 0.','Vận tốc càng lớn thì gia tốc càng lớn.','Gia tốc phụ thuộc vào độ thay đổi của vận tốc, không phụ thuộc vào độ lớn vận tốc.'],
  ['Gia tốc 2 m/s² cho biết mỗi giây vận tốc thay đổi 2 m/s.','Gia tốc 2 m/s² cho biết mỗi giây vật đi được 2 m.','Gia tốc là độ thay đổi vận tốc trong một đơn vị thời gian.']]);
HD(8,{
  ctg:['NB','Công thức tính gia tốc trung bình của vật là',`${a_} = ${fr('Δ'+V_,'Δ'+t_)}.`,[`${a_} = ${fr('Δ'+t_,'Δ'+V_)}.`,`${a_} = ${fr('Δ'+d_,'Δ'+t_)}.`,`${a_} = Δ${V_}·Δ${t_}.`],'Gia tốc bằng độ biến thiên vận tốc chia cho thời gian xảy ra độ biến thiên đó.'],
  cham:['TH','Chọn chiều dương là chiều chuyển động. Vật chuyển động thẳng chậm dần có','vận tốc dương, gia tốc âm.',['vận tốc dương, gia tốc dương.','vận tốc âm, gia tốc âm.','vận tốc âm, gia tốc bằng 0.'],'v > 0 vì đi theo chiều dương; chậm dần nên a ngược dấu với v.'],
  bien:['TH','Chuyển động nào sau đây là chuyển động biến đổi?','Ô tô rời bến.',['Tàu hoả chạy thẳng với tốc độ không đổi.','Thang máy đang đi lên đều giữa các tầng.','Băng chuyền chở hàng chạy đều.'],'Ô tô rời bến có vận tốc tăng dần.'],
  xh:['TH','Tại vạch xuất phát, vận động viên chạy 100 m cần có gia tốc lớn để','đạt vận tốc lớn trong thời gian ngắn.',['giữ cho vận tốc không đổi.','quãng đường chạy ngắn lại.','khối lượng của người giảm đi.'],'a = Δv/Δt: gia tốc lớn thì vận tốc tăng nhanh.']
});
const GT8=tich([0,2,4,5,6,8,10],[10,12,14,15,16,18,20,24,25],[2,2.5,4,5,8,10]).filter(([a,b,t])=>b>a&&tk((b-a)/t)&&(b-a)/t>=.5&&(b-a)/t<=5);
BT(8,{
  a:['NB',r=>{const [u,v,t]=r.pick(GT8);return{d:`Một xe ${u?`đang chạy thẳng với vận tốc ${u} ${MS}`:'bắt đầu chuyển động thẳng từ trạng thái nghỉ'} thì tăng tốc, sau ${so(t)} s đạt vận tốc ${v} ${MS}.`,h:'gia tốc trung bình của xe',a:(v-u)/t,u:MS2,w:[(v+u)/t,v/t*1.5,t/(v-u)*10,(v-u)*t],s:`a = (${v} − ${u})/${so(t)} = ${so((v-u)/t)} m/s².`}}],
  ph:['TH',r=>{const [u,v,t]=r.pick(GT8);return{d:`Một ô tô đang chạy thẳng với vận tốc ${v} ${MS} thì hãm phanh, sau ${so(t)} s vận tốc ${u?`còn ${u} ${MS}`:'bằng 0'}.`,h:'độ lớn gia tốc trung bình của ô tô',a:(v-u)/t,u:MS2,w:[(v+u)/t,(v-u)*t,v/t*1.5,(v-u)/t/2],s:`a = (${u} − ${v})/${so(t)} = −${so((v-u)/t)} m/s², độ lớn ${so((v-u)/t)} m/s².`}}],
  kmh:['TH',r=>{const [u,v,t]=r.pick(tich([0,18,36,54],[54,72,90,108],[2,4,5,8,10]).filter(([u,v,t])=>v>u&&tk((v-u)/3.6/t)&&(v-u)/3.6/t<=6));return{d:`Trong ${t} s, một ô tô tăng vận tốc từ ${u} ${KMH} lên ${v} ${KMH} khi chạy trên đường thẳng.`,h:'gia tốc trung bình của ô tô',a:(v-u)/3.6/t,u:MS2,w:[(v-u)/t,(v+u)/3.6/t,(v-u)*3.6/t],s:`Δv = ${v-u} km/h = ${so((v-u)/3.6)} m/s; a = ${so((v-u)/3.6)}/${t} = ${so((v-u)/3.6/t)} m/s².`}}],
  t:['TH',r=>{const [u,a,t]=r.pick(tich([0,5,10],[1,1.5,2,2.5,4],[2,4,5,6,8,10])),v=u+a*t;return{d:`Một vật chuyển động thẳng có vận tốc tăng từ ${u} ${MS} lên ${so(v)} ${MS} với gia tốc không đổi ${so(a)} ${MS2}.`,h:'thời gian để vật tăng tốc',a:t,u:'s',w:[v/a,(v+u)/a,(v-u)*a,t*2],s:`Δt = Δv/a = (${so(v)} − ${u})/${so(a)} = ${t} s.`}}],
  bong:['VD',r=>{const [u,v,t]=r.pick([[10,8,.1],[15,10,.05],[20,15,.05],[12,8,.1],[20,10,.02],[8,6,.02],[25,15,.05]]);return{d:`Một quả bóng bay tới đập vuông góc vào tường với tốc độ ${u} ${MS} rồi bật ngược lại với tốc độ ${v} ${MS}. Thời gian bóng chạm tường là ${so(t)} s.`,h:'độ lớn gia tốc trung bình của bóng trong thời gian chạm tường',a:(u+v)/t,u:MS2,w:[(u-v)/t,u/t,v/t],s:`Chọn chiều dương là chiều bật ra: Δv = ${v} − (−${u}) = ${u+v} m/s. a = ${u+v}/${so(t)} = ${so((u+v)/t)} m/s².`}}],
  hai:['VD',r=>{const [a,t1,b,t2]=r.pick([[2,5,1,10],[3,4,1.5,6],[2.5,4,1,5],[4,3,2,3],[1.5,10,1,5],[3,5,1,5]]),v=a*t1+b*t2;return{d:`Một xe bắt đầu chuyển động thẳng với gia tốc ${so(a)} ${MS2} trong ${t1} s, sau đó tiếp tục tăng tốc với gia tốc ${so(b)} ${MS2} trong ${t2} s.`,h:'gia tốc trung bình của xe trong cả quá trình',a:v/(t1+t2),tr:tk(v/(t1+t2))?null:2,u:MS2,w:[(a+b)/2===v/(t1+t2)?a+b:(a+b)/2,a+b,v/t1],s:`v = ${so(a)}·${t1} + ${so(b)}·${t2} = ${so(v)} m/s; a<sub>tb</sub> = ${so(v)}/${t1+t2} = ${so(+(v/(t1+t2)).toPrecision(4))} m/s².`}}],
  pw:['VDC',r=>{const [p,t0,u,b]=r.pick([[4,1,20,5],[5,.8,25,5],[4,.5,20,10],[3,1,18,6],[5,1.2,30,10],[2.5,.6,15,5]]);return{d:`Người lái xe đang chạy với tốc độ ${u} ${MS} thì thấy chướng ngại vật. Sau thời gian phản xạ ${so(t0)} s, người đó phanh, xe chuyển động chậm dần đều với gia tốc có độ lớn ${b} ${MS2}.`,h:'thời gian từ lúc người lái thấy chướng ngại vật đến khi xe dừng',a:t0+u/b,u:'s',w:[u/b,u/b-t0,u/b*t0],s:`Thời gian phanh: ${u}/${b} = ${so(u/b)} s. Tổng: ${so(t0)} + ${so(u/b)} = ${so(t0+u/b)} s.`}}]
});
NX(8,{
  dau:['TH',r=>{const L=[['v > 0, a > 0',1],['v &lt; 0, a &lt; 0',1],['v > 0, a &lt; 0',0],['v &lt; 0, a > 0',0]],nh=r.pick([0,1]),A=L.filter(x=>x[1]===nh),B=L.filter(x=>x[1]!==nh),dg=r.pick(A);return{q:`Trường hợp nào sau đây vật chuyển động thẳng <b>${nh?'nhanh dần':'chậm dần'}</b>?`,a:`${dg[0]}.`,w:[...B.map(x=>x[0]+'.'),r.pick(['v > 0, a = 0.','v &lt; 0, a = 0.'])],s:`${nh?'Nhanh dần khi a và v cùng dấu':'Chậm dần khi a và v trái dấu'}.`}}],
  so:['TH',r=>{const L=[['Xe máy tăng từ 0 lên 10 m/s trong 5 s',2],['Ô tô tăng từ 10 m/s lên 25 m/s trong 5 s',3],['Tàu hoả tăng từ 0 lên 20 m/s trong 40 s',.5],['Xe đạp tăng từ 2 m/s lên 6 m/s trong 4 s',1],['Vận động viên tăng từ 0 lên 8 m/s trong 2 s',4],['Máy bay tăng từ 0 lên 75 m/s trong 30 s',2.5]],K=r.shuffle(L).slice(0,4).sort((a,b)=>b[1]-a[1]);return{q:'Trường hợp nào sau đây có gia tốc trung bình lớn nhất?',a:K[0][0]+'.',w:K.slice(1).map(x=>x[0]+'.'),s:`Gia tốc lần lượt: ${K.map(x=>`${x[0].split(' tăng')[0].toLowerCase()} ${so(x[1])} m/s²`).join('; ')}.`}}]
});
DB(8,{
  d1:['TH',r=>{const [v,t1,t2,t3]=r.pick([[10,5,8,4],[12,4,10,6],[20,8,10,5],[15,5,12,10],[8,4,6,2]]),a=v/t1,b=v/t3;return{d:`Một xe bắt đầu chạy trên đường thẳng, sau ${t1} s đạt vận tốc ${v} ${MS}, giữ vận tốc đó trong ${t2} s rồi hãm phanh và dừng lại sau ${t3} s. Chọn chiều dương là chiều chuyển động.`,i:[
    [`Gia tốc của xe trong giai đoạn đầu là ${so(a)} m/s².`,`Gia tốc của xe trong giai đoạn đầu là ${so(v*t1)} m/s².`,`a = ${v}/${t1} = ${so(a)} m/s².`],
    ['Trong giai đoạn thứ hai, gia tốc của xe bằng 0.',`Trong giai đoạn thứ hai, gia tốc của xe là ${so(+(v/t2).toFixed(2))} m/s².`,'Vận tốc không đổi nên a = 0.'],
    ['Trong giai đoạn hãm phanh, gia tốc của xe có giá trị âm.','Trong giai đoạn hãm phanh, gia tốc của xe có giá trị dương.','Vận tốc giảm theo chiều dương nên a &lt; 0.'],
    [`Độ lớn gia tốc khi hãm phanh là ${so(b)} m/s².`,`Độ lớn gia tốc khi hãm phanh là ${so(b/2)} m/s².`,`|a| = ${v}/${t3} = ${so(b)} m/s².`]]}}],
  d2:['VD',r=>{const u=r.pick([4,5,6]),a=r.pick([2,3,1.5]),L=[0,1,2,3].map(k=>u+a*k);return{d:`Số chỉ tốc kế của một xe chuyển động thẳng theo một chiều được ghi trong bảng.${tableHTML([`${t_} (s)`,'0','1','2','3'],[[`${V_} (${MS})`,...L.map(so)]])}`,i:[
    ['Xe chuyển động nhanh dần.','Xe chuyển động thẳng đều.','Vận tốc tăng theo thời gian.'],
    [`Trong mỗi giây, vận tốc của xe tăng ${so(a)} m/s.`,`Trong mỗi giây, vận tốc của xe tăng ${so(u)} m/s.`,`${so(L[1])} − ${so(L[0])} = ${so(a)} m/s.`],
    [`Gia tốc của xe là ${so(a)} m/s².`,`Gia tốc của xe là ${so(L[3]/3===a?a*3:+(L[3]/3).toFixed(2))} m/s².`,`a = (${so(L[3])} − ${u})/3 = ${so(a)} m/s².`],
    [`Nếu gia tốc không đổi thì lúc 6 s vận tốc của xe là ${so(u+6*a)} m/s.`,`Nếu gia tốc không đổi thì lúc 6 s vận tốc của xe là ${so(6*a)} m/s.`,`v = ${u} + ${so(a)}·6 = ${so(u+6*a)} m/s.`]]}}]
});
TA(8,{
  t1:['TH',r=>{const [u,v,t,s]=r.pick([[5,17,4,6],[10,25,5,10],[8,20,6,4],[0,18,9,6]]),a=(v-u)/t;return{d:`Một xe máy đang chạy thẳng với vận tốc ${u} m/s thì tăng tốc đều, sau ${t} s đạt ${v} m/s. Sau đó xe hãm phanh và dừng lại sau ${s} s.`,p:[
    ['Tính gia tốc của xe khi tăng tốc.',[['a = Δv/Δt',.25],[`a = (${v} − ${u})/${t} = ${so(a)} m/s²`,.25]]],
    ['Tính gia tốc trung bình của xe khi hãm phanh và nêu ý nghĩa của dấu gia tốc.',[[`a = (0 − ${v})/${s} = −${so(+(v/s).toFixed(2))} m/s²`,.25],['Dấu trừ cho biết gia tốc ngược chiều chuyển động, xe chuyển động chậm dần',.25]]]]}}],
  t2:['VD',r=>{const [u,t,v]=r.pick([[72,4,36],[54,3,18],[108,5,36],[90,5,36]]),x=(u-v)/3.6;return{d:`Một ô tô đang chạy thẳng với vận tốc ${u} km/h thì giảm tốc, sau ${t} s vận tốc còn ${v} km/h.`,p:[
    ['Tính gia tốc trung bình của ô tô.',[[`${u} km/h = ${so(u/3.6)} m/s; ${v} km/h = ${so(v/3.6)} m/s`,.25],[`a = (${so(v/3.6)} − ${so(u/3.6)})/${t} = −${so(x/t)} m/s²`,.25]]],
    ['Nếu tiếp tục giảm tốc với gia tốc đó thì sau bao lâu nữa ô tô dừng lại?',[['Δt = Δv/a',.25],[`Δt = (0 − ${so(v/3.6)})/(−${so(x/t)}) = ${so(v/3.6/(x/t))} s`,.25]]]]}}]
});

/* ---------------- Bài 9. Chuyển động thẳng biến đổi đều ---------------- */
LT(9,'dn','NB','chuyển động thẳng biến đổi đều',[
  ['Chuyển động thẳng biến đổi đều có gia tốc không đổi theo thời gian.','Chuyển động thẳng biến đổi đều có vận tốc không đổi theo thời gian.','Vận tốc không đổi là chuyển động thẳng đều.'],
  ['Vận tốc của chuyển động thẳng biến đổi đều là hàm bậc nhất của thời gian.','Vận tốc của chuyển động thẳng biến đổi đều là hàm bậc hai của thời gian.','v = v₀ + at.'],
  ['Độ dịch chuyển của chuyển động thẳng biến đổi đều là hàm bậc hai của thời gian.','Độ dịch chuyển của chuyển động thẳng biến đổi đều là hàm bậc nhất của thời gian.','d = v₀t + at²/2.'],
  ['Đồ thị vận tốc – thời gian của chuyển động thẳng biến đổi đều là đường thẳng.','Đồ thị vận tốc – thời gian của chuyển động thẳng biến đổi đều là đường parabol.','v phụ thuộc bậc nhất vào t.'],
  ['Trong chuyển động thẳng nhanh dần đều, a và v₀ cùng dấu.','Trong chuyển động thẳng chậm dần đều, a và v₀ cùng dấu.','Nhanh dần: cùng dấu; chậm dần: trái dấu.'],
  ['Trong những khoảng thời gian bằng nhau, vận tốc biến thiên những lượng bằng nhau.','Trong những khoảng thời gian bằng nhau, vật đi được những quãng đường bằng nhau.','Quãng đường bằng nhau chỉ có ở chuyển động thẳng đều.']]);
LT(9,'dth','TH','đồ thị vận tốc – thời gian',[
  ['Độ dốc của đồ thị vận tốc – thời gian cho biết gia tốc của vật.','Độ dốc của đồ thị vận tốc – thời gian cho biết độ dịch chuyển của vật.','Độ dốc Δv/Δt là gia tốc.'],
  ['Độ dịch chuyển có độ lớn bằng diện tích giới hạn bởi đồ thị vận tốc – thời gian và trục thời gian (v > 0).','Gia tốc có độ lớn bằng diện tích giới hạn bởi đồ thị vận tốc – thời gian và trục thời gian (v > 0).','Diện tích dưới đồ thị v – t cho biết độ dịch chuyển.'],
  ['Đoạn đồ thị vận tốc – thời gian nằm ngang ứng với chuyển động thẳng đều.','Đoạn đồ thị vận tốc – thời gian nằm ngang (v ≠ 0) ứng với vật đứng yên.','v không đổi và khác 0 nên vật chuyển động thẳng đều.'],
  ['Đồ thị vận tốc – thời gian dốc xuống, v > 0 ứng với chuyển động chậm dần.','Đồ thị vận tốc – thời gian dốc xuống, v > 0 ứng với vật chuyển động ngược chiều dương.','v > 0 nên vật vẫn đi theo chiều dương, chỉ chậm dần.'],
  ['Hai đồ thị vận tốc – thời gian song song ứng với hai vật có cùng gia tốc.','Hai đồ thị vận tốc – thời gian song song ứng với hai vật có cùng vận tốc ở mọi thời điểm.','Cùng độ dốc nghĩa là cùng gia tốc.'],
  ['Tại giao điểm của hai đồ thị vận tốc – thời gian, hai vật có cùng vận tốc.','Tại giao điểm của hai đồ thị vận tốc – thời gian, hai vật gặp nhau.','Giao điểm chỉ cho biết vận tốc bằng nhau, không cho biết vị trí.']]);
HD(9,{
  ctv:['NB','Công thức tính vận tốc của chuyển động thẳng biến đổi đều là',`${V_} = ${v0_} + ${a_}${t_}.`,[`${V_} = ${v0_} + ${a_}${t_}${sup(2)}.`,`${V_} = ${v0_}${t_} + ${a_}.`,`${V_} = ${v0_} + ${fr(1,2)}${a_}${t_}.`],'Vận tốc là hàm bậc nhất của thời gian.'],
  ctd:['NB','Công thức tính độ dịch chuyển của chuyển động thẳng biến đổi đều là',`${d_} = ${v0_}${t_} + ${fr(1,2)}${a_}${t_}${sup(2)}.`,[`${d_} = ${v0_}${t_} + ${a_}${t_}${sup(2)}.`,`${d_} = ${v0_} + ${fr(1,2)}${a_}${t_}${sup(2)}.`,`${d_} = ${v0_}${t_} + ${fr(1,2)}${a_}${t_}.`],'Diện tích hình thang dưới đồ thị v – t: d = v₀t + at²/2.'],
  lh:['NB','Hệ thức liên hệ giữa vận tốc, gia tốc và độ dịch chuyển của chuyển động thẳng biến đổi đều là',`${V_}${sup(2)} ${MINUS} ${v0_}${sup(2)} = 2${a_}${d_}.`,[`${V_} ${MINUS} ${v0_} = 2${a_}${d_}.`,`${V_}${sup(2)} + ${v0_}${sup(2)} = 2${a_}${d_}.`,`${V_}${sup(2)} ${MINUS} ${v0_}${sup(2)} = ${a_}${d_}.`],'Khử t từ hai công thức v = v₀ + at và d = v₀t + at²/2.'],
  phanh:['TH','Với cùng gia tốc hãm, nếu tốc độ ban đầu của xe tăng gấp đôi thì quãng đường phanh','tăng gấp 4 lần.',['tăng gấp 2 lần.','không đổi.','tăng gấp 8 lần.'],'s = v₀²/(2|a|) tỉ lệ với bình phương tốc độ ban đầu.']
});
const dtV=(P,o)=>dtGap(P,`v (m/s)`,o);
const VT9=tich([0,2,4,5,6,8,10],[.5,1,1.5,2,2.5,3,4],[2,3,4,5,6,8,10]).map(([u,a,t])=>[u,a,t,u+a*t,u*t+a*t*t/2]).filter(x=>tk(x[3],x[4])&&x[3]<=40);
const PH9=tich([10,12,15,16,18,20,24,25,30],[2,2.5,3,4,5,6]).map(([v,a])=>[v,a,v/a,v*v/2/a]).filter(x=>tk(x[2],x[3]));
const xe9=u=>u?`Một xe đang chạy thẳng với vận tốc ${u} ${MS} thì tăng tốc`:'Một xe bắt đầu chuyển động thẳng từ trạng thái nghỉ';
BT(9,{
  v:['NB',r=>{const [u,a,t,v]=r.pick(VT9);return{d:`${xe9(u)} với gia tốc không đổi ${so(a)} ${MS2}.`,h:`vận tốc của xe sau ${t} s`,a:v,u:MS,w:[u+a,a*t*t/2+u,u+a*t/2,u*t+a],s:`v = v₀ + at = ${u} + ${so(a)}·${t} = ${so(v)} m/s.`}}],
  d:['TH',r=>{const [u,a,t,v,d]=r.pick(VT9);return{d:`${xe9(u)} với gia tốc không đổi ${so(a)} ${MS2}.`,h:`độ dịch chuyển của xe sau ${t} s`,a:d,u:'m',w:[u*t+a*t*t,v*t,u*t+a*t/2,a*t*t/2+u],s:`d = v₀t + at²/2 = ${u}·${t} + ${so(a)}·${t}²/2 = ${so(d)} m.`}}],
  sp:['TH',r=>{const [v,a,t,s]=r.pick(PH9);return{d:`Một ô tô đang chạy với tốc độ ${v} ${MS} thì hãm phanh, chuyển động chậm dần đều với gia tốc có độ lớn ${so(a)} ${MS2} cho đến khi dừng.`,h:'quãng đường ô tô đi được từ lúc hãm phanh đến khi dừng',a:s,u:'m',w:[2*s,v*a,v/a,s/2],s:`0 − v₀² = 2·(−a)·s nên s = ${v}²/(2·${so(a)}) = ${so(s)} m.`}}],
  a:['TH',r=>{const [v,a,t,s]=r.pick(PH9);return{d:`Một ô tô đang chạy với tốc độ ${v} ${MS} thì hãm phanh, đi thêm ${so(s)} m thì dừng lại. Coi chuyển động là chậm dần đều.`,h:'độ lớn gia tốc của ô tô',a,u:MS2,w:[2*a,v/s,a/2],s:`a = (0 − ${v}²)/(2·${so(s)}) = −${so(a)} m/s², độ lớn ${so(a)} m/s².`}}],
  tg:['TH',r=>{const [a,t]=r.pick(tich([.5,1,2,4,1.6,2.5],[4,5,6,8,10,12,20]).filter(([a,t])=>tk(a*t*t/2))),s=a*t*t/2;return{d:`Một xe bắt đầu chuyển động thẳng nhanh dần đều từ trạng thái nghỉ với gia tốc ${so(a)} ${MS2}.`,h:`thời gian để xe đi được ${so(s)} m đầu tiên`,a:t,u:'s',w:[s/a,t/2,t*2,t*1.5],s:`d = at²/2 nên t = √(2·${so(s)}/${so(a)}) = ${t} s.`}}],
  dthi:['TH',r=>{const [u,v,t]=r.pick(tich([0,2,4,5,6],[8,10,12,14,16,20],[4,5,8,10]).filter(([u,v,t])=>tk((u+v)*t/2,(v-u)/t)));return{d:`Đồ thị dưới biểu diễn vận tốc theo thời gian của một vật chuyển động thẳng.${dtV([[0,u],[t,v]])}`,h:`độ dịch chuyển của vật trong ${t} s`,a:(u+v)*t/2,u:'m',w:[v*t,(v-u)*t/2===(u+v)*t/2?v*t/4:(v-u)*t/2,(u+v)*t],s:`Diện tích dưới đồ thị: (${u} + ${v})·${t}/2 = ${so((u+v)*t/2)} m.`}}],
  ht:['VD',r=>{const [v,a,b,c]=r.pick([[10,5,15,20],[12,4,10,16],[20,8,18,23],[8,4,10,12],[14,5,15,25],[6,3,9,12]]),s=v*((b-a)+c)/2;return{d:`Đồ thị dưới biểu diễn vận tốc theo thời gian của một xe chạy trên đường thẳng.${dtV([[0,0],[a,v],[b,v],[c,0]])}`,h:`quãng đường xe đi được trong ${c} s`,a:s,u:'m',w:[v*c,v*(b-a),v*c/2,s*2],s:`Diện tích hình thang: (${b-a} + ${c})·${v}/2 = ${so(s)} m.`}}],
  cuoi:['VD',r=>{const [a,n]=r.pick(tich([1,2,3,4,.5],[2,3,4,5,6]).filter(([a,n])=>tk(a*(2*n-1)/2)));return{d:`Một vật bắt đầu chuyển động thẳng nhanh dần đều từ trạng thái nghỉ với gia tốc ${so(a)} ${MS2}.`,h:`quãng đường vật đi được trong giây thứ ${n}`,a:a*(2*n-1)/2,u:'m',w:[a*n*n/2,a*n,a*(2*n-1)],s:`s = s<sub>${n}</sub> − s<sub>${n-1}</sub> = ${so(a)}·${n}²/2 − ${so(a)}·${n-1}²/2 = ${so(a*(2*n-1)/2)} m.`}}],
  duoi:['VDC',r=>{const [v,a]=r.pick(tich([10,12,15,18,20],[2,2.5,3,4,5]).filter(([v,a])=>tk(2*v/a,2*v*v/a)));return{d:`Một ô tô đang đứng yên thì một xe tải chạy thẳng đều với tốc độ ${v} ${MS} vượt qua. Ngay lúc đó ô tô bắt đầu chuyển động nhanh dần đều cùng chiều với gia tốc ${so(a)} ${MS2}.`,h:'thời gian để ô tô đuổi kịp xe tải',a:2*v/a,u:'s',w:[v/a,v/a/2,4*v/a],s:`Khi gặp nhau: ${so(a)}t²/2 = ${v}t nên t = 2·${v}/${so(a)} = ${so(2*v/a)} s.`}}],
  px:['VDC',r=>{const [v,a,t,s]=r.pick(PH9.filter(x=>x[0]>=15&&x[1]>=4)),p=r.pick([.5,.6,.8,1]);return{d:`Người lái ô tô chạy với tốc độ ${v} ${MS} thấy chướng ngại vật phía trước, sau thời gian phản xạ ${so(p)} s thì phanh. Khi phanh, xe chậm dần đều với gia tốc có độ lớn ${so(a)} ${MS2}.`,h:'quãng đường xe đi từ lúc người lái thấy chướng ngại vật đến khi dừng',a:v*p+s,u:'m',tr:tk(v*p+s)?null:1,w:[s,s-v*p,2*s+v*p,v*p],s:`Quãng đường trong thời gian phản xạ: ${v}·${so(p)} = ${so(v*p)} m; quãng đường phanh: ${v}²/(2·${so(a)}) = ${so(s)} m. Tổng: ${so(+(v*p+s).toFixed(3))} m.`}}]
});
NX(9,{
  ptv:['TH',r=>{const u=r.pick([2,4,5,8,10]),a=r.pick([1,2,3,1.5]),x=r.pick([1,-1]);return{q:`Phương trình vận tốc của một vật chuyển động thẳng là ${V_} = ${u} ${x>0?'+':MINUS} ${a===1?'':so(a)}${t_} (${V_} tính bằng m/s, ${t_} tính bằng s). Vận tốc ban đầu và gia tốc của vật lần lượt là`,a:`${u} m/s và ${so(x*a)} m/s².`,w:[`${u} m/s và ${so(-x*a)} m/s².`,`${so(x*a)} m/s và ${u} m/s².`,`${u} m/s và ${so(x*a*2)} m/s².`,`${u} m/s và ${so(x*a/2)} m/s².`].filter(z=>z!==`${u} m/s và ${so(x*a)} m/s².`),s:`So sánh với v = v₀ + at: v₀ = ${u} m/s, a = ${so(x*a)} m/s².`}}],
  ptd:['VD',r=>{const u=r.pick([2,3,5,6,8]),k=r.pick([1,2,.5,1.5].filter(x=>x!==u));return{q:`Độ dịch chuyển của một vật chuyển động thẳng theo thời gian là ${d_} = ${u}${t_} + ${k===1?'':so(k)}${t_}${sup(2)} (${d_} tính bằng m, ${t_} tính bằng s). Gia tốc của vật là`,a:`${so(2*k)} m/s².`,w:[`${so(k)} m/s².`,`${so(4*k)} m/s².`,`${so(k/2)} m/s².`],s:`So sánh với d = v₀t + at²/2: a/2 = ${so(k)} nên a = ${so(2*k)} m/s².`}}]
});
DB(9,{
  d1:['TH',r=>{const [u,a,t,v,d]=r.pick(VT9.filter(x=>x[0]>0&&x[2]!==2));return{d:`Một xe máy đang chạy thẳng với vận tốc ${u} ${MS} thì tăng tốc với gia tốc không đổi ${so(a)} ${MS2} trong ${t} s.`,i:[
    ['Xe chuyển động thẳng nhanh dần đều.','Xe chuyển động thẳng đều.','Gia tốc không đổi, cùng chiều vận tốc.'],
    [`Vận tốc của xe sau ${t} s là ${so(v)} m/s.`,`Vận tốc của xe sau ${t} s là ${so(a*t)} m/s.`,`v = ${u} + ${so(a)}·${t} = ${so(v)} m/s.`],
    [`Độ dịch chuyển của xe trong ${t} s là ${so(d)} m.`,`Độ dịch chuyển của xe trong ${t} s là ${so(v*t)} m.`,`d = ${u}·${t} + ${so(a)}·${t}²/2 = ${so(d)} m.`],
    [`Vận tốc trung bình của xe trong ${t} s là ${so(d/t)} m/s.`,`Vận tốc trung bình của xe trong ${t} s là ${so(v)} m/s.`,`${so(d)}/${t} = ${so(+(d/t).toFixed(4))} m/s.`]]}}],
  d2:['VD',r=>{const [v,a,b,c]=r.pick([[10,5,15,20],[12,4,10,16],[20,8,18,23],[15,5,15,25],[6,3,9,12]]);return{d:`Đồ thị dưới biểu diễn vận tốc theo thời gian của một xe chạy trên đường thẳng.${dtV([[0,0],[a,v],[b,v],[c,0]])}`,i:[
    [`Trong ${a} s đầu, gia tốc của xe là ${so(v/a)} m/s².`,`Trong ${a} s đầu, gia tốc của xe là ${so(v)} m/s².`,`a = ${v}/${a} = ${so(v/a)} m/s².`],
    [`Từ ${a} s đến ${b} s, xe chuyển động thẳng đều.`,`Từ ${a} s đến ${b} s, xe đứng yên.`,`Vận tốc không đổi ${v} m/s.`],
    [`Độ lớn gia tốc khi xe giảm tốc là ${so(v/(c-b))} m/s².`,`Độ lớn gia tốc khi xe giảm tốc là ${so(+(v/c).toFixed(2))} m/s².`,`|a| = ${v}/(${c} − ${b}) = ${so(v/(c-b))} m/s².`],
    [`Quãng đường xe đi trong ${c} s là ${so(v*(b-a+c)/2)} m.`,`Quãng đường xe đi trong ${c} s là ${so(v*c)} m.`,`Diện tích hình thang: (${b-a} + ${c})·${v}/2 = ${so(v*(b-a+c)/2)} m.`]]}}]
});
TA(9,{
  t1:['TH',r=>{const [u,a,t,v,d]=r.pick(VT9.filter(x=>x[0]>0));return{d:`Một ô tô đang chạy thẳng với vận tốc ${u} m/s thì tăng tốc với gia tốc không đổi ${so(a)} m/s².`,p:[
    [`Tính vận tốc của ô tô sau ${t} s.`,[['v = v₀ + at',.25],[`v = ${u} + ${so(a)}·${t} = ${so(v)} m/s`,.25]]],
    [`Tính độ dịch chuyển của ô tô trong ${t} s đó.`,[['d = v₀t + at²/2',.25],[`d = ${u}·${t} + ${so(a)}·${t}²/2 = ${so(d)} m`,.25]]]]}}],
  t2:['VD',r=>{const [v,a,t,s]=r.pick(PH9.filter(x=>x[0]>=15)),k=r.pick([1.2,.8]),L=Math.round(s*k);return{d:`Một ô tô đang chạy với tốc độ ${v} m/s thì người lái thấy vật cản cách xe ${L} m và phanh ngay. Xe chuyển động chậm dần đều với gia tốc có độ lớn ${so(a)} m/s².`,p:[
    ['Tính thời gian từ lúc phanh đến khi xe dừng nếu không có vật cản.',[['0 = v₀ − at nên t = v₀/a',.25],[`t = ${v}/${so(a)} = ${so(t)} s`,.25]]],
    ['Xe có đâm vào vật cản không? Vì sao?',[[`Quãng đường phanh: s = v₀²/(2a) = ${so(s)} m`,.25],[`So sánh: ${so(s)} m ${s<L?'&lt;':'>'} ${L} m nên xe ${s<L?'không đâm':'đâm'} vào vật cản`,.25]]]]}}]
});

/* ---------------- Bài 10. Sự rơi tự do ---------------- */
LT(10,'rt','NB','sự rơi tự do',[
  ['Sự rơi tự do là sự rơi chỉ dưới tác dụng của trọng lực.','Sự rơi tự do là sự rơi dưới tác dụng của trọng lực và lực cản không khí.','Rơi tự do bỏ qua mọi lực cản.'],
  ['Chuyển động rơi tự do có phương thẳng đứng, chiều từ trên xuống.','Chuyển động rơi tự do có phương nằm ngang.','Vật rơi theo phương của dây dọi.'],
  ['Rơi tự do là chuyển động thẳng nhanh dần đều.','Rơi tự do là chuyển động thẳng đều.','Vận tốc tăng đều theo thời gian v = gt.'],
  ['Ở cùng một nơi trên Trái Đất, mọi vật rơi tự do với cùng gia tốc.','Ở cùng một nơi trên Trái Đất, vật nặng rơi tự do với gia tốc lớn hơn vật nhẹ.','Gia tốc rơi tự do không phụ thuộc vào khối lượng.'],
  ['Gia tốc rơi tự do phụ thuộc vào vĩ độ địa lí và độ cao.','Gia tốc rơi tự do như nhau ở mọi nơi trên Trái Đất.','g lớn nhất ở địa cực, nhỏ nhất ở xích đạo và giảm theo độ cao.'],
  ['Trong chân không, hòn bi và chiếc lông chim rơi nhanh như nhau.','Trong chân không, hòn bi rơi nhanh hơn chiếc lông chim.','Không có lực cản không khí thì mọi vật rơi như nhau.']]);
LT(10,'kk','TH','sự rơi của các vật trong không khí',[
  ['Các vật rơi nhanh chậm khác nhau trong không khí là do lực cản của không khí.','Các vật rơi nhanh chậm khác nhau trong không khí là do gia tốc trọng trường tác dụng lên chúng khác nhau.','Tại một nơi, g như nhau với mọi vật.'],
  ['Hai tờ giấy như nhau, tờ vo tròn rơi nhanh hơn tờ để phẳng.','Hai tờ giấy như nhau, tờ để phẳng rơi nhanh hơn tờ vo tròn.','Tờ vo tròn chịu lực cản của không khí nhỏ hơn.'],
  ['Sự rơi của hòn đá từ độ cao vài mét có thể coi là rơi tự do.','Sự rơi của chiếc lá có thể coi là rơi tự do.','Với hòn đá, lực cản rất nhỏ so với trọng lực.'],
  ['Người nhảy dù đã mở dù không rơi tự do.','Người nhảy dù đã mở dù rơi tự do.','Khi mở dù, lực cản không khí rất lớn.'],
  ['Vật có khối lượng lớn chưa chắc rơi nhanh hơn vật có khối lượng nhỏ trong không khí.','Vật có khối lượng lớn luôn rơi nhanh hơn vật có khối lượng nhỏ trong không khí.','Còn tuỳ vào hình dạng, kích thước của vật.'],
  ['Vật rơi tự do có vận tốc ban đầu bằng 0 khi được thả nhẹ.','Vật được ném xuống có vận tốc ban đầu bằng 0.','Thả nhẹ thì v₀ = 0; ném thì v₀ ≠ 0.']]);
HD(10,{
  ctv:['NB','Vật rơi tự do không vận tốc ban đầu từ độ cao <i>h</i>. Tốc độ của vật ngay trước khi chạm đất là',`${V_} = √(2${G_}${h_}).`,[`${V_} = 2${G_}${h_}.`,`${V_} = √(${G_}${h_}).`,`${V_} = ${G_}${h_}.`],'v² = 2gh.'],
  ctt:['NB','Thời gian rơi tự do của vật thả nhẹ từ độ cao <i>h</i> đến mặt đất là',`${t_} = √(2${h_}/${G_}).`,[`${t_} = √(${G_}/2${h_}).`,`${t_} = 2${h_}/${G_}.`,`${t_} = √(2${G_}${h_}).`],'h = gt²/2 nên t = √(2h/g).'],
  vd:['TH','Chuyển động nào sau đây có thể coi là rơi tự do?','Viên bi sắt được thả rơi từ tầng hai.',['Chiếc lá rụng từ cây xuống.','Người nhảy dù đang lơ lửng.','Tờ giấy phẳng rơi từ bàn xuống.','Quả bóng bay được thả ra trong gió.'],'Lực cản không khí lên viên bi sắt rất nhỏ so với trọng lượng của nó.'],
  gap:['TH','Vật rơi tự do không vận tốc ban đầu. Nếu độ cao thả vật tăng gấp 4 lần thì thời gian rơi','tăng gấp 2 lần.',['tăng gấp 4 lần.','không đổi.','tăng gấp 16 lần.'],'t = √(2h/g) tỉ lệ với √h.'],
  dl:['NB','Để xác định phương thẳng đứng, người thợ xây thường dùng','dây dọi.',['thước dây.','cân đồng hồ.','lực kế lò xo đặt ngang.'],'Vật nặng treo ở dây dọi kéo dây theo phương thẳng đứng.']
});
const deR10=(h,x='Một vật')=>`${x} được thả rơi tự do từ độ cao ${so(h)} m. ${GT}`;
BT(10,{
  t:['NB',r=>{const t=r.pick([1,2,3,4,.8,.6,1.2,1.4,2.4]),h=5*t*t;return{d:deR10(h),h:'thời gian rơi của vật',a:t,u:'s',w:[t*t,2*t,t/2,h/10],s:`t = √(2h/g) = √(2·${so(h)}/10) = ${so(t)} s.`}}],
  v:['TH',r=>{const t=r.pick([1,2,3,4,.8,.6,1.2,1.4,2.4]),h=5*t*t;return{d:deR10(h),h:'tốc độ của vật ngay trước khi chạm đất',a:10*t,u:MS,w:[20*t,5*t,2*h*10/4,h],s:`v = √(2gh) = √(2·10·${so(h)}) = ${so(10*t)} m/s.`}}],
  h:['NB',r=>{const t=r.pick([1,2,3,4,1.2,1.4,1.6,2.2,1.8]);return{d:`Thả một hòn đá rơi tự do từ miệng một cái hang thẳng đứng, sau ${so(t)} s hòn đá chạm đáy hang. ${GT}`,h:'độ sâu của hang',a:5*t*t,u:'m',w:[10*t*t,10*t,5*t],s:`h = gt²/2 = 10·${so(t)}²/2 = ${so(5*t*t)} m.`}}],
  cuoi:['VD',r=>{const t=r.pick([2,3,4,2.5,3.5,1.5]);return{d:`Một vật rơi tự do không vận tốc ban đầu, thời gian rơi đến khi chạm đất là ${so(t)} s. ${GT}`,h:'quãng đường vật rơi được trong giây cuối cùng',a:5*(2*t-1),u:'m',w:[5*t*t,5,10*t,5*(t-1)**2],s:`s = 5·${so(t)}² − 5·${so(t-1)}² = ${so(5*(2*t-1))} m.`}}],
  con:['VD',r=>{const [t,k]=r.pick(tich([2,3,4,5],[1,2]).filter(([t,k])=>k<t)),h=5*t*t;return{d:deR10(h),h:`tốc độ của vật khi còn cách mặt đất ${so(h-5*k*k)} m`,a:10*k,u:MS,w:[10*t,10*(t-k)===10*k?5*k:10*(t-k),20*k],s:`Vật đã rơi ${so(h)} − ${so(h-5*k*k)} = ${5*k*k} m; v = √(2·10·${5*k*k}) = ${10*k} m/s.`}}],
  hai:['VD',r=>{const [k,t]=r.pick([[1,1],[1,2],[1,3],[.5,1],[.5,2],[2,1],[1,1.5]]);return{d:`Từ một điểm trên cao, người ta thả rơi tự do viên bi thứ nhất, sau ${so(k)} s thả viên bi thứ hai. ${GT}`,h:`khoảng cách giữa hai viên bi lúc viên bi thứ hai rơi được ${so(t)} s (cả hai chưa chạm đất)`,a:5*((t+k)**2-t*t),u:'m',tr:tk(5*((t+k)**2-t*t))?null:1,w:[5*k*k,5*t*t,10*k,5*(t+k)**2],s:`s₁ = 5·${so(t+k)}² = ${so(5*(t+k)**2)} m; s₂ = 5·${so(t)}² = ${so(5*t*t)} m. Khoảng cách: ${so(5*((t+k)**2-t*t))} m.`}}],
  am:['VDC',r=>{const [t,v]=r.pick([[2,340],[3,330],[2,320],[4,320],[2.5,340],[1.5,330]]),h=5*t*t,T=t+h/v;return{d:`Thả một hòn đá rơi tự do xuống giếng cạn sâu ${so(h)} m. Tốc độ truyền âm trong không khí là ${v} ${MS}. ${GT}`,h:'thời gian từ lúc thả hòn đá đến lúc nghe tiếng đá chạm đáy giếng',a:T,tr:2,u:'s',w:[t-h/v,h/v,t*1.3,2*t],s:`Thời gian rơi: √(2·${so(h)}/10) = ${so(t)} s; thời gian truyền âm: ${so(h)}/${v} ≈ ${so(lam(h/v,3))} s. Tổng ≈ ${so(lam(T,2))} s.`}}],
  len:['VDC',r=>{const v=r.pick([10,15,20,25,30,12,8]);return{d:`Một vật được ném thẳng đứng lên cao từ mặt đất với tốc độ ban đầu ${v} ${MS}. Bỏ qua lực cản của không khí, ${GT.replace('Lấy','lấy')}`,h:'độ cao lớn nhất vật đạt được',a:v*v/20,u:'m',tr:tk(v*v/20)?null:1,w:[v*v/10,v/10,v*v/40],s:`Tại điểm cao nhất v = 0: 0 − ${v}² = −2·10·H nên H = ${so(v*v/20)} m.`}}]
});
NX(10,{
  tile:['VD',r=>{const [k,n]=r.pick([[4,2],[9,3],[16,4],[25,5]]);return{q:`Hai vật được thả rơi tự do từ hai độ cao ${h_}${sub(1)} = ${k}${h_}${sub(2)}. Tỉ số tốc độ khi chạm đất của vật thứ nhất và vật thứ hai là`,a:`${n}.`,w:[`${k}.`,`${2*k}.`,`1/${n}.`],s:`v = √(2gh) nên v₁/v₂ = √${k} = ${n}.`}}],
  dth:['TH',r=>{const g=r.pick([1,2]);return{q:`Đồ thị nào mô tả đúng sự phụ thuộc của vận tốc vào thời gian của vật rơi tự do không vận tốc ban đầu, chiều dương hướng xuống?`,a:'Đường thẳng đi qua gốc toạ độ, dốc lên.',w:['Đường thẳng song song với trục thời gian.','Đường parabol đi qua gốc toạ độ.','Đường thẳng dốc xuống, cắt trục thời gian.'],s:'v = gt: vận tốc tỉ lệ thuận với thời gian.'}}]
});
DB(10,{
  d1:['TH',r=>{const t=r.pick([2,3,4]),h=5*t*t;return{d:deR10(h,'Một viên bi sắt'),i:[
    [`Thời gian rơi của viên bi là ${t} s.`,`Thời gian rơi của viên bi là ${2*t} s.`,`t = √(2·${h}/10) = ${t} s.`],
    [`Tốc độ của viên bi khi chạm đất là ${10*t} m/s.`,`Tốc độ của viên bi khi chạm đất là ${5*t} m/s.`,`v = gt = 10·${t} = ${10*t} m/s.`],
    ['Trong giây đầu tiên, viên bi rơi được 5 m.','Trong giây đầu tiên, viên bi rơi được 10 m.','s = 10·1²/2 = 5 m.'],
    ['Thay bằng viên bi sắt nặng gấp đôi thì thời gian rơi tự do không đổi.','Thay bằng viên bi sắt nặng gấp đôi thì thời gian rơi tự do giảm một nửa.','Gia tốc rơi tự do không phụ thuộc khối lượng.']]}}],
  d2:['VD',r=>{const v=r.pick([10,20,30]);return{d:`Một vật được ném thẳng đứng lên cao từ mặt đất với tốc độ ban đầu ${v} m/s. Bỏ qua lực cản của không khí, lấy ${G_} = 10 m/s². Chọn chiều dương hướng lên.`,i:[
    ['Trong lúc đi lên, vật chuyển động chậm dần đều.','Trong lúc đi lên, vật chuyển động thẳng đều.','Gia tốc hướng xuống, ngược chiều vận tốc.'],
    ['Tại điểm cao nhất, gia tốc của vật có độ lớn 10 m/s².','Tại điểm cao nhất, gia tốc của vật bằng 0.','Vật luôn chịu tác dụng của trọng lực nên gia tốc luôn bằng g.'],
    [`Vật lên đến điểm cao nhất sau ${v/10} s.`,`Vật lên đến điểm cao nhất sau ${v/5} s.`,`0 = ${v} − 10t nên t = ${v/10} s.`],
    [`Độ cao lớn nhất của vật là ${v*v/20} m.`,`Độ cao lớn nhất của vật là ${v*v/10} m.`,`H = ${v}²/(2·10) = ${v*v/20} m.`]]}}]
});
TA(10,{
  t1:['TH',r=>{const t=r.pick([2,3,4]),h=5*t*t;return{d:deR10(h),p:[
    ['Tính thời gian rơi của vật.',[['h = gt²/2 nên t = √(2h/g)',.25],[`t = √(2·${h}/10) = ${t} s`,.25]]],
    ['Tính tốc độ của vật ngay trước khi chạm đất.',[['v = gt',.25],[`v = 10·${t} = ${10*t} m/s`,.25]]]]}}],
  t2:['VD',r=>{const t=r.pick([3,4,5]);return{d:`Một vật rơi tự do không vận tốc ban đầu, trong giây cuối cùng rơi được ${5*(2*t-1)} m. ${GT}`,p:[
    ['Tính thời gian rơi của vật.',[['Quãng đường giây cuối: gt²/2 − g(t − 1)²/2 = 10t − 5',.25],[`10t − 5 = ${5*(2*t-1)} nên t = ${t} s`,.25]]],
    ['Tính độ cao nơi thả vật.',[['h = gt²/2',.25],[`h = 10·${t}²/2 = ${5*t*t} m`,.25]]]]}}]
});

/* ---------------- Bài 11. Thực hành: Đo gia tốc rơi tự do ---------------- */
LT(11,'tn','NB','thí nghiệm đo gia tốc rơi tự do',[
  ['Gia tốc rơi tự do được tính từ quãng đường rơi s và thời gian rơi t theo công thức g = 2s/t².','Gia tốc rơi tự do được tính từ quãng đường rơi s và thời gian rơi t theo công thức g = s/t².','s = gt²/2 nên g = 2s/t².'],
  ['Nam châm điện dùng để giữ và thả vật rơi.','Nam châm điện dùng để đo quãng đường rơi.','Khi ngắt điện, nam châm nhả vật cho rơi.'],
  ['Cổng quang điện dùng để dừng đồng hồ khi vật rơi qua.','Cổng quang điện dùng để hút vật rơi.','Vật chắn tia sáng ở cổng quang làm đồng hồ ngừng đo.'],
  ['Cần chỉnh giá đỡ thẳng đứng bằng dây dọi trước khi đo.','Không cần chỉnh giá đỡ thẳng đứng vì vật luôn rơi qua cổng quang.','Giá nghiêng thì vật có thể không rơi đúng qua cổng quang, quãng đường đo sai.'],
  ['Nên dùng vật nhỏ, nặng để giảm ảnh hưởng của lực cản không khí.','Nên dùng vật to, nhẹ để giảm ảnh hưởng của lực cản không khí.','Vật nhỏ, nặng thì lực cản không đáng kể so với trọng lực.'],
  ['Phép đo gia tốc rơi tự do trong thí nghiệm là phép đo gián tiếp.','Phép đo gia tốc rơi tự do trong thí nghiệm là phép đo trực tiếp.','g được tính qua s và t.']]);
LT(11,'xl','TH','xử lí số liệu khi đo gia tốc rơi tự do',[
  ['Với cùng một quãng đường, cần đo thời gian rơi nhiều lần rồi lấy trung bình.','Với cùng một quãng đường, chỉ cần đo thời gian rơi một lần.','Đo nhiều lần để giảm sai số ngẫu nhiên.'],
  ['Đồ thị s theo t² của vật rơi tự do là đường thẳng đi qua gốc toạ độ.','Đồ thị s theo t của vật rơi tự do là đường thẳng đi qua gốc toạ độ.','s = (g/2)·t²: s tỉ lệ thuận với t².'],
  ['Độ dốc của đồ thị s theo t² bằng g/2.','Độ dốc của đồ thị s theo t² bằng g.','s = (g/2)·t².'],
  ['Sai số tỉ đối của g bằng δs + 2δt.','Sai số tỉ đối của g bằng δs + δt.','g = 2s/t², đại lượng t có luỹ thừa 2 nên sai số tỉ đối nhân 2.'],
  ['Kết quả đo g có thể lệch so với 9,8 m/s² do sai số của s và t.','Kết quả đo g luôn đúng bằng 9,8 m/s² nếu dùng đồng hồ hiện số.','Mọi phép đo đều có sai số.'],
  ['Tăng quãng đường rơi giúp giảm sai số tỉ đối của thời gian.','Giảm quãng đường rơi giúp giảm sai số tỉ đối của thời gian.','Quãng đường dài hơn thì thời gian rơi dài hơn, sai số chiếm tỉ lệ nhỏ hơn.']]);
HD(11,{
  mode:['TH','Trong thí nghiệm dùng nam châm điện nối ổ A, cổng quang điện nối ổ B, đồng hồ hiện số cần đặt ở chế độ','MODE A ↔ B.',['MODE A.','MODE B.','MODE T.'],'Cần đo thời gian từ khi vật rời nam châm (A) đến khi qua cổng quang (B).'],
  dc:['NB','Dụng cụ nào sau đây <b>không</b> cần dùng khi đo gia tốc rơi tự do bằng cổng quang điện?','Nhiệt kế.',['Đồng hồ đo thời gian hiện số.','Nam châm điện.','Trụ thép làm vật rơi.','Giá đỡ có thước đo và dây dọi.'],'Thí nghiệm đo quãng đường và thời gian, không cần nhiệt kế.'],
  vat:['TH','Khi đo gia tốc rơi tự do, nên chọn vật rơi nào sau đây?','Trụ thép nhỏ.',['Quả bóng bay.','Tờ giấy phẳng.','Miếng xốp to.'],'Trụ thép nhỏ và nặng nên lực cản không khí không đáng kể.'],
  buoc:['TH','Trình tự nào sau đây đúng khi tiến hành đo gia tốc rơi tự do?','Chỉnh giá thẳng đứng, đặt cổng quang cách vật quãng đường s, nhấn RESET, thả vật, đọc thời gian.',['Thả vật, nhấn RESET, đặt cổng quang, chỉnh giá thẳng đứng, đọc thời gian.','Đọc thời gian, đặt cổng quang, thả vật, nhấn RESET, chỉnh giá thẳng đứng.','Nhấn RESET, đọc thời gian, thả vật, chỉnh giá thẳng đứng, đặt cổng quang.'],'Phải lắp, chỉnh dụng cụ và đưa đồng hồ về 0 trước khi thả vật.']
});
/* [s (m), t (s)] đo được */
const RG=[[.2,.202],[.3,.248],[.4,.286],[.5,.319],[.6,.35],[.7,.378],[.8,.404],[.45,.303],[.55,.335]];
BT(11,{
  g:['TH',r=>{const [s,t]=r.pick(RG),g=2*s/t/t;return{d:`Trong thí nghiệm đo gia tốc rơi tự do, vật rơi quãng đường ${so(s)} m trong thời gian ${so(t)} s kể từ lúc thả.`,h:'gia tốc rơi tự do đo được',a:g,tr:1,u:MS2,w:[g/2,2*s/t,g*1.2,s/t],s:`g = 2s/t² = 2·${so(s)}/${so(t)}² ≈ ${so(lam(g,1))} m/s².`}}],
  tb:['TH',r=>{const [s,t]=r.pick([[.4,.285],[.5,.32],[.6,.351],[.8,.405],[.7,.379]]),d=r.pick([.001,.002,.003]),L=r.shuffle([t-d,t,t+d]).map(x=>lam(x,3)),g=2*s/t/t;return{d:`Ba lần đo thời gian rơi trên quãng đường ${so(s)} m được ghi trong bảng.${tableHTML(['Lần đo','1','2','3'],[[`${t_} (s)`,...L.map(so)]])}`,h:'gia tốc rơi tự do tính theo thời gian trung bình',a:g,tr:1,u:MS2,w:[g/2,g*1.25,2*s/t],s:`Thời gian trung bình: ${so(t)} s; g = 2·${so(s)}/${so(t)}² ≈ ${so(lam(g,1))} m/s².`}}],
  tt:['NB',r=>{const [a,b,c]=r.pick([[.284,.286,.288],[.317,.32,.323],[.349,.351,.353],[.402,.404,.406],[.246,.249,.252]]),L=r.shuffle([a,b,c]);return{d:`Ba lần đo thời gian rơi của vật cho kết quả ${L.map(so).join(' s; ')} s.`,h:'thời gian rơi trung bình (tính theo mili giây)',a:lam(b*1000,3),u:'ms',w:[a*1000/2,c*1000*1.1,3*b*1000],s:`(${L.map(so).join(' + ')})/3 = ${so(b)} s = ${so(lam(b*1000,3))} ms.`}},'tln'],
  ss:['VD',r=>{const [a,b]=r.pick([[1,.5],[.5,1],[.2,.4],[.5,.4],[1,1.5],[.4,.8],[.3,.6]]);return{d:`Khi đo gia tốc rơi tự do theo công thức ${G_} = 2${s_}/${t_}${sup(2)}, sai số tỉ đối của quãng đường là ${so(a)}%, của thời gian là ${so(b)}%.`,h:'sai số tỉ đối của gia tốc rơi tự do',a:a+2*b,u:'%',w:[a+b,2*a+b===a+2*b?a*b:2*a+b,a+b*b],s:`δg = δs + 2δt = ${so(a)}% + 2·${so(b)}% = ${so(a+2*b)}%.`}}],
  dd:['VD',r=>{const k=r.pick([4.85,4.9,4.88,4.92,4.95,4.8]),x=.1;return{d:`Từ bảng số liệu quãng đường rơi ${s_} và thời gian rơi ${t_}, một nhóm vẽ đồ thị ${s_} theo ${t_}${sup(2)} được đường thẳng đi qua gốc toạ độ và điểm có ${t_}${sup(2)} = 0,1 s², ${s_} = ${so(k*x)} m.`,h:'gia tốc rơi tự do tính từ đồ thị',a:lam(2*k,2),u:MS2,w:[k,k*4,k/2],s:`s = (g/2)t² nên g = 2·${so(k*x)}/0,1 = ${so(2*k)} m/s².`}}],
  dg:['VDC',r=>{const [g,d]=r.pick([[9.8,2],[9.75,2],[9.7,1],[9.85,2],[9.9,1],[9.6,2.5]]);return{d:`Một nhóm học sinh đo được gia tốc rơi tự do trung bình ${so(g)} ${MS2} với sai số tỉ đối ${so(d)}%.`,h:'sai số tuyệt đối của phép đo',a:g*d/100,tr:2,u:MS2,w:[d,g*d/10,g/d,g*d/200],s:`Δg = ${so(d)}%·${so(g)} ≈ ${so(lam(g*d/100,2))} m/s².`}}]
});
DB(11,{
  d1:['TH',r=>{const [s,t]=r.pick(RG.slice(2,7)),g=lam(2*s/t/t,1);return{d:`Một nhóm học sinh đo gia tốc rơi tự do bằng nam châm điện (nối ổ A), cổng quang điện (nối ổ B) và đồng hồ hiện số. Vật rơi quãng đường ${so(s)} m trong ${so(t)} s.`,i:[
    ['Đồng hồ được đặt ở chế độ MODE A ↔ B.','Đồng hồ được đặt ở chế độ MODE B.','Cần đo thời gian từ lúc vật rời nam châm đến khi qua cổng quang.'],
    [`Gia tốc rơi tự do tính được xấp xỉ ${so(g)} m/s².`,`Gia tốc rơi tự do tính được xấp xỉ ${so(lam(s/t/t,1))} m/s².`,`g = 2·${so(s)}/${so(t)}² ≈ ${so(g)} m/s².`],
    ['Dùng trụ thép làm vật rơi để lực cản không khí không đáng kể.','Nên dùng miếng xốp làm vật rơi để lực cản không khí không đáng kể.','Vật nặng, nhỏ thì ảnh hưởng của lực cản nhỏ.'],
    ['Cần đo nhiều lần với nhiều quãng đường khác nhau rồi tính trung bình.','Chỉ cần đo một lần vì đồng hồ hiện số không có sai số.','Đo nhiều lần để giảm sai số ngẫu nhiên.']]}}],
  d2:['VD',r=>{const g=r.pick([9.7,9.8,9.9]),d=r.pick([.1,.2,.3]);return{d:`Kết quả đo gia tốc rơi tự do của một nhóm học sinh là ${G_} = ${so(g)} ± ${so(d)} (m/s²).`,i:[
    [`Giá trị trung bình của gia tốc rơi tự do là ${so(g)} m/s².`,`Giá trị trung bình của gia tốc rơi tự do là ${so(lam(g+d,1))} m/s².`,'Số đứng trước dấu ± là giá trị trung bình.'],
    [`Sai số tuyệt đối của phép đo là ${so(d)} m/s².`,`Sai số tuyệt đối của phép đo là ${so(d)}%.`,'Sai số tuyệt đối có cùng đơn vị với đại lượng đo.'],
    [`Giá trị thật của g nằm trong khoảng từ ${so(lam(g-d,1))} m/s² đến ${so(lam(g+d,1))} m/s² với xác suất lớn.`,`Giá trị thật của g chắc chắn bằng ${so(g)} m/s².`,'Kết quả đo cho biết một khoảng giá trị.'],
    [`Sai số tỉ đối của phép đo xấp xỉ ${so(lam(d/g*100,1))}%.`,`Sai số tỉ đối của phép đo xấp xỉ ${so(lam(d/g*1000,0))}%.`,`δg = ${so(d)}/${so(g)}·100% ≈ ${so(lam(d/g*100,1))}%.`]]}}]
});
TA(11,{
  t1:['TH',r=>{const [s,t]=r.pick(RG.slice(2,7)),g=2*s/t/t;return{d:`Trong thí nghiệm đo gia tốc rơi tự do, vật rơi quãng đường ${so(s)} m trong thời gian ${so(t)} s.`,p:[
    ['Thiết lập công thức và tính gia tốc rơi tự do.',[['s = gt²/2 nên g = 2s/t²',.25],[`g = 2·${so(s)}/${so(t)}² ≈ ${so(lam(g,1))} m/s²`,.25]]],
    ['Nêu hai nguyên nhân gây sai số của phép đo.',[['Lực cản của không khí; giá đỡ chưa thẳng đứng',.25],['Sai số khi đọc quãng đường, sai số của đồng hồ và độ trễ khi nam châm nhả vật',.25]]]]}}],
  t2:['VD',r=>{const [s,t,a,b]=r.pick([[.5,.32,.4,.5],[.8,.404,.25,.5],[.6,.351,.5,.6],[.4,.286,.5,.7]]),g=lam(2*s/t/t,1),e=a+2*b;return{d:`Một nhóm đo gia tốc rơi tự do được ${s_} = ${so(s)} m với sai số tỉ đối ${so(a)}% và ${t_} = ${so(t)} s với sai số tỉ đối ${so(b)}%.`,p:[
    ['Tính giá trị trung bình và sai số tỉ đối của gia tốc rơi tự do.',[[`g = 2·${so(s)}/${so(t)}² ≈ ${so(g)} m/s²`,.25],[`δg = δs + 2δt = ${so(a)}% + 2·${so(b)}% = ${so(e)}%`,.25]]],
    ['Tính sai số tuyệt đối và viết kết quả (làm tròn sai số đến hàng phần mười).',[[`Δg = ${so(e)}%·${so(g)} ≈ ${so(lam(g*e/100,1))} m/s²`,.25],[`g = ${so(g)} ± ${so(lam(g*e/100,1))} (m/s²)`,.25]]]]}}]
});

/* ---------------- Bài 12. Chuyển động ném ---------------- */
LT(12,'ng','NB','chuyển động ném ngang',[
  ['Chuyển động ném ngang có thể phân tích thành hai chuyển động thành phần vuông góc với nhau.','Chuyển động ném ngang không thể phân tích thành các chuyển động đơn giản hơn.','Một thành phần theo phương ngang, một thành phần theo phương thẳng đứng.'],
  ['Theo phương ngang, vật ném ngang chuyển động đều.','Theo phương ngang, vật ném ngang chuyển động nhanh dần đều.','Bỏ qua lực cản, không có lực theo phương ngang.'],
  ['Theo phương thẳng đứng, vật ném ngang rơi tự do.','Theo phương thẳng đứng, vật ném ngang chuyển động đều.','Theo phương thẳng đứng, vật chỉ chịu trọng lực, vận tốc đầu bằng 0.'],
  ['Thời gian rơi của vật ném ngang chỉ phụ thuộc vào độ cao và gia tốc rơi tự do.','Thời gian rơi của vật ném ngang phụ thuộc vào vận tốc ném.','t = √(2h/g).'],
  ['Tầm xa của vật ném ngang tỉ lệ thuận với vận tốc ném.','Tầm xa của vật ném ngang không phụ thuộc vào vận tốc ném.','L = v₀√(2h/g).'],
  ['Quỹ đạo của vật ném ngang là một nhánh của đường parabol.','Quỹ đạo của vật ném ngang là một đường tròn.','y = gx²/(2v₀²).']]);
LT(12,'xien','TH','chuyển động ném xiên khi bỏ qua lực cản không khí',[
  ['Tại điểm cao nhất của quỹ đạo, vận tốc của vật có phương nằm ngang.','Tại điểm cao nhất của quỹ đạo, vận tốc của vật bằng 0.','Thành phần nằm ngang của vận tốc luôn bằng v₀cosα.'],
  ['Trong suốt quá trình bay, gia tốc của vật luôn hướng thẳng đứng xuống dưới.','Khi vật đi lên, gia tốc của vật hướng lên trên.','Vật chỉ chịu trọng lực nên gia tốc luôn bằng g, hướng xuống.'],
  ['Với cùng tốc độ ném từ mặt đất, tầm xa lớn nhất khi góc ném là 45°.','Với cùng tốc độ ném từ mặt đất, tầm xa lớn nhất khi góc ném là 90°.','L = v₀²sin2α/g lớn nhất khi sin2α = 1.'],
  ['Thành phần vận tốc theo phương ngang không đổi trong quá trình bay.','Thành phần vận tốc theo phương ngang giảm dần trong quá trình bay.','Theo phương ngang vật chuyển động đều.'],
  ['Thời gian vật đi lên bằng thời gian vật đi xuống nếu điểm chạm đất ngang với điểm ném.','Thời gian vật đi lên lớn hơn thời gian vật đi xuống nếu điểm chạm đất ngang với điểm ném.','Quỹ đạo đối xứng qua đường thẳng đứng đi qua đỉnh.'],
  ['Với cùng tốc độ ném, góc ném càng lớn thì vật lên càng cao.','Với cùng tốc độ ném, góc ném càng lớn thì vật luôn bay càng xa.','H = v₀²sin²α/(2g); còn tầm xa lớn nhất ở 45°.']]);
HD(12,{
  ctL:['NB','Công thức tính tầm xa của vật được ném ngang với vận tốc <i>v</i>₀ từ độ cao <i>h</i> là',`${L_} = ${v0_}√(2${h_}/${G_}).`,[`${L_} = ${v0_}√(${h_}/${G_}).`,`${L_} = ${v0_}·2${h_}/${G_}.`,`${L_} = √(2${v0_}${h_}/${G_}).`],'L = v₀t với t = √(2h/g).'],
  hai:['TH','Từ cùng một độ cao, cùng lúc thả rơi tự do viên bi A và ném ngang viên bi B. Bỏ qua lực cản của không khí thì','hai viên bi chạm đất cùng lúc.',['viên bi A chạm đất trước.','viên bi B chạm đất trước.','viên bi nặng hơn chạm đất trước.'],'Theo phương thẳng đứng cả hai đều rơi tự do từ cùng độ cao.'],
  mb:['TH','Máy bay bay ngang đều thả một thùng hàng. Bỏ qua lực cản không khí, người ngồi trên máy bay thấy thùng hàng','rơi thẳng đứng phía dưới máy bay.',['rơi lùi dần về phía sau máy bay.','bay vượt lên trước máy bay.','đứng yên so với máy bay.'],'Theo phương ngang, thùng hàng có cùng vận tốc với máy bay.'],
  tx:['TH','Muốn tăng tầm xa của vật ném ngang lên gấp đôi mà giữ nguyên độ cao thì phải','tăng vận tốc ném lên gấp đôi.',['tăng khối lượng của vật lên gấp đôi.','tăng vận tốc ném lên gấp 4 lần.','giảm vận tốc ném đi một nửa.'],'L = v₀√(2h/g) tỉ lệ thuận với v₀.']
});
const NG12=tich([5,8,10,12,15,20,25,30],[.6,.8,1,1.2,2,3,4]).map(([v,t])=>[v,t,5*t*t,v*t]).filter(x=>tk(x[2],x[3]));
const deN=(v,h)=>`Từ độ cao ${so(h)} m so với mặt đất, một vật được ném theo phương ngang với tốc độ ${v} ${MS}. Bỏ qua lực cản của không khí, lấy ${G_} = 10 ${MS2}.`;
BT(12,{
  t:['NB',r=>{const [v,t,h]=r.pick(NG12);return{d:deN(v,h),h:'thời gian rơi của vật',a:t,u:'s',w:[2*t,h/v,t/2,t*t],s:`t = √(2h/g) = √(2·${so(h)}/10) = ${so(t)} s.`}}],
  L:['TH',r=>{const [v,t,h,L]=r.pick(NG12);return{d:deN(v,h),h:'tầm xa của vật',a:L,u:'m',w:[v*h/10,2*L,h+L,v*t*t],s:`t = √(2·${so(h)}/10) = ${so(t)} s; L = v₀t = ${v}·${so(t)} = ${so(L)} m.`}}],
  v0:['TH',r=>{const [v,t,h,L]=r.pick(NG12);return{d:`Một vật được ném ngang từ độ cao ${so(h)} m, chạm đất cách chân đường thẳng đứng qua điểm ném ${so(L)} m.${hinhNem('v₀',so(h)+' m',so(L)+' m')}Bỏ qua lực cản của không khí, lấy ${G_} = 10 ${MS2}.`,h:'tốc độ ném vật',a:v,u:MS,w:[L/h,v*2,L*t,v/2],s:`t = √(2·${so(h)}/10) = ${so(t)} s; v₀ = L/t = ${so(L)}/${so(t)} = ${v} m/s.`}}],
  vd:['VD',r=>{const [v,t,V]=r.pick([[30,4,50],[40,3,50],[15,2,25],[20,1.5,25],[12,.5,13],[24,.7,25],[8,.6,10],[6,.8,10],[24,1,26],[16,1.2,20]]);return{d:deN(v,5*t*t),h:'tốc độ của vật ngay trước khi chạm đất',a:V,u:MS,w:[v+10*t,10*t,v,Math.abs(v-10*t)],s:`v<sub>y</sub> = gt = 10·${so(t)} = ${so(10*t)} m/s; v = √(${v}² + ${so(10*t)}²) = ${V} m/s.`}}],
  goc:['VD',r=>{const [v,a]=r.pick([[10,45],[20,45],[30,45],[15,45]]);return{d:`Một vật được ném ngang với tốc độ ${v} ${MS}. Bỏ qua lực cản của không khí, lấy ${G_} = 10 ${MS2}.`,h:`thời gian từ lúc ném đến khi vận tốc của vật hợp với phương ngang góc ${a}°`,a:v/10,u:'s',w:[v/5,v/20,v/10*1.7],s:`tan45° = v<sub>y</sub>/v₀ = 1 nên gt = v₀, t = ${v}/10 = ${so(v/10)} s.`}}],
  H:['VD',r=>{const [v,a,k]=r.pick(tich([10,20,30,40,12,16],[[30,.25],[90,1],[45,.5]]).map(([v,x])=>[v,x[0],x[1]]).filter(([v,a,k])=>tk(v*v*k/20)));return{d:`Từ mặt đất, một vật được ném ${a===90?'thẳng đứng lên cao':`xiên lên, hợp với phương ngang góc ${a}°,`} với tốc độ ${v} ${MS}. Bỏ qua lực cản của không khí, lấy ${G_} = 10 ${MS2}.`,h:'tầm cao của vật',a:v*v*k/20,u:'m',w:[v*v*k/10,v*v/10,v*v*k/40],s:`H = v₀²sin²α/(2g) = ${v}²·${so(k)}/(2·10) = ${so(v*v*k/20)} m.`}}],
  Lx:['VDC',r=>{const [v,a]=r.pick(tich([10,20,30,12,16,14],[45,15,75]).filter(([v,a])=>tk(v*v*(a===45?1:.5)/10))),k=a===45?1:.5;return{d:`Một quả cầu được ném xiên từ mặt đất với tốc độ ${v} ${MS}, góc ném ${a}° so với phương ngang. Bỏ qua lực cản của không khí, lấy ${G_} = 10 ${MS2}.`,h:'tầm xa của quả cầu',a:v*v*k/10,u:'m',w:[v*v*k/20,v*v*k/5,v*v/10*.75],s:`L = v₀²sin2α/g = ${v}²·sin${2*a}°/10 = ${so(v*v*k/10)} m.`}}],
  bay:['VDC',r=>{const [v,t]=r.pick([[100,10],[150,20],[120,10],[80,8],[90,20],[60,6]]),h=5*t*t;return{d:`Máy bay cứu trợ bay ngang đều ở độ cao ${so(h)} m với tốc độ ${v} ${MS} để thả thùng hàng xuống một điểm trên mặt đất. Bỏ qua lực cản của không khí, lấy ${G_} = 10 ${MS2}.`,h:'khoảng cách theo phương ngang từ máy bay đến điểm đó khi bắt đầu thả hàng',a:v*t,u:'m',w:[v*t/2,v*t*2,h,v*t*1.5],s:`t = √(2·${so(h)}/10) = ${t} s; L = ${v}·${t} = ${so(v*t)} m.`}}]
});
NX(12,{
  pt:['VD',r=>{const v=r.pick([5,10,20]),k=5/(v*v);return{q:`Một vật được ném ngang với tốc độ ${v} m/s, lấy ${G_} = 10 m/s². Chọn gốc toạ độ tại điểm ném, trục Ox theo hướng ném, trục Oy hướng xuống. Phương trình quỹ đạo của vật là`,a:`y = ${so(k)}x${sup(2)}.`,w:[`y = ${so(2*k)}x${sup(2)}.`,`y = ${so(k)}x.`,`y = ${so(4*k)}x${sup(2)}.`],s:`y = gx²/(2v₀²) = 10x²/(2·${v}²) = ${so(k)}x².`}}],
  ss:['TH',r=>{const [a,b]=r.pick([[2,1],[3,1],[3,2]]).map(x=>x*10);return{q:`Từ cùng một độ cao, hai vật được ném ngang với tốc độ lần lượt ${a} m/s và ${b} m/s. Bỏ qua lực cản của không khí. Kết luận nào sau đây đúng?`,a:'Hai vật rơi trong thời gian như nhau, vật thứ nhất bay xa hơn.',w:['Vật thứ nhất rơi lâu hơn và bay xa hơn.','Vật thứ hai rơi lâu hơn, hai vật bay xa như nhau.','Hai vật rơi trong thời gian như nhau và bay xa như nhau.'],s:'t = √(2h/g) không phụ thuộc v₀; L = v₀t tỉ lệ thuận với v₀.'}}]
});
DB(12,{
  d1:['TH',r=>{const [v,t,h,L]=r.pick(NG12.filter(x=>x[1]>=1&&x[0]*1!==5*x[1]));return{d:deN(v,h),i:[
    ['Theo phương ngang, vật chuyển động đều.','Theo phương ngang, vật chuyển động nhanh dần đều.','Không có lực tác dụng theo phương ngang.'],
    [`Thời gian rơi của vật là ${so(t)} s.`,`Thời gian rơi của vật là ${so(2*t)} s.`,`t = √(2·${so(h)}/10) = ${so(t)} s.`],
    [`Tầm xa của vật là ${so(L)} m.`,`Tầm xa của vật là ${so(2*L)} m.`,`L = ${v}·${so(t)} = ${so(L)} m.`],
    ['Nếu tăng tốc độ ném thì thời gian rơi không đổi.','Nếu tăng tốc độ ném thì thời gian rơi tăng.','Thời gian rơi chỉ phụ thuộc h và g.']]}}],
  d2:['VD',r=>{const v=r.pick([20,40]);return{d:`Một quả bóng được đá xiên từ mặt đất với tốc độ ${v} m/s theo phương hợp với phương ngang góc 30°. Bỏ qua lực cản của không khí, lấy ${G_} = 10 m/s².`,i:[
    [`Thành phần vận tốc ban đầu theo phương thẳng đứng là ${v/2} m/s.`,`Thành phần vận tốc ban đầu theo phương thẳng đứng là ${v} m/s.`,`v₀sin30° = ${v}·0,5 = ${v/2} m/s.`],
    [`Bóng lên đến điểm cao nhất sau ${v/20} s.`,`Bóng lên đến điểm cao nhất sau ${v/10} s.`,`t = v₀sinα/g = ${v/2}/10 = ${v/20} s.`],
    [`Độ cao lớn nhất của bóng là ${v*v/80} m.`,`Độ cao lớn nhất của bóng là ${v*v/20} m.`,`H = ${v/2}²/(2·10) = ${v*v/80} m.`],
    ['Tại điểm cao nhất, vận tốc của bóng khác 0.','Tại điểm cao nhất, vận tốc của bóng bằng 0.','Bóng vẫn có thành phần vận tốc theo phương ngang.']]}}]
});
TA(12,{
  t1:['TH',r=>{const [v,t,h,L]=r.pick(NG12);return{d:deN(v,h),p:[
    ['Tính thời gian từ lúc ném đến lúc vật chạm đất.',[['Theo phương thẳng đứng vật rơi tự do: h = gt²/2',.25],[`t = √(2·${so(h)}/10) = ${so(t)} s`,.25]]],
    ['Tính tầm xa của vật.',[['Theo phương ngang vật chuyển động đều: L = v₀t',.25],[`L = ${v}·${so(t)} = ${so(L)} m`,.25]]]]}}],
  t2:['VD',r=>{const [v,t,V]=r.pick([[30,4,50],[40,3,50],[15,2,25],[20,1.5,25],[24,1,26]]);return{d:deN(v,5*t*t),p:[
    ['Tính tốc độ của vật ngay trước khi chạm đất.',[[`t = √(2·${so(5*t*t)}/10) = ${so(t)} s; v<sub>y</sub> = gt = ${so(10*t)} m/s`,.25],[`v = √(${v}² + ${so(10*t)}²) = ${V} m/s`,.25]]],
    ['Nếu tăng tốc độ ném lên gấp đôi thì thời gian rơi và tầm xa thay đổi thế nào?',[['Thời gian rơi không đổi vì chỉ phụ thuộc h và g',.25],['Tầm xa tăng gấp đôi vì L = v₀t',.25]]]]}}]
});
