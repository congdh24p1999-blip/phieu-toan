/* Hệ hai phương trình là hai đường thẳng: d1 cố định y = 0,5x + 1, đổi a, b của d2: y = ax + b */
{
const X=175,Y=205,U=26,px=x=>X+x*U,py=y=>Y-y*U,A1=.5,B1=1,W=6.2,H=7;
const duong=(a,b)=>{const P=[];for(const x of [-W,W]){const y=a*x+b;if(Math.abs(y)<=H)P.push([x,y])}if(a)for(const y of [-H,H]){const x=(y-b)/a;if(Math.abs(x)<W)P.push([x,y])}return P.length<2?'':`M${px(P[0][0]).toFixed(1)} ${py(P[0][1]).toFixed(1)}L${px(P[1][0]).toFixed(1)} ${py(P[1][1]).toFixed(1)}`};
const viet=(a,b)=>`${a===0?'':a===1?'x':a===-1?'−x':simSo(a)+'x'}${b===0?(a===0?'0':''):a===0?simSo(b):(b<0?' − ':' + ')+simSo(Math.abs(b))}`;
let luoi='';for(let i=-6;i<=6;i++)luoi+=`<path class="l" d="M${px(i)} ${py(H)}V${py(-H)}"/>`;for(let j=-7;j<=7;j++)luoi+=`<path class="l" d="M${px(-W)} ${py(j)}H${px(W)}"/>`;
luoi+=`<path class="t" d="M${px(-W)} ${Y}H${px(W)}M${X} ${py(-H)}V${py(H)}"/><text x="${px(W)-4}" y="${Y-7}" text-anchor="end" font-style="italic">x</text><text x="${X+8}" y="${py(H)+13}" font-style="italic">y</text><text x="${X-10}" y="${Y+15}">O</text>`;
moPhong({a:-1,x:4,dap:[[-1,1],[.5,-2],[.5,1]],oa:v=>simSo(v),ox:v=>simSo(v),
  ve(a,b){const ss=a===A1,t=ss&&b===B1,x=ss?0:(b-B1)/(A1-a),y=A1*x+B1,trong=!ss&&Math.abs(x)<=W&&Math.abs(y)<=H,dep=v=>Math.abs(v*2-Math.round(v*2))<1e-9;
    return{svg:`${luoi}<path class="d" d="${duong(A1,B1)}"${t?' style="stroke-width:8;opacity:.45"':''}/><path class="c" d="${duong(a,b)}"/>${trong?simCham(px(x),py(y),dep(x)&&dep(y)?`(${simSo(x)}; ${simSo(y)})`:'','var(--pen)',Math.abs(x)>4?(x>0?-34:34):0,-13):''}<text x="8" y="418" style="fill:var(--ok);font-weight:700">d₁: y = 0,5x + 1</text><text x="342" y="418" text-anchor="end" style="fill:var(--accent);font-weight:700">d₂: y = ${viet(a,b)}</text>`,
      chu:`d₁ là đường thẳng −x + 2y = 2, d₂ là đường thẳng y = ${viet(a,b)}.<br>${t?'Hai đường thẳng trùng nhau: hệ có <b>vô số nghiệm</b>.':ss?'Hai đường thẳng song song: hệ <b>vô nghiệm</b>.':`Hai đường thẳng cắt nhau: hệ có <b>một nghiệm</b>${dep(x)&&dep(y)?` (${simSo(x)}; ${simSo(y)})`:trong?', là toạ độ giao điểm':', giao điểm nằm ngoài khung hình'}.`}`}},
  tt:[['Kéo để hệ có nghiệm (0; 1).',(a,b)=>a!==A1&&b===1],['Kéo để hệ vô nghiệm.',(a,b)=>a===A1&&b!==B1],['Kéo để hệ có vô số nghiệm.',(a,b)=>a===A1&&b===B1]]});
}
