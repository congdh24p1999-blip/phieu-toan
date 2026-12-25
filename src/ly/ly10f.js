/* ================================================================
   Vật lí 10 – Bổ sung sau lần rà soát 12/2026: vật nổi (Bài 19, 34), tàu lượn và con lắc (Bài 26), kim đồng hồ (Bài 31)
   ================================================================ */
LY_G=10;
{
/* ---------------- Bài 19, 34. Phần thể tích chìm của vật nổi ---------------- */
/* [vật, khối lượng riêng, chất lỏng, khối lượng riêng] */
const NOI=[['Một khối gỗ',600,'nước',1000],['Một khối gỗ',700,'nước',1000],['Một khối gỗ',800,'nước',1000],['Một khối nhựa',900,'nước',1000],['Một khối gỗ',500,'nước',1000],['Một khối gỗ',600,'dầu hoả',800],['Một khối gỗ',400,'dầu hoả',800],['Một khối nhựa',920,'nước',1000],['Một tảng băng',927,'nước biển',1030],['Một khối xốp',200,'nước',1000]];
const dN=([v,D,l,Dl])=>`${v} đồng chất có khối lượng riêng ${so(D)} ${KG3} nổi cân bằng trên mặt ${l}. Khối lượng riêng của ${l} là ${so(Dl)} ${KG3}.`;
BT([19,34],{
  vnoi:['VD',r=>{const q=r.pick(NOI),[,D,,Dl]=q,a=D/Dl*100,k=r.chance(.4)&&a!==50;return{d:dN(q),h:`phần thể tích ${k?'nổi':'chìm'} của vật so với thể tích của cả vật`,a:k?100-a:a,u:'%',w:[k?a:100-a,(k?100-a:a)/2,(k?100-a:a)+5,(k?100-a:a)-6],s:`Vật nổi cân bằng: P = F, tức là ρ·V·g = ρ₀·V<sub>chìm</sub>·g nên V<sub>chìm</sub>/V = ${so(D)}/${so(Dl)} = ${so(a)}%.${k?` Phần nổi: 100% − ${so(a)}% = ${so(100-a)}%.`:''}`}}],
  vrieng:['VD',r=>{const [h,x]=r.pick([[20,4],[20,5],[10,3],[10,2],[25,5],[15,3],[20,8],[10,4],[12,3],[16,4]]),D=1e3*(h-x)/h;return{d:`Một khối gỗ hình hộp chữ nhật cao ${h} cm nổi thẳng đứng, cân bằng trên mặt nước, phần nhô lên khỏi mặt nước cao ${x} cm. Khối lượng riêng của nước là ${so(1e3)} ${KG3}.`,h:'khối lượng riêng của gỗ',a:D,u:KG3,w:[1e3*x/h,1e3*h/(h+x),D-100,D+100],s:`Phần chìm cao ${h} − ${x} = ${h-x} cm. P = F nên ρ·${h} = 1&nbsp;000·${h-x}, ρ = ${so(D)} kg/m³.`}}],
  vthem:['VDC',r=>{const [S,h,D]=r.pick([[1,.2,600],[2,.1,700],[1.5,.2,800],[2,.2,600],[4,.1,500],[3,.2,700],[2,.3,800]]),a=S*h*(1e3-D);return{d:`Một tấm gỗ phẳng có diện tích mặt đáy ${so(S)} m², dày ${so(h)} m, khối lượng riêng ${D} ${KG3}, nổi trên mặt nước. Khối lượng riêng của nước là ${so(1e3)} ${KG3}.`,h:'khối lượng lớn nhất của vật có thể đặt lên tấm gỗ mà mặt trên tấm gỗ vừa ngang mặt nước',a,u:'kg',w:[S*h*D,S*h*1e3,a/2,a*2],s:`Khi tấm gỗ chìm vừa hết: (m + ρV)g = ρ₀Vg. V = ${so(S)}·${so(h)} = ${so(S*h)} m³ nên m = ${so(S*h)}·(1&nbsp;000 − ${D}) = ${so(a)} kg.`}}]
});
TA([19,34],{t3:['VD',r=>{const [,D,l,Dl]=r.pick(NOI.filter(q=>/gỗ/.test(q[0]))),V=r.pick([500,1000,2000]),m=D*V*1e-6,Vc=V*D/Dl;return{d:`Một khối gỗ đồng chất có thể tích ${so(V)} cm³, khối lượng riêng ${D} ${KG3}, được thả vào ${l} có khối lượng riêng ${so(Dl)} ${KG3}. Lấy ${G_} = 10 ${MS2}.`,p:[
  ['Vì sao khối gỗ nổi? Khi khối gỗ nằm cân bằng trên mặt chất lỏng, có những lực nào tác dụng lên nó, độ lớn của chúng có quan hệ gì?',[[`Khối lượng riêng của gỗ nhỏ hơn của ${l} nên khi chìm hoàn toàn, lực đẩy Archimedes lớn hơn trọng lượng, khối gỗ nổi lên`,.25],['Trọng lực và lực đẩy Archimedes cân bằng nhau, có độ lớn bằng nhau',.25]]],
  ['Tính độ lớn lực đẩy Archimedes và thể tích phần gỗ chìm khi khối gỗ nằm cân bằng.',[[`F = P = ${D}·${so(V)}·10⁻⁶·10 = ${so(10*m)} N`,.25],[`V<sub>chìm</sub> = F/(ρ₀g) = ${so(10*m)}/(${so(Dl)}·10) = ${so(Vc)}·10⁻⁶ m³ = ${so(Vc)} cm³`,.25]]]]}}]});

/* ---------------- Bài 26. Tàu lượn, con lắc ---------------- */
/* đường ray: A (cao hA), B (thấp nhất, sát đất), C (cao hC); chữ ghi độ cao tuỳ chọn */
function hinhTau(ha,hc){
  const y0=124,yA=22,yC=70;let s=dT(16,y0,276,y0,1.2);for(let i=0;i<20;i++)s+=dT(24+i*13,y0,18+i*13,y0+6,.6);
  s+=`<path d="M30,${yA} H58 C100,${yA} 96,${y0-4} 132,${y0-4} C166,${y0-4} 164,${yC} 200,${yC} C228,${yC} 232,100 268,104" fill="none" stroke="#000" stroke-width="1.8"/>`;
  s+=`<rect x="40" y="${yA-11}" width="16" height="8" fill="#ccc" stroke="#000"/><circle cx="44" cy="${yA-2}" r="2" fill="#000"/><circle cx="52" cy="${yA-2}" r="2" fill="#000"/>`;
  const cao=(x,y,t)=>dT(x,y+2,x,y0-2,.8)+muiT(x,y+1,-Math.PI/2,3.5)+muiT(x,y0-1,Math.PI/2,3.5)+nX(x+5,(y+y0)/2+4,t);
  s+=cao(34,yA,ha)+cao(200,yC,hc)+nX(66,yA-5,'A','font-weight="bold"')+nX(132,y0-10,'B',nG+' font-weight="bold"')+nX(200,yC-7,'C',nG+' font-weight="bold"');
  return svgH(290,136,'Đường ray của tàu lượn',s);
}
const TAU=[[25,20,10],[30,10,20],[20,15,10],[12.2,5,12],[20,7.2,16],[15,3.75,15],[36.2,20,18],[10,6.8,8],[25,17.8,12],[40,20,20],[18,5.2,16]]; /* [hA, hC, tốc độ tại C] với g = 10 */
const dTau=([a,c],m)=>`Một tàu lượn ${m?`khối lượng ${so(m)} kg `:''}trượt không vận tốc ban đầu từ vị trí A cao ${so(a)} m xuống vị trí thấp nhất B (sát mặt đất) rồi lên đỉnh C cao ${so(c)} m như hình dưới. Bỏ qua ma sát và lực cản của không khí, lấy ${G_} = 10 ${MS2}.${hinhTau(so(a)+' m',so(c)+' m')}`;
BT(26,{
  tau:['VD',r=>{const q=r.pick(TAU),[a,c,v]=q;return{d:dTau(q),h:'tốc độ của tàu khi qua C',a:v,u:MS,w:[Math.sqrt(20*a),Math.sqrt(20*c),v/2,v*1.41],s:`Cơ năng bảo toàn: mgh<sub>A</sub> = mgh<sub>C</sub> + mv²/2 nên v = √(2g(h<sub>A</sub> − h<sub>C</sub>)) = √(2·10·(${so(a)} − ${so(c)})) = ${v} m/s.`}}],
  tauc:['VDC',r=>{const [hB,v0,vC]=r.pick([[20,2,12],[15,4,14],[25,6,10],[10,6,8],[12,5,13],[16,4,12],[30,10,20],[8,6,10]]),h=hB+(v0*v0-vC*vC)/20;return{d:`Một tàu lượn đi qua vị trí A ở độ cao ${hB} m với tốc độ ${v0} ${MS}, sau đó đi qua vị trí C với tốc độ ${vC} ${MS}. Bỏ qua ma sát và lực cản của không khí, lấy ${G_} = 10 ${MS2}.`,h:'độ cao của vị trí C',a:h,u:'m',w:[hB-h,vC*vC/20,hB-vC*vC/20,(vC*vC-v0*v0)/10],s:`gh<sub>A</sub> + v<sub>A</sub>²/2 = gh<sub>C</sub> + v<sub>C</sub>²/2 nên h<sub>C</sub> = ${hB} + (${v0}² − ${vC}²)/(2·10) = ${so(h)} m.`}}],
  clh:['TH',r=>{const [v,h]=r.pick([[2,.2],[1,.05],[3,.45],[4,.8],[1.2,.072],[1.6,.128],[2.4,.288],[1.4,.098]].filter(x=>tk(x[1]*100)));return{d:`Một con lắc gồm vật nhỏ treo vào sợi dây nhẹ, không dãn. Khi đi qua vị trí thấp nhất, vật có tốc độ ${so(v)} ${MS}. Bỏ qua lực cản của không khí, lấy ${G_} = 10 ${MS2}.`,h:'độ cao lớn nhất mà vật đạt được so với vị trí thấp nhất',a:h*100,u:'cm',w:[h*200,h*50,v*10],s:`mv²/2 = mgh nên h = v²/(2g) = ${so(v)}²/20 = ${so(h)} m = ${so(h*100)} cm.`}}],
  clg:['VDC',r=>{const [L,v,g]=r.pick([[.4,2,60],[.9,3,60],[1.6,4,60],[2.5,5,60],[.2,2,90],[.8,4,90],[.45,3,90],[1.25,5,90]]);return{d:`Một con lắc gồm vật nhỏ treo vào sợi dây nhẹ, không dãn, dài ${so(L)} m. Từ vị trí cân bằng (dây thẳng đứng), truyền cho vật tốc độ ${v} ${MS} theo phương ngang. Bỏ qua lực cản của không khí, lấy ${G_} = 10 ${MS2}.`,h:'góc lệch lớn nhất của dây so với phương thẳng đứng',a:g,u:'°',w:[30,45,60,90,120],s:`mv²/2 = mgL(1 − cosα) nên cosα = 1 − v²/(2gL) = 1 − ${v*v}/(20·${so(L)}) = ${so(1-v*v/20/L)}, α = ${g}°.`}}]
});
DB(26,{d3:['VD',r=>{const q=r.pick(TAU.filter(q=>gan(q[0]*10,Math.round(q[0]*10)))),[a,c,v]=q,m=r.pick([400,500,600]);return{d:dTau(q,m)+' Chọn mốc thế năng tại mặt đất.',i:[
  [`Cơ năng của tàu tại A là ${so(m*10*a/1e3)} kJ.`,`Cơ năng của tàu tại A là ${so(m*a/1e3)} kJ.`,`W = mgh = ${m}·10·${so(a)} = ${so(m*10*a)} J.`],
  ['Tốc độ của tàu đạt giá trị lớn nhất tại B.','Tốc độ của tàu đạt giá trị lớn nhất tại C.','Tại B thế năng nhỏ nhất nên động năng lớn nhất.'],
  [`Khi qua C, tàu có tốc độ ${v} m/s.`,`Khi qua C, tàu có tốc độ ${v/2} m/s.`,`v = √(2·10·(${so(a)} − ${so(c)})) = ${v} m/s.`],
  ['Nếu tăng khối lượng của tàu thì tốc độ tại C không đổi.','Nếu tăng khối lượng của tàu lên gấp đôi thì tốc độ tại C giảm một nửa.','Trong biểu thức v = √(2g(h_A − h_C)) không có khối lượng.'.replace(/h_([AC])/g,'h<sub>$1</sub>')]]}}]});
TA(26,{
  t3:['VD',r=>{const q=r.pick(TAU.filter(q=>Number.isInteger(q[0])&&q[2]>=10)),[a,c,v]=q,m=r.pick([400,500,600]),k=r.pick([.05,.1]),W=m*10*a;return{d:dTau(q,m)+' Chọn mốc thế năng tại mặt đất.',p:[
    ['Tính cơ năng của tàu tại A và tốc độ của tàu khi qua C.',[[`W = mgh<sub>A</sub> = ${m}·10·${a} = ${so(W)} J`,.25],[`v<sub>C</sub> = √(2·10·(${a} − ${so(c)})) = ${v} m/s`,.25]]],
    [`Thực tế, khi đến B cơ năng của tàu đã giảm ${k*100}% do ma sát và lực cản. Tính động năng của tàu tại B.`,[[`Phần cơ năng giảm: ${k*100}%·${so(W)} = ${so(W*k)} J`,.25],[`Tại B thế năng bằng 0 nên W<sub>đ</sub> = ${so(W)} − ${so(W*k)} = ${so(W*(1-k))} J`,.25]]]]}}],
  t4:['VD',r=>{const [L,v]=r.pick([[.4,2],[.9,3],[1.6,4],[2.5,5]]),m=r.pick([.1,.2,.4]);return{d:`Một con lắc gồm vật nhỏ khối lượng ${so(m*1e3)} g treo vào sợi dây nhẹ, không dãn, dài ${so(L)} m. Kéo vật đến vị trí dây hợp với phương thẳng đứng góc 60° rồi thả nhẹ. Bỏ qua lực cản, lấy ${G_} = 10 ${MS2}, chọn mốc thế năng tại vị trí thấp nhất của vật.`,p:[
    ['Tính cơ năng của vật.',[[`h = L(1 − cos60°) = ${so(L)}·0,5 = ${so(L/2)} m`,.25],[`W = mgh = ${so(m)}·10·${so(L/2)} = ${so(m*10*L/2)} J`,.25]]],
    ['Tính tốc độ của vật khi qua vị trí thấp nhất và độ cao của vật khi động năng bằng thế năng.',[[`mv²/2 = W nên v = √(2·10·${so(L/2)}) = ${v} m/s`,.25],[`W<sub>đ</sub> = W<sub>t</sub> thì W<sub>t</sub> = W/2, độ cao bằng ${so(L/2)}/2 = ${so(L/4)} m`,.25]]]]}}]
});

/* ---------------- Bài 31. Kim giờ, kim phút, kim giây ---------------- */
BT(31,{
  kgo:['TH',r=>{const [k,d,t,u]=r.pick([['kim giờ',30,2,'giờ'],['kim giờ',30,3,'giờ'],['kim giờ',30,1.5,'giờ'],['kim giờ',30,2.5,'giờ'],['kim phút',6,10,'phút'],['kim phút',6,15,'phút'],['kim phút',6,25,'phút'],['kim phút',6,35,'phút'],['kim giây',6,20,'giây'],['kim giây',6,40,'giây']]);return{d:`Coi các kim của đồng hồ quay đều. Xét ${k} của một đồng hồ trong khoảng thời gian ${so(t)} ${u}.`,h:`độ dịch chuyển góc của ${k} trong khoảng thời gian đó`,a:d*t,u:'°',w:[d===30?6*t*5===d*t?d*t/2:15*t:30*t,d*t*2,d*t/3,d*t+30],s:`${hoa1(k)} quay một vòng (360°) hết ${k==='kim giờ'?'12 giờ, mỗi giờ quay 30°':k==='kim phút'?'60 phút, mỗi phút quay 6°':'60 giây, mỗi giây quay 6°'}. Độ dịch chuyển góc: ${so(t)}·${d}° = ${so(d*t)}°.`}}],
  kts:['VD',r=>{const [a,b,k,n]=r.pick([['kim phút','kim giờ',12,'T(kim giờ) = 12 h, T(kim phút) = 1 h'],['kim giây','kim phút',60,'T(kim phút) = 60 phút, T(kim giây) = 1 phút']]),[x,y]=r.pick([[12,8],[15,10],[10,8],[6,4],[9,6],[4,3],[5,4]]),v=k*x/y;return{d:`Một đồng hồ có ${a} dài ${x} cm, ${b} dài ${y} cm, các kim quay đều.`,h:`tỉ số giữa tốc độ của đầu ${a} và tốc độ của đầu ${b}`,a:v,u:'',w:[k,x/y,k*y/x,k*x/y/2],s:`v = 2πr/T; ${n}. Tỉ số: (${x}/${y})·${k} = ${so(v)}.`}}],
  kgap:['VDC',r=>{const H=r.pick([1,2,3,4,5,6,7,8]),a=60*H/11;return{d:`Lúc ${H} giờ đúng, kim giờ và kim phút của một đồng hồ hợp với nhau một góc. Coi các kim quay đều.`,h:'thời gian ngắn nhất kể từ lúc đó để kim phút đuổi kịp và trùng với kim giờ',a,tr:1,u:'phút',w:[5*H,60*H/12.8,60*H/10,a*1.5],s:`Lúc ${H} giờ, kim phút ở sau kim giờ ${30*H}°. Mỗi phút kim phút quay 6°, kim giờ quay 0,5° nên t = ${30*H}/(6 − 0,5) ≈ ${so(lam(a,1))} phút.`}}]
});
NX(31,{kom:['TH',r=>{const L=[['kim giờ',`${fr('2π',so(43200))} rad/s`],['kim phút',`${fr('2π',so(3600))} rad/s`],['kim giây',`${fr('2π','60')} rad/s`]],i=r.int(0,2);return{q:`Tốc độ góc của ${L[i][0]} đồng hồ là`,a:L[i][1]+'.',w:[...L.filter((_,j)=>j!==i).map(x=>x[1]+'.'),`${fr('2π',so(86400))} rad/s.`],s:`ω = 2π/T; ${L[i][0]} quay một vòng hết ${['12 h = 43&nbsp;200 s','1 h = 3&nbsp;600 s','60 s'][i]}.`}}]});
DB(31,{d3:['TH',r=>{const [p,g]=r.pick([[10,8],[12,8],[15,10],[6,4],[9,6]]);return{d:`Một đồng hồ treo tường có kim phút dài ${p} cm, kim giờ dài ${g} cm. Coi các kim quay đều.`,i:[
  ['Chu kì quay của kim giờ là 12 giờ.','Chu kì quay của kim giờ là 24 giờ.','Kim giờ quay một vòng mặt đồng hồ hết 12 giờ.'],
  ['Tốc độ góc của kim phút lớn gấp 12 lần tốc độ góc của kim giờ.','Tốc độ góc của kim phút lớn gấp 60 lần tốc độ góc của kim giờ.','ω = 2π/T; T(kim giờ) = 12·T(kim phút).'],
  [`Tốc độ của đầu kim phút lớn gấp ${so(12*p/g)} lần tốc độ của đầu kim giờ.`,`Tốc độ của đầu kim phút lớn gấp ${so(p/g)} lần tốc độ của đầu kim giờ.`,`v = ωr nên tỉ số là 12·${p}/${g} = ${so(12*p/g)}.`],
  ['Trong 20 phút, kim phút quay được góc 120°.','Trong 20 phút, kim phút quay được góc 20°.','360°·20/60 = 120°.']]}}]});
TA(31,{t3:['VD',r=>{const [p,g]=r.pick([[10,8],[12,9],[15,10],[12,8],[9,6]]),wp=2*Math.PI/3600,wg=wp/12;return{d:`Một đồng hồ có kim phút dài ${p} cm, kim giờ dài ${g} cm. Coi các kim quay đều.`,p:[
  ['Tính tốc độ góc của kim phút và kim giờ (theo rad/s).',[[`Kim phút: ω = 2π/3&nbsp;600 ≈ ${so(lam(wp*1e3,2))}·10⁻³ rad/s`,.25],[`Kim giờ: ω = 2π/43&nbsp;200 ≈ ${so(lam(wg*1e4,2))}·10⁻⁴ rad/s`,.25]]],
  ['Tính tỉ số giữa tốc độ của đầu kim phút và đầu kim giờ.',[['v = ωr nên tỉ số bằng (ω<sub>p</sub>/ω<sub>g</sub>)·(r<sub>p</sub>/r<sub>g</sub>)',.25],[`= 12·${p}/${g} = ${so(12*p/g)}`,.25]]]]}}]});
}
