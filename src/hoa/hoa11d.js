/* ================================================================
   Hoá học 11 – Bổ sung sau lần rà soát 12/2026: hiệu suất tổng hợp ammonia tính từ tỉ khối của hỗn hợp khí (Bài 5, dùng cả kiến thức Bài 1)
   ================================================================ */
LY_G=11;
{
/* [số mol N2, số mol H2 ban đầu, tỉ khối hơi so với H2 trước, sau, hiệu suất %]; chọn sẵn để các số đều gọn */
const NH=[[1,4,3.6,4,25],[1,4,3.6,4.5,50],[1,9,2.3,2.5,40],[1,3,4.25,5,30],[2,3,6.2,7.75,50]];
const kNH=([a,b,d1,d2,h])=>{const n=a+b,x=(n-n*d1/d2)/2;return gan((28*a+2*b)/n,2*d1)&&gan(x/Math.min(a,b/3)*100,h)};
const giaiNH=([a,b,d1,d2,h])=>{const n=a+b,n2=n*d1/d2,x=(n-n2)/2,N=a<=b/3;return{n,n2,x,N,gh:Math.min(a,b/3)}};
BT([5,1],{hstk:['VDC',r=>{const q=r.pick(NH),[a,b,d1,d2,h]=q,{n,n2,x,N,gh}=giaiNH(q);return{d:`Hỗn hợp X gồm N2 và H2 có tỉ khối so với H2 bằng ${so(d1)}. Nung nóng X trong bình kín có xúc tác Fe để xảy ra phản ứng N2(g) + 3H2(g) <-> 2NH3(g), thu được hỗn hợp Y có tỉ khối so với H2 bằng ${so(d2)}.`,h:'hiệu suất của phản ứng tổng hợp NH3',a:h,u:'%',w:[h*2>=100?h/2:h*2,h+10,h-5,h+15],k:()=>kNH(q),s:`M(X) = ${so(2*d1)} nên n(N₂) : n(H₂) = ${a} : ${b}. Lấy ${a} mol N₂ và ${b} mol H₂. Khối lượng không đổi: n(Y) = ${n}·${so(d1)}/${so(d2)} = ${so(n2)} mol. Số mol khí giảm = 2·n(N₂ phản ứng) = ${so(lam(n-n2,4))} nên n(N₂ phản ứng) = ${so(x)} mol. ${N?(gan(a,b/3)?'N₂ và H₂ vừa đủ theo tỉ lệ':'H₂ dư, tính theo N₂')+`: H = ${so(x)}/${a}`:`N₂ dư, tính theo H₂: H = 3·${so(x)}/${b}`} = ${h}%.`}}]});
TA([5,1],{t3:['VDC',r=>{const q=r.pick(NH),[a,b,d1,d2,h]=q,{n,n2,x,N}=giaiNH(q);return{d:`Nung nóng ${n} mol hỗn hợp X gồm N2 và H2 (tỉ khối so với H2 bằng ${so(d1)}) trong bình kín có xúc tác Fe, sau một thời gian thu được hỗn hợp Y có tỉ khối so với H2 bằng ${so(d2)}.`,k:()=>kNH(q),p:[
  ['Tính số mol N2 và H2 trong X.',[[`n(N2) + n(H2) = ${n}; 28·n(N2) + 2·n(H2) = ${n}·${so(2*d1)} = ${so(n*2*d1)}`,.25],[`n(N2) = ${a} mol; n(H2) = ${b} mol`,.25]]],
  ['Tính hiệu suất của phản ứng tổng hợp NH3.',[[`N2 + 3H2 <-> 2NH3; n(Y) = ${so(n*2*d1)}/${so(2*d2)} = ${so(n2)} mol, số mol khí giảm ${so(lam(n-n2,4))} mol nên n(N2 phản ứng) = ${so(x)} mol`,.25],[N?`H = ${so(x)}/${a}·100% = ${h}% (${gan(a,b/3)?'tính theo N2 hoặc H2':'H2 dư, tính theo N2'})`:`H = 3·${so(x)}/${b}·100% = ${h}% (N2 dư, tính theo H2)`,.25]]]]}}]});
}
