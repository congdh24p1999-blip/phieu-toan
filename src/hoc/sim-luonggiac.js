/* Đường tròn lượng giác: góc α cộng thêm k vòng, điểm M không đổi */
{
const R=125,ox=175,oy=205,ps=(v)=>dpG(v),uc=(a,b)=>b?uc(b,a%b):Math.abs(a),dpG=(d)=>{if(!d)return'0';const g=uc(d,180),n=d/g,m=180/g,t=(Math.abs(n)===1?'':Math.abs(n))+'π';return(n<0?'−':'')+(m===1?t:`${t}/${m}`)};
const vong=(t)=>{let d='';const n=Math.max(2,Math.ceil(Math.abs(t)/6));for(let i=0;i<=n;i++){const g=t*i/n,r=24+Math.abs(g)/360*13,[c,s]=simD(g);d+=(i?'L':'M')+(ox+r*c).toFixed(1)+' '+(oy+r*s).toFixed(1)}return d};
moPhong({a:60,x:0,dap:[[135,0],[60,1],[270,-1],[210,0]],oa:v=>v+'°',ox:v=>v<0?'−'+-v:String(v),
  ve(a,k){const [c,s]=simD(a),mx=ox+R*c,my=oy+R*s,t=a+360*k,cot=Math.abs(c)<1e-9,ta=-s/c,so=v=>simSo(Math.abs(v)<1e-9?0:v,3),pt=a%90===0?'nằm trên trục toạ độ':'thuộc góc phần tư thứ '+['I','II','III','IV'][Math.floor(a/90)];
    const [ec,es]=simD(t),re=24+Math.abs(t)/360*13;
    return{svg:`<path class="t" d="M12 ${oy}H338M${ox} ${oy+158}V44"/><circle class="t" cx="${ox}" cy="${oy}" r="${R}"/><path class="l" d="M${mx.toFixed(1)} ${my.toFixed(1)}V${oy}M${mx.toFixed(1)} ${my.toFixed(1)}H${ox}" stroke-dasharray="5 4"/>
<path d="M${ox} ${oy}H${mx.toFixed(1)}" stroke="var(--ok)" stroke-width="5"/><path d="M${ox} ${oy}V${my.toFixed(1)}" stroke="var(--pen)" stroke-width="5"/><path class="c" d="M${ox} ${oy}L${mx.toFixed(1)} ${my.toFixed(1)}"/>${t?`<path class="c" style="stroke-width:2" d="${vong(t)}"/><circle cx="${(ox+re*ec).toFixed(1)}" cy="${(oy+re*es).toFixed(1)}" r="4" fill="var(--accent)"/>`:''}${simCham(mx,my,'M','var(--accent)',c*20,s*20+5)}
<text x="${ox+R+6}" y="${oy+18}">A</text><text x="334" y="${oy-8}" text-anchor="end">x</text><text x="${ox+9}" y="54">y</text>
<text x="18" y="394" style="fill:var(--ok);font-weight:700;font-size:15px">cos = ${so(c)}</text><text x="190" y="394" style="fill:var(--pen);font-weight:700;font-size:15px">sin = ${so(-s)}</text><text x="18" y="418" style="font-size:15px">tan: ${cot?'không xác định':so(ta)}</text>`,
      chu:`Số đo góc lượng giác (OA, OM): <b>${simSo(t,0)}°</b> = <b>${dpG(t)}</b> rad.<br>M ${pt}.<br>${k?'Quay thêm '+Math.abs(k)+' vòng theo chiều '+(k>0?'dương':'âm')+': M vẫn ở chỗ cũ nên sin, cos, tan không đổi.':'Đổi số vòng quay, xem M có dời chỗ không.'}`}},
  tt:[['Tìm góc α ở góc phần tư II có tan α = −1.',a=>a===135],['Tạo góc 420°. M trùng với điểm của góc nào từ 0° đến 360°?',(a,k)=>a+360*k===420],['Tạo góc −90°.',(a,k)=>a+360*k===-90],['Tìm α có sin α = −0,5 và cos α &lt; 0.',a=>a===210]]});
}
