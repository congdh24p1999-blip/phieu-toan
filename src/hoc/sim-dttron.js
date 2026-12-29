/* Đường thẳng và đường tròn: đổi khoảng cách d từ tâm tới đường thẳng và bán kính R */
{
const X=175,Y=195,k=23;
moPhong({a:3,x:5,dap:[[5,5],[6,4],[0,5]],oa:v=>simSo(v)+' cm',ox:v=>simSo(v)+' cm',
  ve(d,R){const y=Y+d*k,vt=d<R?0:d===R?1:2,h=d<R?Math.sqrt(R*R-d*d)*k:0;
    return{svg:`<circle cx="${X}" cy="${Y}" r="${R*k}" class="d"/><path class="c" d="M8 ${y}H342"/>${d?`<path class="t" d="M${X} ${Y}V${y}" style="stroke-dasharray:5 4"/><path class="t" d="M${X} ${y-10}h10v10"/>`:''}${simCham(X,Y,'O','var(--muted)',14,-8)}${vt===0?simCham(X-h,y,'A','var(--pen)',-14,-9)+simCham(X+h,y,'B','var(--pen)',14,-9):''}${d?simCham(X,y,'H',vt===1?'var(--pen)':'var(--muted)',0,22):''}<text x="336" y="${y-8}" text-anchor="end" font-style="italic">a</text>`,
      chu:`d = ${simSo(d)} cm, R = ${simSo(R)} cm nên d ${['<','=','>'][vt]} R.<br>${['Đường thẳng và đường tròn <b>cắt nhau</b>, có hai điểm chung A, B.','Đường thẳng <b>tiếp xúc</b> với đường tròn tại H. a là tiếp tuyến và a ⊥ OH.','Đường thẳng và đường tròn <b>không giao nhau</b>.'][vt]}`}},
  tt:[['Kéo để a là tiếp tuyến của đường tròn.',(d,R)=>d===R],['Kéo để a và đường tròn không có điểm chung.',(d,R)=>d>R],['Kéo để dây AB dài nhất. Khi đó a đi qua điểm nào?',d=>d===0]]});
}
