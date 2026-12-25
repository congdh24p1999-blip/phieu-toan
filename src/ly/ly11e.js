/* ================================================================
   Vật lí 11 – Bổ sung sau lần rà soát 12/2026: đoạn mạch vừa nối tiếp vừa song song (Bài 23)
   ================================================================ */
LY_G=11;
{
/* Hai nhánh mắc song song, mỗi nhánh gồm các điện trở nối tiếp: L = [['R₁','R₂'],['R₃']] */
function hinhNhanh(L){
  const x1=56,x2=244,Y=[34,82],ch=(x,y)=>`<circle cx="${x}" cy="${y}" r="2.4" fill="#000"/>`;let s=dT(18,58,x1,58)+dT(x2,58,282,58)+dT(x1,Y[0],x1,Y[1])+dT(x2,Y[0],x2,Y[1])+ch(x1,58)+ch(x2,58)+ch(18,58)+ch(282,58)+nX(18,48,'A',nG)+nX(282,48,'B',nG);
  L.forEach((n,i)=>{s+=dT(x1,Y[i],x2,Y[i]);n.forEach((t,j)=>{const x=x1+(x2-x1)*(j+.5)/n.length;s+=`<rect x="${x-20}" y="${Y[i]-6}" width="40" height="12" fill="#fff" stroke="#000" stroke-width="1.3"/>`+nX(x,i?Y[i]+20:Y[i]-11,t,nG)})});
  return svgH(300,110,'Đoạn mạch gồm hai nhánh song song',s);
}
/* (R1 nt R2) // R3: [R1, R2, R3, R tương đương] */
const M1=[[2,4,3,2],[1,3,4,2],[4,8,6,4],[4,6,10,5],[5,7,6,4],[2,8,10,5],[10,20,15,10],[3,3,3,2],[6,14,30,12],[12,18,20,12],[5,10,30,10],[8,12,20,10]],R1_=R_+sub(1),R2_=R_+sub(2),R3_=R_+sub(3),R4_=R_+sub(4);
const deM1=([a,b,c])=>`Cho đoạn mạch AB như hình dưới, trong đó ${R1_} = ${a} Ω, ${R2_} = ${b} Ω, ${R3_} = ${c} Ω.${hinhNhanh([['R₁','R₂'],['R₃']])}`;
const M1U=M1.flatMap(q=>[1,1.5,2,3,.5].map(J=>[...q,J*q[3],J])).filter(([a,b,c,k,U,J])=>Number.isInteger(U)&&U>=3&&U<=48&&tk(J,U/(a+b),U/c,U/(a+b)*a,U/(a+b)*b));
/* (R1 nt R2) // (R3 nt R4), hiệu điện thế U_MN giữa hai điểm giữa */
BT(23,{
  mhr:['TH',r=>{const q=r.pick(M1),[a,b,c,k]=q;return{d:deM1(q),h:'điện trở tương đương của đoạn mạch',a:k,u:'Ω',w:[a+b+c,a+b,a+b*c/(b+c),2*k],s:`R₁₂ = ${a} + ${b} = ${a+b} Ω; R = R₁₂·R₃/(R₁₂ + R₃) = ${a+b}·${c}/(${a+b} + ${c}) = ${k} Ω.`}}],
  mhu:['VD',r=>{const q=r.pick(M1U),[a,b,c,k,U,J]=q,i=r.int(0,1),I1=U/(a+b);return{d:deM1(q)+`Đặt vào hai đầu đoạn mạch hiệu điện thế ${U} V.`,h:i?`hiệu điện thế giữa hai đầu ${R2_}`:'cường độ dòng điện trong mạch chính',a:i?I1*b:J,u:i?'V':'A',w:i?[U,I1*a===I1*b?U/4:I1*a,J*b]:[I1,U/c,U/(a+b+c)],s:i?`I₁₂ = U/(R₁ + R₂) = ${U}/${a+b} = ${so(I1)} A; U₂ = I₁₂R₂ = ${so(I1)}·${b} = ${so(I1*b)} V.`:`R = ${a+b}·${c}/(${a+b} + ${c}) = ${k} Ω; I = U/R = ${U}/${k} = ${so(J)} A.`}}],
  mhx:['VDC',r=>{const q=r.pick(M1U.filter(q=>q[2]!==q[0]+q[1])),[a,b,c,k,U,J]=q;return{d:`Cho đoạn mạch AB như hình dưới, trong đó ${R1_} = ${a} Ω, ${R2_} = ${b} Ω.${hinhNhanh([['R₁','R₂'],['R₃']])}Khi đặt vào hai đầu đoạn mạch hiệu điện thế ${U} V thì cường độ dòng điện trong mạch chính là ${so(J)} A.`,h:`giá trị của ${R3_}`,a:c,u:'Ω',w:[k,a+b,U/J+a,c*2],s:`I₁₂ = ${U}/(${a} + ${b}) = ${so(U/(a+b))} A; I₃ = ${so(J)} − ${so(U/(a+b))} = ${so(U/c)} A; R₃ = ${U}/${so(U/c)} = ${c} Ω.`}}]
});
DB(23,{d3:['VD',r=>{const q=r.pick(M1U.filter(q=>q[2]!==q[0]+q[1])),[a,b,c,k,U,J]=q,I1=U/(a+b);return{d:deM1(q)+`Đặt vào hai đầu đoạn mạch hiệu điện thế ${U} V.`,i:[
  [`${R1_} và ${R2_} mắc nối tiếp với nhau.`,`${R1_} và ${R2_} mắc song song với nhau.`,'R₁, R₂ nằm trên cùng một nhánh; nhánh này mắc song song với R₃.'],
  [`Điện trở tương đương của đoạn mạch là ${k} Ω.`,`Điện trở tương đương của đoạn mạch là ${a+b+c} Ω.`,`${a+b}·${c}/(${a+b} + ${c}) = ${k} Ω.`],
  [`Hiệu điện thế giữa hai đầu ${R3_} là ${U} V.`,`Hiệu điện thế giữa hai đầu ${R3_} là ${so(I1*b)} V.`,'R₃ mắc trực tiếp vào hai điểm A, B.'],
  [`Cường độ dòng điện qua ${R1_} là ${so(I1)} A.`,`Cường độ dòng điện qua ${R1_} là ${so(J)} A.`,`I₁ = ${U}/(${a} + ${b}) = ${so(I1)} A, còn ${so(J)} A là cường độ dòng điện mạch chính.`]]}}]});
TA(23,{t4:['VDC',r=>{const [a,b,c,d,U]=r.pick([[2,4,3,3,12],[1,3,2,2,8],[4,8,6,6,24],[3,6,4,5,18],[2,6,5,5,20],[1,5,3,9,12],[2,8,4,6,20],[5,10,6,24,30]]),I1=U/(a+b),I2=U/(c+d),V=Math.abs(I2*c-I1*a),k=(a+b)*(c+d)/(a+b+c+d);return{d:`Cho đoạn mạch AB như hình dưới, trong đó ${R1_} = ${a} Ω, ${R2_} = ${b} Ω, ${R3_} = ${c} Ω, ${R4_} = ${d} Ω. Hiệu điện thế ${U_+sub('AB')} = ${U} V.${hinhNhanh([['R₁','R₂'],['R₃','R₄']])}`,p:[
  ['Tính điện trở tương đương của đoạn mạch.',[[`R₁₂ = ${a+b} Ω; R₃₄ = ${c+d} Ω; R = ${a+b}·${c+d}/(${a+b} + ${c+d}) ${gan(lam(k,2),k)?'=':'≈'} ${so(lam(k,2))} Ω`,.25]]],
  ['Tính cường độ dòng điện qua mỗi nhánh.',[[`I₁₂ = ${U}/${a+b} = ${so(I1)} A`,.25],[`I₃₄ = ${U}/${c+d} = ${so(I2)} A`,.25]]],
  [`Gọi M là điểm nối ${R1_} với ${R2_}, N là điểm nối ${R3_} với ${R4_}. Tính độ lớn hiệu điện thế giữa M và N.`,[[`|U<sub>MN</sub>| = |U<sub>AN</sub> − U<sub>AM</sub>| = |${so(I2)}·${c} − ${so(I1)}·${a}| = ${so(V)} V`,.25]]]]}}]});
}
