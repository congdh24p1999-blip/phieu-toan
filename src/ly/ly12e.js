/* ================================================================
   Vật lí 12 – Bổ sung sau lần rà soát 12/2026: đổi thang nhiệt độ (Bài 3), viên đạn nóng lên (Bài 4), nén khí trong động cơ diesel (Bài 12)
   ================================================================ */
LY_G=12;
{
/* ---------------- Bài 3. Kelvin – Celsius – Fahrenheit ---------------- */
const KF=`Biết ${T_} (K) = ${t_} (°C) + 273 và ${t_} (°F) = 1,8·${t_} (°C) + 32.`;
BT(3,{
  kf:['VD',r=>{const c=r.pick([10,15,20,25,27,30,35,40,45,50,60]),x=r.chance(.5),f=1.8*c+32;return x?{d:`Nhiệt độ của một phòng thí nghiệm đo được là ${c+273} K. ${KF}`.replace('Nhiệt độ của một phòng thí nghiệm','Nhiệt độ của một vật'),h:'nhiệt độ đó trong thang Fahrenheit',a:f,u:'°F',w:[1.8*(c+273)-459+20,c+32,1.8*c,f+18],s:`t = ${c+273} − 273 = ${c} °C; t(°F) = 1,8·${c} + 32 = ${so(f)} °F.`}:{d:`Một nhiệt kế dùng thang Fahrenheit chỉ ${so(f)} °F. ${KF}`,h:'nhiệt độ đó trong thang Kelvin',a:c+273,u:'K',w:[f+273,c,c+305,c+253],s:`t = (${so(f)} − 32)/1,8 = ${c} °C; T = ${c} + 273 = ${c+273} K.`}}],
  kd:['TH',r=>{const d=r.pick([5,10,15,20,25,30,35,40]),x=r.chance(.5);return{d:`Trong một ngày, nhiệt độ ngoài trời tăng thêm ${x?d+' °C':so(1.8*d)+' °F'}. ${KF}`,h:`độ tăng nhiệt độ đó tính theo thang ${x?'Fahrenheit':'Kelvin'}`,a:x?1.8*d:d,u:x?'°F':'K',w:x?[1.8*d+32,d,d+32]:[d+273,1.8*d,(1.8*d-32)>0?(1.8*d-32)/1.8:d/1.8,d+32],s:x?`Độ chênh lệch 1 °C ứng với 1,8 °F nên Δt = 1,8·${d} = ${so(1.8*d)} °F (không cộng 32).`:`Độ chênh lệch 1,8 °F ứng với 1 °C, tức là 1 K, nên ΔT = ${so(1.8*d)}/1,8 = ${d} K (không cộng 273).`}}]
});
TA(3,{t3:['TH',r=>{const a=r.pick([15,20,25,30]),b=a+r.pick([10,20,40,50]);return{d:`Một bình nước được đun nóng từ ${a} °C đến ${b} °C. ${KF}`,p:[
  ['Đổi hai nhiệt độ trên sang thang Kelvin.',[[`${a} °C ứng với ${a+273} K`,.25],[`${b} °C ứng với ${b+273} K`,.25]]],
  ['Tính độ tăng nhiệt độ của nước theo thang Kelvin và theo thang Fahrenheit.',[[`ΔT = ${b+273} − ${a+273} = ${b-a} K`,.25],[`Δt = 1,8·${b-a} = ${so(1.8*(b-a))} °F`,.25]]]]}}]});

/* ---------------- Bài 4 (dùng cả Bài 2). Động năng của viên đạn chuyển thành nội năng ---------------- */
/* [tốc độ trước, tốc độ sau, phần trăm động năng mất đi làm nóng đạn, độ tăng nhiệt độ]; chì c = 130 J/(kg·K) */
const DAN=tich([200,250,300,350,400,500],[0,100,150,200],[40,50,60,75,80,100]).filter(([v,u])=>u<v-50).map(([v,u,h])=>[v,u,h,(v*v-u*u)/2*h/100/130]).filter(q=>q[3]>40&&q[3]<300);
BT([4,2],{
  dan:['VDC',r=>{const [v,u,h,a]=r.pick(DAN);return{d:`Một viên đạn chì đang bay với tốc độ ${v} m/s thì ${u?`xuyên qua một tấm gỗ, tốc độ khi ra khỏi tấm gỗ là ${u} m/s`:'cắm vào một tấm gỗ và dừng lại'}. ${h===100?'Toàn bộ':h+'%'} phần động năng bị giảm của viên đạn chuyển thành nội năng làm nóng viên đạn. Nhiệt dung riêng của chì là 130 ${JKK}, coi đạn chưa nóng chảy.`,h:'độ tăng nhiệt độ của viên đạn',a,tr:0,u:'K',w:[a*2,h===100?a/2:a*100/h,u?(v-u)**2/2*h/1e4/1.3:a*.65,v*v/2*h/100/130===a?a*1.4:v*v/2*h/100/130],s:`${h===100?'':so(h/100)+'·'}m(${v}²${u?` − ${u}²`:''})/2 = mcΔT nên ΔT = ${h===100?'':so(h/100)+'·'}${u?`(${v}² − ${u}²)`:v+'²'}/(2·130) ${gan(lam(a,0),a)?'=':'≈'} ${so(lam(a,0))} K.`}}],
  danv:['VDC',r=>{const [h,dT_,v]=r.pick(tich([50,60,80,100],[100,200,300,250,150],[0]).map(([h,d])=>[h,d,Math.sqrt(2*130*d/(h/100))]).filter(x=>x[2]<400));return{d:`Một viên đạn chì đang bay thì cắm vào bức tường và dừng lại. Biết ${h===100?'toàn bộ':h+'%'} động năng của viên đạn chuyển thành nội năng làm viên đạn nóng thêm ${dT_} K. Nhiệt dung riêng của chì là 130 ${JKK}, coi đạn chưa nóng chảy.`,h:'tốc độ của viên đạn ngay trước khi va chạm',a:v,tr:0,u:'m/s',w:[v/1.414,v*1.414,h===100?v/2:v*Math.sqrt(h/100),v*2],s:`${h===100?'':so(h/100)+'·'}mv²/2 = mcΔT nên v = √(2·130·${dT_}${h===100?'':'/'+so(h/100)}) ${gan(lam(v,0),v)?'=':'≈'} ${so(lam(v,0))} m/s.`}}]
});
TA([4,2],{t4:['VDC',r=>{const [v,u,h]=r.pick([[300,100,50],[400,200,50],[300,200,80],[500,300,40],[400,100,60],[250,150,100]]),m=r.pick([5,10,8]),W=m/1e3*(v*v-u*u)/2,a=W*h/100/(m/1e3*130);return{d:`Một viên đạn chì khối lượng ${m} g bay với tốc độ ${v} m/s, xuyên qua một tấm gỗ rồi bay ra với tốc độ ${u} m/s. Biết ${h===100?'toàn bộ':h+'%'} phần động năng bị giảm làm nóng viên đạn. Nhiệt dung riêng của chì là 130 ${JKK}, coi đạn chưa nóng chảy.`,p:[
  ['Tính phần động năng bị giảm của viên đạn và cho biết nội năng của viên đạn tăng do thực hiện công hay truyền nhiệt.',[[`ΔW = ${so(m/1e3)}·(${v}² − ${u}²)/2 = ${so(W)} J`,.25],['Nội năng tăng do thực hiện công (công của lực cản của gỗ)',.25]]],
  ['Tính độ tăng nhiệt độ của viên đạn.',[[`Q = ${h===100?'':h+'%·'}${so(W)} = ${so(W*h/100)} J`.replace(/^Q = (\S+) = \1 J$/,'Q = $1 J'),.25],[`ΔT = Q/(mc) = ${so(W*h/100)}/(${so(m/1e3)}·130) ${gan(lam(a,1),a)?'=':'≈'} ${so(lam(a,1))} K`,.25]]]]}}]});

/* ---------------- Bài 12. Nén khí trong xilanh của động cơ diesel ---------------- */
/* [áp suất đầu (atm), nhiệt độ đầu (K), tỉ số nén, áp suất cuối (atm), nhiệt độ cuối (K)] */
const DIE=tich([1],[300,310,320,330,350],[14,15,16,18,20],[32,36,40,42,45,48,50]).map(([p,T,n,q])=>[p,T,n,q,T*q/p/n]).filter(x=>x[4]>750&&x[4]<1100&&gan(x[4],Math.round(x[4])));
const deDie=([p,T,n],s='')=>`Trong kì nén của một động cơ diesel, không khí trong xilanh ban đầu có áp suất ${p} atm, nhiệt độ ${T} K, được pit-tông nén đến khi thể tích còn bằng ${fr(1,n)} thể tích ban đầu${s}. Coi không khí là khí lí tưởng, lượng khí trong xilanh không đổi.`;
BT(12,{
  die:['VD',r=>{const q=r.pick(DIE),[p,T,n,P,T2]=q,x=r.chance(.5);return{d:deDie(q,x?`, khi đó áp suất của khí là ${P} atm`:`, khi đó nhiệt độ của khí là ${so(T2)} K`),h:`${x?'nhiệt độ':'áp suất'} của khí ở cuối kì nén`,a:x?T2:P,u:x?'K':'atm',w:x?[T*P/10,T*n/10,T2-273,T2*1.25]:[n,n*T2/(T2-T),P*1.5,P/2],s:x?`p₁V₁/T₁ = p₂V₂/T₂ nên T₂ = T₁·(p₂/p₁)·(V₂/V₁) = ${T}·${P}·1/${n} = ${so(T2)} K.`:`p₁V₁/T₁ = p₂V₂/T₂ nên p₂ = p₁·(V₁/V₂)·(T₂/T₁) = ${n}·${so(T2)}/${T} = ${P} atm.`}}],
  dien:['VDC',r=>{const q=r.pick(DIE),[p,T,n,P,T2]=q;return{d:`Trong kì nén của một động cơ diesel, không khí trong xilanh ban đầu có áp suất ${p} atm, nhiệt độ ${T-273} °C, sau khi nén có áp suất ${P} atm, nhiệt độ ${so(T2-273)} °C. Coi không khí là khí lí tưởng, lượng khí trong xilanh không đổi.`,h:'tỉ số giữa thể tích ban đầu và thể tích sau khi nén',a:n,u:'',w:[P*(T-273)/(T2-273),P,n*1.5,n/2],s:`T₁ = ${T} K; T₂ = ${so(T2)} K. V₁/V₂ = (p₂/p₁)·(T₁/T₂) = ${P}·${T}/${so(T2)} = ${n}.`}}]
});
TA(12,{t3:['VD',r=>{const q=r.pick(DIE),[p,T,n,P,T2]=q,t=r.pick([210,220,250]);return{d:deDie(q,`, khi đó áp suất của khí là ${P} atm`),p:[
  ['Viết phương trình liên hệ các thông số trạng thái của khí ở đầu và cuối kì nén. Tính nhiệt độ của khí ở cuối kì nén.',[['p₁V₁/T₁ = p₂V₂/T₂',.25],[`T₂ = ${T}·${P}/${n} = ${so(T2)} K`,.25]]],
  [`Dầu diesel tự bốc cháy ở khoảng ${t} °C. Vì sao khi được phun vào xilanh ở cuối kì nén, dầu cháy mà không cần bugi đánh lửa?`,[[`Nhiệt độ của khí khi đó là ${so(T2)} − 273 = ${so(T2-273)} °C`,.25],[`Nhiệt độ này cao hơn nhiều so với ${t} °C nên dầu phun vào tự bốc cháy`,.25]]]]}}]});
}
