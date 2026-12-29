/* Góc nội tiếp: đổi số đo cung nhỏ AB, kéo C chạy trên đường tròn */
{
const X=175,Y=215,R=135,P=g=>{const [c,s]=simD(g);return[X+R*c,Y+R*s]},ngoai=(g,s,m)=>{const [c,d]=simD(g),[x,y]=P(g);return simCham(x,y,s,m,c*20,d*20+5)};
/* cung nhỏ AB nằm dưới, A ở 270 − a/2, B ở 270 + a/2; C ở góc 270 + a/2 + … tính theo x từ B đi ngược chiều kim đồng hồ */
const lon=(a,x)=>x>270+a/2||x<270-a/2,goc=(a,x)=>lon(a,x)?a/2:180-a/2;
moPhong({a:100,x:110,dap:[[70,100],[180,90],[100,270]],oa:v=>v+'°',ox:v=>v+'°',
  chan:(a,x)=>{x=((x%360)+360)%360;for(const g of [270-a/2,270+a/2])if(Math.abs(x-g)<8)x=x<g?g-8:g+8;return[a,((x%360)+360)%360]},
  keo:(u,v)=>Math.round(Math.atan2(Y-v,u-X)*180/Math.PI/5)*5,
  ve(a,x){const A=P(270-a/2),B=P(270+a/2),C=P(x),L=lon(a,x),g=goc(a,x),bi=L?simCung(X,Y,R,270-a/2,270+a/2):simCung(X,Y,R,270+a/2-360,270-a/2);
    return{svg:`<circle cx="${X}" cy="${Y}" r="${R}" class="t"/><path d="${bi}" class="p" style="stroke-width:6"/><path d="M${A}L${X} ${Y}L${B}" class="l" style="stroke:var(--muted);stroke-dasharray:5 4"/><path d="M${A}L${C}L${B}" class="c"/>${simCham(X,Y,'O','var(--muted)',14,-8)}${ngoai(270-a/2,'A','var(--pen)')}${ngoai(270+a/2,'B','var(--pen)')}${ngoai(x,'C','var(--accent)')}`,
      chu:`Cung bị chắn (tô đỏ) có số đo <b>${L?a:360-a}°</b>.<br>Góc nội tiếp ∠ACB = ${L?a:360-a}° : 2 = <b>${simSo(g)}°</b>.<br>${L?`Góc ở tâm ∠AOB = ${a}°. Kéo C trên cung lớn, ∠ACB không đổi.`:'C nằm trên cung nhỏ nên góc chắn cung lớn AB.'}`}},
  tt:[['Kéo để ∠ACB = 35°.',(a,x)=>goc(a,x)===35],['Kéo để ∠ACB là góc vuông. Khi đó AB là gì của đường tròn?',(a,x)=>goc(a,x)===90],['Đưa C sang cung nhỏ để ∠ACB là góc tù.',(a,x)=>goc(a,x)>90]]});
}
