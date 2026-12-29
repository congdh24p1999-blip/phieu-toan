/* Đường tròn ngoại tiếp, nội tiếp của tam giác: đổi góc B, góc C (BC giữ nguyên 6 cm) */
{
const BC=180,x0=85,y0=300,T=Math.PI/180;
moPhong({a:70,x:50,dap:[[50,40],[40,35],[60,60]],oa:v=>v+'°',ox:v=>v+'°',
  chan:(b,c)=>{if(b+c>140)c=140-b;if(b+c<70)c=70-b;return[b,c]},
  ve(b,c){const g=180-b-c,k=BC/Math.sin(g*T),AB=k*Math.sin(c*T),CA=k*Math.sin(b*T),A=[x0+AB*Math.cos(b*T),y0-AB*Math.sin(b*T)],B=[x0,y0],C=[x0+BC,y0],R=k/2,O=[x0+BC/2,y0-R*Math.cos(g*T)],p=AB+CA+BC,I=[(BC*A[0]+CA*B[0]+AB*C[0])/p,(BC*A[1]+CA*B[1]+AB*C[1])/p],r=y0-I[1],
      d=b===60&&c===60,ch=g===90?'Tam giác vuông: O là trung điểm cạnh huyền BC.':Math.max(b,c,g)===90?'Tam giác vuông: O là trung điểm cạnh huyền.':Math.max(b,c,g)>90?'Tam giác tù: O nằm ngoài tam giác.':d?'Tam giác đều: O trùng với I.':'Tam giác nhọn: O nằm trong tam giác.';
    return{svg:`<circle cx="${O[0]}" cy="${O[1]}" r="${R}" class="c" style="stroke-width:2.2"/><circle cx="${I[0]}" cy="${I[1]}" r="${r}" class="d" style="stroke-width:2.2"/><path d="M${A}L${B}L${C}Z" class="t" style="stroke:var(--ink);stroke-width:2.4;stroke-linejoin:round"/>${simCham(...A,'A','var(--ink)')}${simCham(...B,'B','var(--ink)',-10,20)}${simCham(...C,'C','var(--ink)',10,20)}${d?simCham(...O,'O ≡ I','var(--accent)',0,24):simCham(...O,'O','var(--accent)',14,16)+simCham(...I,'I','var(--ok)',-12,-8)}`,
      chu:`∠A = ${g}°. ${ch}<br>BC = 6 cm: đường tròn ngoại tiếp có <i>R</i> ≈ <b>${simSo(R/30)}</b> cm, đường tròn nội tiếp có <i>r</i> ≈ <b>${simSo(r/30)}</b> cm.${d?' <i>R</i> = 2<i>r</i>.':''}`}},
  tt:[['Kéo để tam giác vuông tại A. Tâm O nằm ở đâu?',(b,c)=>b+c===90],['Kéo để ∠A tù. Tâm O chạy đi đâu, tâm I có ra ngoài không?',(b,c)=>b+c<90],['Kéo để hai tâm O và I trùng nhau.',(b,c)=>b===60&&c===60]]});
}
