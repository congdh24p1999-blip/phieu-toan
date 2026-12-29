/* Hai đường tròn: đổi khoảng cách hai tâm và bán kính R′, giữ R = 5 */
{
const R=5,Y=185,ten=(d,r)=>{const lon=Math.max(R,r),be=Math.min(R,r);return d===0&&R===r?'trung':d>R+r?'ngoai':d===R+r?'txn':d>lon-be?'cat':d===lon-be?'txt':'dung'};
moPhong({a:8,x:3,dap:[[8,3],[2,3],[6,3],[1,2]],oa:v=>simSo(v)+' cm',ox:v=>simSo(v)+' cm',
  chan:(d,r)=>[d,r],
  ve(d,r){const k=Math.min(17,330/(R+r+Math.max(d,Math.abs(R-r)))),trai=Math.max(R,r-d),rong=trai+Math.max(d+r,R),X=175-rong*k/2+trai*k,O2=X+d*k,v=ten(d,r),L=[];
    if(v==='cat'){const x=(d*d+R*R-r*r)/(2*d),h=Math.sqrt(R*R-x*x);L.push([X+x*k,Y-h*k,'A',-12],[X+x*k,Y+h*k,'B',24])}if(v==='txn'||v==='txt'){const x=v==='txn'?R:R>r?R:-R;L.push([X+x*k,Y,'A',-12])}
    const chu={ngoai:`OO′ > R + R′: hai đường tròn <b>ngoài nhau</b>, không có điểm chung.`,txn:'OO′ = R + R′: hai đường tròn <b>tiếp xúc ngoài</b>, một điểm chung.',cat:'R − R′ < OO′ < R + R′ (lấy bán kính lớn trừ bán kính bé): hai đường tròn <b>cắt nhau</b>, hai điểm chung.',txt:'OO′ bằng hiệu hai bán kính: hai đường tròn <b>tiếp xúc trong</b>, một điểm chung.',dung:`OO′ bé hơn hiệu hai bán kính: đường tròn lớn <b>đựng</b> đường tròn bé, không có điểm chung.`,trung:'Hai đường tròn trùng nhau.'}[v];
    return{svg:`<circle cx="${X.toFixed(1)}" cy="${Y}" r="${(R*k).toFixed(1)}" class="d"/><circle cx="${O2.toFixed(1)}" cy="${Y}" r="${(r*k).toFixed(1)}" class="c"/><path class="t" d="M${X.toFixed(1)} ${Y}H${O2.toFixed(1)}" style="stroke-dasharray:5 4"/>${simCham(X,Y,'O','var(--ok)',d<2?-12:0,20)}${simCham(O2,Y,'O′','var(--accent)',d<2?12:0,20)}${L.map(p=>simCham(p[0],p[1],p[2],'var(--pen)',0,p[3])).join('')}<text x="175" y="380" text-anchor="middle" style="fill:var(--ok);font-weight:700">(O) có R = 5 cm</text><text x="175" y="402" text-anchor="middle" style="fill:var(--accent);font-weight:700">(O′) có R′ = ${simSo(r)} cm</text>`,
      chu:`R + R′ = ${simSo(R+r)} cm, hiệu hai bán kính ${simSo(Math.abs(R-r))} cm, OO′ = ${simSo(d)} cm.<br>${chu}`}},
  tt:[['Kéo để hai đường tròn tiếp xúc ngoài.',(d,r)=>ten(d,r)==='txn'],['Kéo để hai đường tròn tiếp xúc trong.',(d,r)=>ten(d,r)==='txt'],['Kéo để hai đường tròn cắt nhau.',(d,r)=>ten(d,r)==='cat'],['Kéo để đường tròn này đựng đường tròn kia.',(d,r)=>ten(d,r)==='dung']]});
}
