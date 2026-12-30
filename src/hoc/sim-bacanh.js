/* Bất đẳng thức tam giác: AB = 8, hai cung tròn tâm A, B bán kính AC, BC có gặp nhau không */
{
moPhong({a:6,x:7,dap:[[2,3],[3,5],[5,5]],oa:v=>v+' cm',ox:v=>v+' cm',
  ve(b,a){const u=20,A=[95,290],B=[255,290],p=(b*b-a*a+64)/16,h2=b*b-p*p,co=h2>1e-9,ke=Math.abs(h2)<1e-9,C=[A[0]+p*u,A[1]-Math.sqrt(Math.max(0,h2))*u],f=z=>z.map(v=>v.toFixed(1)).join(' '),L=Math.max(a,b,8),[m,n]=[a,b,8].sort((s,t)=>s-t);
    return{svg:`<clipPath id="bcC"><rect x="4" y="4" width="342" height="400"/></clipPath><g clip-path="url(#bcC)"><path class="c" stroke-dasharray="${co?'5 5':'0'}" d="${simCung(...A,b*u,-20,200)}"/><path class="d" stroke-dasharray="${co?'5 5':'0'}" d="${simCung(...B,a*u,-20,200)}"/></g><path class="t" d="M${f(A)}L${f(B)}"/>${co?`<path class="c" d="M${f(A)}L${f(C)}"/><path class="d" d="M${f(B)}L${f(C)}"/>`:''}`
      +simCham(...A,'A','var(--ink)',-4,24)+simCham(...B,'B','var(--ink)',4,24)+(co||ke?simCham(...C,'C','var(--pen)',0,-12):'')+'<text x="175" y="318" text-anchor="middle">8 cm</text>',
      chu:`Cạnh lớn nhất ${L}, tổng hai cạnh kia ${m} + ${n} = ${m+n}.<br>`+(co?`${L} &lt; ${m+n}: hai cung cắt nhau, <b>vẽ được</b> tam giác.`:ke?`${L} = ${m+n}: ba điểm <b>thẳng hàng</b>, không có tam giác.`:`${L} &gt; ${m+n}: hai cung không gặp nhau, <b>không vẽ được</b> tam giác.`)}},
  tt:[['Kéo để hai cung tròn không gặp nhau vì AC và BC quá ngắn.',(b,a)=>a+b<8],['Kéo để C rơi đúng trên đoạn AB. Khi đó AC + BC bằng bao nhiêu?',(b,a)=>a+b===8],['Tạo tam giác cân tại C với cạnh bên là số nguyên nhỏ nhất.',(b,a)=>a===5&&b===5]]});
}
