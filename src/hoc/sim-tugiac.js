/* Tứ giác nội tiếp: A, B, C cố định trên đường tròn, kéo D vào trong, ra ngoài hoặc đúng trên đường tròn */
{
const X=175,Y=190,R=125,P=(g,k=1)=>{const [c,s]=simD(g);return[X+k*R*c,Y+k*R*s]},A=P(195),B=P(80),C=P(335),
  goc=(d,k)=>{const D=P(d,k/100),u=[A[0]-D[0],A[1]-D[1]],v=[C[0]-D[0],C[1]-D[1]];return Math.round(Math.acos((u[0]*v[0]+u[1]*v[1])/Math.hypot(...u)/Math.hypot(...v))*180/Math.PI)};
moPhong({a:275,x:130,dap:[[275,100],[275,75],[275,140]],oa:v=>v+'°',ox:v=>v===100?'trên đường tròn':v<100?'bên trong':'bên ngoài',
  ve(d,k){const D=P(d,k/100),g=goc(d,k),t=70+g,[c,s]=simD(d);
    return{svg:`<circle cx="${X}" cy="${Y}" r="${R}" class="${k===100?'d':'t'}"/><path d="M${A}L${B}L${C}L${D}Z" class="c" style="stroke-linejoin:round"/>${simCham(X,Y,'O','var(--muted)',14,-8)}${simCham(...A,'A','var(--ink)',-18,6)}${simCham(...B,'B','var(--ink)',4,-13)}${simCham(...C,'C','var(--ink)',18,6)}${simCham(...D,'D',k===100?'var(--ok)':'var(--pen)',c*20,s*20+6)}`,
      chu:`∠B = 70°, ∠D ${k===100?'=':'≈'} ${g}°.<br>∠B + ∠D ${k===100?'=':'≈'} <b>${t}°</b>${k===100?'.<br>D nằm trên đường tròn: ABCD là tứ giác nội tiếp, hai góc đối có tổng 180°.':`, ${t>180?'lớn hơn':'nhỏ hơn'} 180°.<br>D ở ${k<100?'trong':'ngoài'} đường tròn: ABCD không nội tiếp đường tròn này.`}`}},
  tt:[['Đưa D lên đường tròn để ∠B + ∠D = 180°.',(d,k)=>k===100],['Đưa D vào trong đường tròn. Tổng hai góc lớn hơn hay nhỏ hơn 180°?',(d,k)=>k<100],['Đưa D ra ngoài đường tròn rồi so sánh lại.',(d,k)=>k>100]]});
}
