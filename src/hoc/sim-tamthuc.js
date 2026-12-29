/* Dấu của tam thức f(x) = a(x² − 2x + c), a = ±1: phần đồ thị trên, dưới trục hoành và dấu trên trục số */
{
const U=30,X=v=>145+v*U,Y=v=>190-v*U;
moPhong({a:1,x:0,dap:[[1,3],[-1,3],[1,-3]],oa:v=>simSo(v),ox:v=>simSo(v),
  ve(a,c){const f=u=>a*(u*u-2*u+c),D=1-c,r=Math.sqrt(Math.max(0,D)),x1=1-r,x2=1+r,P=(p,q,l)=>{let d='',v=false;for(let u=p;u<=q+1e-6;u+=.04){const y=f(u);if(Math.abs(y)>6){v=false;continue}d+=(v?'L':'M')+X(u).toFixed(1)+' '+Y(y).toFixed(1);v=true}return`<path d="${d}" class="${l}"/>`},ng=a>0?'d':'p',tr=a>0?'p':'d',k=v=>simSo(v,2);
    let s=`<path class="t" d="M8 ${Y(0)}H342M${X(0)} 348V8"/><text x="336" y="${Y(0)-8}" text-anchor="end">x</text><text x="${X(0)-8}" y="18" text-anchor="end">y</text>`;
    s+=D>0?P(-4.2,x1,ng)+P(x1,x2,tr)+P(x2,6.2,ng):P(-4.2,6.2,ng);
    const ds=(x,d)=>`<text x="${x}" y="412" text-anchor="middle" style="font-weight:700;font-size:20px;fill:var(--${d>0?'ok':'pen'})">${d>0?'+':'−'}</text>`;
    s+=`<path class="t" d="M14 385H336"/>`;
    if(D<0)s+=ds(X(1),a);else{for(const v of D?[x1,x2]:[1])s+=simCham(X(v),Y(0),'','var(--ink)')+`<path class="t" d="M${X(v).toFixed(1)} 379v12"/><text x="${X(v).toFixed(1)}" y="374" text-anchor="middle" style="font-weight:700">${k(v)}</text><text x="${X(v).toFixed(1)}" y="412" text-anchor="middle" style="font-size:15px">0</text>`;s+=ds((14+X(D?x1:1))/2,a)+ds((336+X(D?x2:1))/2,a)+(D?ds(X(1),-a):'')}
    const n=-2*a,t=a*c,ct=`${a<0?'−':''}<i>x</i><sup>2</sup> ${n<0?'−':'+'} 2<i>x</i>${t?` ${t<0?'−':'+'} ${Math.abs(t)}`:''}`,A=a>0?'dương':'âm',B=a>0?'âm':'dương';
    return{svg:s,chu:`<i>f</i>(<i>x</i>) = ${ct}, Δ′ = ${simSo(D)}.<br>${D<0?`Δ′ &lt; 0: <i>f</i>(<i>x</i>) luôn <b>${A}</b>, cùng dấu với <i>a</i>.`:D===0?`Δ′ = 0: <i>f</i>(<i>x</i>) <b>${A}</b> với mọi <i>x</i> ≠ 1, bằng 0 tại <i>x</i> = 1.`:`Hai nghiệm ${k(x1)} và ${k(x2)}: trong khoảng hai nghiệm <b>${B}</b> (trái dấu <i>a</i>), ngoài khoảng <b>${A}</b> (cùng dấu <i>a</i>).`}<br>Phần xanh nằm trên trục hoành, phần đỏ nằm dưới.`}},
  tt:[['Làm <i>f</i>(<i>x</i>) dương với mọi <i>x</i>.',(a,c)=>a>0&&c>1],['Làm <i>f</i>(<i>x</i>) âm với mọi <i>x</i>.',(a,c)=>a<0&&c>1],['Làm bất phương trình <i>f</i>(<i>x</i>) ≤ 0 có tập nghiệm [−1; 3].',(a,c)=>a>0&&c===-3]]});
}
