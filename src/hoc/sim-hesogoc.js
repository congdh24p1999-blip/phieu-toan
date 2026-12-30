/* Đường thẳng y = ax + b và đường thẳng cố định d: y = 2x + 1; đổi a, b xem góc với trục Ox và vị trí hai đường */
{
moPhong({a:1,x:-2,dap:[[2,3],[-1,0],[.5,1]],oa:v=>simSo(v),ox:v=>simSo(v,0),
  ve(a,b){const u=34,X=x=>175+x*u,Y=y=>200-y*u,L=(m,n,c,e='')=>`<path class="${c}" clip-path="url(#hgC)" ${e} d="M${X(-6)} ${Y(-6*m+n)}L${X(6)} ${Y(6*m+n)}"/>`;let g='<clipPath id="hgC"><rect x="5" y="10" width="340" height="380"/></clipPath>';
    for(let i=-4;i<=4;i++)g+=`<path class="l" d="M${X(i)} 10V390M5 ${Y(i)}H345"/>`;g+=`<path class="t" d="M5 ${Y(0)}H345M${X(0)} 390V10"/><text x="336" y="${Y(0)-8}">x</text><text x="${X(0)+8}" y="22">y</text>`;
    const goc=a?(Math.atan(a)*180/Math.PI+180)%180:0,x0=a?-b/a:0;
    const v=a===2?(b===1?'<b>trùng</b> với d':'<b>song song</b> với d'):`<b>cắt</b> d tại (${simSo((1-b)/(a-2))}; ${simSo(a*(1-b)/(a-2)+b)})${b===1?', trên trục tung':''}`;
    const viet=`y = ${a===1?'':a===-1?'−':simSo(a)}x${b?(b>0?' + ':' − ')+Math.abs(b):''}`;
    return{svg:g+L(2,1,'d','stroke-dasharray="7 5"')+L(a,b,'c')+(a&&Math.abs(x0)<4.6?`<path class="p" d="${simCung(X(x0),Y(0),26,0,goc)}"/>`:'')+`<circle cx="${X(0)}" cy="${Y(b)}" r="5" style="fill:var(--accent)"/><text class="n" x="12" y="410" style="fill:var(--ok)">d: y = 2x + 1</text>`,
      chu:a?`Đường thẳng <b>${viet}</b> có hệ số góc ${simSo(a)}, tạo với Ox góc <b>${goc<90?'nhọn':'tù'}</b>, khoảng ${Math.round(goc)}°.<br>Vị trí với d: ${v}.`:`Khi a = 0, y = ${simSo(b)} không phải hàm số bậc nhất; đường thẳng song song hoặc trùng với Ox.`}},
  tt:[['Kéo để đường thẳng song song với d.',(a,b)=>a===2&&b!==1],['Tạo đường thẳng đi qua gốc toạ độ và tạo với Ox góc tù.',(a,b)=>a<0&&b===0],['Tạo đường thẳng cắt d ngay trên trục tung.',(a,b)=>b===1&&a!==2&&a!==0]]});
}
